import importlib.util
import io
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory
import tarfile
import unittest
from unittest.mock import MagicMock, call, patch


REPOSITORY = Path(__file__).resolve().parents[2]
SERVER_PATH = REPOSITORY / "iso" / "config" / "includes.chroot" / "usr" / "local" / "lib" / "aos" / "server.py"
ORIGINAL_DIRECTORY = Path.cwd()
os.environ["AOS_PUBLIC_ROOT"] = str(REPOSITORY / "public")
SPEC = importlib.util.spec_from_file_location("aos_server", SERVER_PATH)
SERVER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(SERVER)
os.chdir(ORIGINAL_DIRECTORY)


class InstallerSafetyTests(unittest.TestCase):
    def test_security_recovery_does_not_serve_an_alternate_app_page(self):
        handler = object.__new__(SERVER.AosHandler)
        handler.path = "/a-os-ai.html"
        handler.wfile = io.BytesIO()
        handler.send_response = MagicMock()
        handler.send_header = MagicMock()
        handler.end_headers = MagicMock()
        with patch.object(SERVER, "security_recovery_required", return_value=True), \
                patch.object(SERVER, "read_json_file", return_value={"issues": ["Changed file <test>"]}), \
                patch.object(SERVER.SimpleHTTPRequestHandler, "do_GET") as serve:
            handler.do_GET()
        serve.assert_not_called()
        self.assertIn(b"A-OS Security Recovery", handler.wfile.getvalue())
        self.assertIn(b"&lt;test&gt;", handler.wfile.getvalue())

    def test_security_recovery_blocks_file_changes_before_reading_payload(self):
        handler = object.__new__(SERVER.AosHandler)
        handler.path = "/__aos/files/write"
        handler._same_machine_request = MagicMock(return_value=True)
        handler._body = MagicMock()
        handler._json = MagicMock()
        with patch.object(SERVER, "security_recovery_required", return_value=True):
            handler.do_POST()
        handler._body.assert_not_called()
        self.assertEqual(handler._json.call_args.args[0], 503)

    def test_native_launcher_scans_before_using_trusted_snapshot(self):
        with TemporaryDirectory() as temporary:
            root = Path(temporary)
            entry = root / "example.desktop"
            command = 'example --title "My Documents" %U'
            entry.write_text('[Desktop Entry]\nType=Application\nName=Example\nExec=' + command + '\nDBusActivatable=true\n')
            with patch.object(SERVER, "LINUX_APPLICATION_ROOTS", [root]), \
                    patch.object(SERVER, "LAUNCHER_ROOT", root / "snapshots"), \
                    patch.object(SERVER, "linux_applications", return_value={"apps": [{"id": "example", "name": "Example"}]}), \
                    patch.object(SERVER, "security_check") as check, \
                    patch.object(SERVER.shutil, "which", return_value=str(entry)), \
                    patch.object(SERVER, "run", return_value=(0, "1000", "")), \
                    patch.object(SERVER.subprocess, "Popen") as launch:
                result = SERVER.launch_linux_application("example")
            self.assertTrue(result["ok"])
            check.assert_any_call("scan", entry)
            check.assert_any_call("scan-code", source=entry.read_text())
            snapshot = list((root / "snapshots").glob("*.desktop"))[0].read_text()
            self.assertIn("Exec=" + command, snapshot)
            self.assertIn("DBusActivatable=false", snapshot)
            self.assertIn("gio", launch.call_args.args[0])

    def test_native_launcher_does_not_start_a_blocked_desktop_entry(self):
        with TemporaryDirectory() as temporary:
            root = Path(temporary)
            (root / "example.desktop").write_text('[Desktop Entry]\nExec=example\n')
            with patch.object(SERVER, "LINUX_APPLICATION_ROOTS", [root]), \
                    patch.object(SERVER, "linux_applications", return_value={"apps": [{"id": "example", "name": "Example"}]}), \
                    patch.object(SERVER, "security_check", side_effect=RuntimeError("Blocked")), \
                    patch.object(SERVER.subprocess, "Popen") as launch:
                with self.assertRaisesRegex(RuntimeError, "Blocked"):
                    SERVER.launch_linux_application("example")
            launch.assert_not_called()

    def test_invalid_security_service_response_does_not_allow_launch(self):
        with patch.object(SERVER, "SECURITY_GUARD") as guard, patch.object(SERVER, "run", return_value=(0, "[]", "")):
            guard.is_file.return_value = True
            with self.assertRaisesRegex(RuntimeError, "did not complete"):
                SERVER.security_check("scan-code", source="print('test')")

    def test_wifi_preserves_password_and_allows_full_connection_timeout(self):
        password = '  special!$ password  '
        with patch.object(SERVER, "run", return_value=(0, "", "")) as runner, patch.object(SERVER, "network_health", return_value={"online": True}):
            status, result = SERVER.connect_wifi("Home Network", password)
        self.assertEqual(status, 200)
        self.assertTrue(result["ok"])
        self.assertEqual(runner.call_args, call(["nmcli", "--wait", "90", "device", "wifi", "connect", "Home Network", "password", password], timeout=100))
        self.assertIn(call(["nmcli", "radio", "wifi", "on"]), runner.call_args_list)

    def test_wifi_reports_adapter_failure_without_blaming_password(self):
        with patch.object(SERVER, "run", side_effect=[(0,"",""), (0,"",""), (0,"",""), (10,"","No Wi-Fi device found")]):
            status, result = SERVER.connect_wifi("Home", "secret123")
        self.assertEqual(status, 400)
        self.assertIn("No Wi-Fi device found", result["error"])
        self.assertNotIn("Incorrect", result["error"])

    def test_wifi_timeout_error_does_not_expose_password(self):
        with patch.object(SERVER, "run", side_effect=[(0,"",""), (0,"",""), (0,"",""), (127,"","Command password secret123 timed out")]):
            _, result = SERVER.connect_wifi("Home", "secret123")
        self.assertNotIn("secret123", result["error"])
        self.assertIn("timed out", result["error"])

    def test_wifi_enable_failure_stops_before_connection(self):
        with patch.object(SERVER, "run", side_effect=[(0,"",""), (1,"","NetworkManager not running")]) as runner:
            status, result = SERVER.connect_wifi("Home", "secret123")
        self.assertEqual(status, 400)
        self.assertIn("NetworkManager not running", result["error"])
        self.assertEqual(runner.call_count, 2)

    def test_wifi_repairs_profile_with_missing_key_management(self):
        calls = [
            (0, "", ""),
            (0, "", ""),
            (0, "", ""),
            (10, "", "802-11-wireless-security.key-mgmt: property is missing"),
            (0, "wlan0:802-11-wireless", ""),
            (10, "", "unknown connection"),
            (0, "Connection successfully added", ""),
            (0, "Connection successfully activated", ""),
        ]
        with patch.object(SERVER, "run", side_effect=calls) as runner, patch.object(SERVER, "network_health", return_value={"online": True}):
            status, result = SERVER.connect_wifi("Home Network", "secret123")
        self.assertEqual(status, 200)
        self.assertTrue(result["ok"])
        self.assertIn(
            call([
                "nmcli", "connection", "add",
                "type", "wifi",
                "ifname", "wlan0",
                "con-name", "A-OS Wi-Fi - Home Network",
                "ssid", "Home Network",
                "802-11-wireless-security.key-mgmt", "wpa-psk",
                "802-11-wireless-security.psk", "secret123",
                "ipv4.method", "auto",
                "ipv6.method", "auto",
            ]),
            runner.call_args_list,
        )
        self.assertEqual(
            runner.call_args,
            call(["nmcli", "--wait", "90", "connection", "up", "id", "A-OS Wi-Fi - Home Network"], timeout=100),
        )

    def test_wifi_profile_repair_does_not_expose_password(self):
        calls = [
            (0, "", ""),
            (0, "", ""),
            (0, "", ""),
            (10, "", "802-11-wireless-security.key-mgmt: property is missing"),
            (0, "wlan0:wifi", ""),
            (10, "", "unknown connection"),
            (4, "", "Failed to save password secret123"),
        ]
        with patch.object(SERVER, "run", side_effect=calls):
            status, result = SERVER.connect_wifi("Home", "secret123")
        self.assertEqual(status, 400)
        self.assertNotIn("secret123", result["error"])

    def test_disk_scan_does_not_request_unsupported_partn_column(self):
        output = '{"blockdevices":[{"path":"/dev/nvme0n1","type":"disk","children":[{"path":"/dev/nvme0n1p3","type":"part"}]}]}'
        with patch.object(SERVER, "run", return_value=(0, output, "")) as runner:
            with patch.object(SERVER.Path, "read_text", return_value="3\n"):
                devices = SERVER.block_devices()
        command = runner.call_args.args[0]
        self.assertNotIn("PARTN", command[command.index("--output") + 1].split(","))
        self.assertIn("--tree", command)
        self.assertEqual(devices[0]["children"][0]["partn"], 3)

    def test_partition_listing_preserves_children_without_name_column(self):
        output = '{"blockdevices":[{"path":"/dev/sda","type":"disk","children":[{"path":"/dev/sda1","type":"part"}]}]}'
        with patch.object(SERVER, "run", return_value=(0, output, "")) as runner:
            with patch.object(SERVER.Path, "read_text", return_value="1\n"):
                partitions = SERVER.list_partitions("/dev/sda")
        self.assertIn("--tree", runner.call_args.args[0])
        self.assertEqual(partitions[0]["partn"], 1)

    def test_disk_scan_reports_command_failure_not_missing_drive(self):
        with patch.object(SERVER, "run", return_value=(1, "", "lsblk: failed to access sysfs")):
            with self.assertRaisesRegex(RuntimeError, "Disk detection failed.*sysfs"):
                SERVER.block_devices()

    def test_disk_scan_rejects_invalid_json(self):
        with patch.object(SERVER, "run", return_value=(0, "invalid", "")):
            with self.assertRaisesRegex(RuntimeError, "invalid data"):
                SERVER.block_devices()

    def test_partition_number_reads_kernel_metadata(self):
        with patch.object(SERVER.Path, "read_text", return_value="12\n"):
            self.assertEqual(SERVER.partition_number("/dev/nvme0n1p12"), 12)
        with patch.object(SERVER.Path, "read_text", return_value=""):
            with self.assertRaisesRegex(RuntimeError, "Invalid partition number"):
                SERVER.partition_number("/dev/nvme0n1p12")

    def tearDown(self):
        SERVER.invalidate_network_health()

    def test_parted_free_regions_are_aligned_inward(self):
        output = """BYT;
/dev/nvme0n1:256060514304B:nvme:512:512:gpt:Example:;
1:1048576B:537919487B:536870912B:fat32:EFI system partition:boot, esp;
:100000000001B:220000123456B:120000123456B:free;
"""
        regions = SERVER.parse_parted_free(output)
        self.assertEqual(len(regions), 1)
        region = regions[0]
        self.assertGreaterEqual(region["startMiB"] * SERVER.MIB, 100000000001)
        self.assertLessEqual(region["endMiB"] * SERVER.MIB, 220000123457)
        self.assertEqual(region["size"], (region["endMiB"] - region["startMiB"]) * SERVER.MIB)

    def test_parted_parser_ignores_existing_partitions(self):
        output = """BYT;
/dev/sda:128849018880B:scsi:512:512:gpt:Disk:;
1:1048576B:537919487B:536870912B:fat32:EFI:boot, esp;
2:537919488B:128848000000B:128310080513B:ntfs:Windows:msftdata;
"""
        self.assertEqual(SERVER.parse_parted_free(output), [])

    def test_windows_firmware_partition_uuid_parser(self):
        output = r"""BootCurrent: 0004
Boot0001* Windows Boot Manager HD(1,GPT,12345678-1234-4abc-9def-1234567890ab,0x800,0x32000)/File(\EFI\Microsoft\Boot\bootmgfw.efi)
"""
        with patch.object(SERVER, "run", return_value=(0, output, "")):
            self.assertEqual(
                SERVER.windows_firmware_partition_uuids(),
                {"12345678-1234-4abc-9def-1234567890ab"},
            )

    def test_windows_esp_accepts_firmware_entry_when_mount_probe_fails(self):
        device = {
            "children": [{
                "path": "/dev/nvme0n1p1",
                "parttype": SERVER.EFI_SYSTEM_GUID,
                "partuuid": "12345678-1234-4abc-9def-1234567890ab",
                "fstype": "",
            }],
        }
        with patch.object(SERVER, "windows_firmware_partition_uuids", return_value={"12345678-1234-4abc-9def-1234567890ab"}):
            with patch.object(SERVER, "partition_has_windows_loader", return_value=False):
                self.assertEqual(SERVER.windows_esp_for_disk(device), "/dev/nvme0n1p1")

    def test_windows_esp_probes_fat_partition_when_guid_is_missing(self):
        device = {
            "children": [{
                "path": "/dev/sda1",
                "parttype": "",
                "partuuid": "",
                "fstype": "vfat",
            }],
        }
        with patch.object(SERVER, "windows_firmware_partition_uuids", return_value=set()):
            with patch.object(SERVER, "partition_has_windows_loader", return_value=True):
                self.assertEqual(SERVER.windows_esp_for_disk(device), "/dev/sda1")

    def test_windows_system_partition_requires_the_windows_system_hive(self):
        device = {
            "children": [
                {"path": "/dev/nvme0n1p3", "partn": "3", "fstype": "ntfs", "size": 300 * SERVER.GIB},
                {"path": "/dev/nvme0n1p4", "partn": "4", "fstype": "ntfs", "size": 400 * SERVER.GIB},
            ],
        }
        with patch.object(SERVER, "partition_has_windows_installation", side_effect=lambda path: path == "/dev/nvme0n1p3"):
            selected = SERVER.windows_system_partition(device)
        self.assertEqual(selected["path"], "/dev/nvme0n1p3")

    def test_parted_partition_geometry_parser_uses_byte_offsets(self):
        output = """BYT;
/dev/nvme0n1:512110190592B:nvme:512:512:gpt:Disk:;
3:525336576B:500000000000B:499474663425B:ntfs:Basic data partition:msftdata;
"""
        geometry = SERVER.parse_parted_partitions(output)[3]
        self.assertEqual(geometry["start"], 525336576)
        self.assertEqual(geometry["end"], 500000000000)
        self.assertEqual(geometry["size"], 499474663425)

    def test_alongside_target_rejects_a_command_path_before_enumeration(self):
        with patch.object(SERVER, "storage_targets") as targets:
            with self.assertRaisesRegex(RuntimeError, "unsafe"):
                SERVER.validate_alongside_target("alongside:/dev/sda;reboot:1:2")
            targets.assert_not_called()

    def test_windows_disk_without_space_is_reported_but_not_installable(self):
        device = {
            "type": "disk",
            "rm": False,
            "path": "/dev/nvme0n1",
            "pttype": "gpt",
            "children": [],
        }
        with patch.object(SERVER.Path, "is_dir", return_value=True):
            with patch.object(SERVER, "windows_esp_for_disk", return_value="/dev/nvme0n1p1"):
                with patch.object(SERVER, "disk_free_regions", return_value=[]):
                    targets = SERVER.alongside_targets([device], "/dev/sdb")
        self.assertEqual(len(targets), 1)
        self.assertEqual(targets[0]["name"], "Windows local disk (C:) - setup required")
        self.assertFalse(targets[0]["installable"])
        self.assertIn("32 GB", targets[0]["blockedReason"])

    def test_windows_disk_without_space_offers_automatic_partition_creation(self):
        windows_partition = {
            "path": "/dev/nvme0n1p3",
            "partn": "3",
            "fstype": "ntfs",
            "size": 400 * SERVER.GIB,
        }
        device = {
            "type": "disk",
            "rm": False,
            "path": "/dev/nvme0n1",
            "pttype": "gpt",
            "children": [windows_partition],
        }
        with patch.object(SERVER.os.path, "realpath", side_effect=lambda value: value):
            with patch.object(SERVER.Path, "is_dir", return_value=True):
                with patch.object(SERVER, "windows_esp_for_disk", return_value="/dev/nvme0n1p1"):
                    with patch.object(SERVER, "disk_free_regions", return_value=[]):
                        with patch.object(SERVER, "windows_system_partition", return_value=windows_partition):
                            targets = SERVER.alongside_targets([device], "/dev/sdb")
        self.assertEqual(len(targets), 1)
        self.assertTrue(targets[0]["installable"])
        self.assertTrue(targets[0]["autoCreateSpace"])
        self.assertEqual(targets[0]["id"], "alongside-auto:/dev/nvme0n1:3")
        self.assertEqual(targets[0]["resizePartition"], "/dev/nvme0n1p3")

    def test_automatic_partition_creation_checks_ntfs_before_resizing(self):
        item = {
            "disk": "/dev/nvme0n1",
            "resizePartition": "/dev/nvme0n1p3",
            "resizePartitionNumber": 3,
        }
        partition = {"path": "/dev/nvme0n1p3", "partn": "3", "fstype": "ntfs"}
        end = 450 * SERVER.GIB
        geometry = {"number": 3, "start": SERVER.GIB, "end": end - 1, "size": end - SERVER.GIB}
        region = {"startMiB": 428028, "endMiB": 460800, "size": 32772 * SERVER.MIB}
        resized = {**geometry, "end": region["startMiB"] * SERVER.MIB - 1,
                   "size": region["startMiB"] * SERVER.MIB - geometry["start"]}

        def command_result(command, timeout=SERVER.COMMAND_TIMEOUT):
            if command[0] == "ntfsresize":
                return 0, "The read-only test succeeded", ""
            return 0, "", ""

        with patch.object(SERVER, "list_partitions", return_value=[partition]):
            with patch.object(SERVER, "mounted_path", return_value=""):
                with patch.object(SERVER, "partition_geometry", side_effect=[geometry, resized]):
                    with patch.object(SERVER, "run", side_effect=command_result) as run_command:
                        with patch.object(SERVER, "require_command", return_value="512") as require:
                            with patch.object(SERVER, "disk_free_regions", return_value=[region]):
                                with patch.object(SERVER.time, "sleep"):
                                    prepared = SERVER.create_alongside_space(item)

        self.assertEqual(prepared["startMiB"], region["startMiB"])
        self.assertEqual(prepared["endMiB"], region["endMiB"])
        self.assertFalse(prepared["autoCreateSpace"])
        self.assertEqual(run_command.call_args_list[0].args[0][0:3], ["ntfsresize", "--no-action", "--no-progress-bar"])
        self.assertIn("--no-act", require.call_args_list[1].args[0])
        self.assertEqual(require.call_args_list[2].args[0][0:2], ["ntfsresize", "--force"])
        self.assertEqual(require.call_args_list[3].args[0][0], "sfdisk")
        self.assertEqual(require.call_args_list[3].kwargs["input_text"],
                         "size={}\n".format(resized["size"] // 512))

    def test_automatic_partition_creation_stops_when_ntfs_check_fails(self):
        item = {
            "disk": "/dev/sda",
            "resizePartition": "/dev/sda3",
            "resizePartitionNumber": 3,
        }
        partition = {"path": "/dev/sda3", "partn": "3", "fstype": "ntfs"}
        geometry = {"number": 3, "start": SERVER.GIB, "end": 200 * SERVER.GIB - 1, "size": 199 * SERVER.GIB}
        with patch.object(SERVER, "list_partitions", return_value=[partition]):
            with patch.object(SERVER, "mounted_path", return_value=""):
                with patch.object(SERVER, "partition_geometry", return_value=geometry):
                    with patch.object(SERVER, "run", return_value=(1, "", "NTFS is hibernated")):
                        with patch.object(SERVER, "require_command", return_value="512") as require:
                            with self.assertRaisesRegex(RuntimeError, "safety check failed"):
                                SERVER.create_alongside_space(item)
        self.assertEqual(len(require.call_args_list), 2)
        self.assertIn("--no-act", require.call_args_list[1].args[0])

    def test_legacy_boot_still_reports_windows_and_requests_uefi(self):
        device = {
            "type": "disk",
            "rm": False,
            "path": "/dev/nvme0n1",
            "pttype": "gpt",
            "children": [],
        }
        region = {"startMiB": 200000, "endMiB": 240000, "size": 40000 * SERVER.MIB}
        with patch.object(SERVER.Path, "is_dir", return_value=False):
            with patch.object(SERVER, "windows_esp_for_disk", return_value="/dev/nvme0n1p1"):
                with patch.object(SERVER, "disk_free_regions", return_value=[region]):
                    targets = SERVER.alongside_targets([device], "/dev/sdb")
        self.assertEqual(len(targets), 1)
        self.assertFalse(targets[0]["installable"])
        self.assertIn("UEFI entry", targets[0]["blockedReason"])
        self.assertIn("Windows detected", targets[0]["description"])

    def test_grub_menu_keeps_windows_and_aos(self):
        config = SERVER.grub_configuration("aos-system-uuid", "windows-esp-uuid")
        self.assertIn("menuentry 'A-OS Desktop'", config)
        self.assertIn("live-media=/dev/disk/by-uuid/aos-system-uuid", config)
        self.assertIn("reboot=efi", config)
        self.assertIn("($aosroot)/live/vmlinuz", config)
        self.assertIn("/EFI/AOSDesktop/splash.png", config)
        self.assertIn("menuentry 'Windows Boot Manager'", config)
        self.assertIn("/EFI/Microsoft/Boot/bootmgfw.efi", config)

    def test_standalone_grub_uses_aos_3_system_uuid_only(self):
        config = SERVER.standalone_grub_configuration("aos-system-uuid")
        self.assertIn("menuentry 'A-OS Desktop 3.5'", config)
        self.assertIn("live-media=/dev/disk/by-uuid/aos-system-uuid", config)
        self.assertIn("($aosroot)/live/vmlinuz", config)
        self.assertNotIn("Windows Boot Manager", config)

    def test_live_usb_is_detected_as_installation_media(self):
        with patch.object(SERVER, "live_source_device", return_value="/dev/sdb"):
            with patch.object(SERVER, "run", return_value=(0, "1 usb\n", "")):
                self.assertTrue(SERVER.live_source_is_removable())

    def test_internal_source_is_not_detected_as_installation_media(self):
        with patch.object(SERVER, "live_source_device", return_value="/dev/nvme0n1"):
            with patch.object(SERVER, "run", return_value=(0, "0 nvme\n", "")):
                self.assertFalse(SERVER.live_source_is_removable())

    def test_efi_boot_order_parser(self):
        output = """BootCurrent: 0004
BootNext: 0007
BootOrder: 0001,0007,0004
Boot0001* Windows Boot Manager
Boot0007* A-OS
"""
        with patch.object(SERVER, "run", return_value=(0, output, "")):
            self.assertEqual(SERVER.efi_boot_order(), ["0001", "0007", "0004"])

    def test_prioritize_aos_boot_sets_permanent_and_next_boot(self):
        output = """BootCurrent: 0004
BootOrder: 0001,0007,0004
Boot0001* Windows Boot Manager
Boot0007* A-OS
"""
        with patch.object(SERVER, "run", return_value=(0, output, "")):
            with patch.object(SERVER, "require_command", return_value="") as command:
                SERVER.prioritize_aos_boot("0007")
        self.assertEqual(
            command.call_args_list,
            [
                call(["efibootmgr", "--bootorder", "0007,0001,0004"], timeout=10),
                call(["efibootmgr", "--bootnext", "0007"], timeout=10),
            ],
        )

    def test_prioritize_aos_boot_rejects_invalid_entry(self):
        with self.assertRaisesRegex(RuntimeError, "identify"):
            SERVER.prioritize_aos_boot("0007;reboot")

    def test_prioritize_aos_boot_keeps_existing_order_on_read_failure(self):
        with patch.object(SERVER, "run", return_value=(1, "", "firmware unavailable")):
            with patch.object(SERVER, "require_command") as command:
                with self.assertRaisesRegex(RuntimeError, "boot order"):
                    SERVER.prioritize_aos_boot("0007")
        command.assert_not_called()

    def test_network_health_reports_disabled_networking(self):
        with patch.object(SERVER, "networking_enabled", return_value=False):
            health = SERVER.network_health(force=True)
        self.assertFalse(health["online"])
        self.assertFalse(health["dns"])
        self.assertEqual(health["message"], "Internet access is off")

    def test_network_health_checks_dns_and_https(self):
        response = MagicMock()
        response.status = 200
        response.__enter__.return_value = response
        with patch.object(SERVER, "networking_enabled", return_value=True):
            with patch.object(SERVER.socket, "getaddrinfo", return_value=[("", "", "", "", "")]):
                with patch.object(SERVER, "urlopen", return_value=response):
                    health = SERVER.network_health(force=True)
        self.assertTrue(health["online"])
        self.assertTrue(health["dns"])
        self.assertEqual(health["message"], "Internet connection is working")

    def test_network_health_is_independent_from_update_server(self):
        response = MagicMock()
        response.status = 204
        response.__enter__.return_value = response
        with patch.object(SERVER, "networking_enabled", return_value=True):
            with patch.object(SERVER.socket, "getaddrinfo", return_value=[("", "", "", "", "")]) as resolver:
                with patch.object(SERVER, "urlopen", return_value=response) as opener:
                    health = SERVER.network_health(force=True)
        resolver.assert_called_once_with(SERVER.CONNECTIVITY_HOST, 443, type=SERVER.socket.SOCK_STREAM)
        self.assertEqual(opener.call_args.args[0].full_url, SERVER.CONNECTIVITY_URL)
        self.assertNotEqual(SERVER.CONNECTIVITY_URL, SERVER.REMOTE_VERSION_URL)
        self.assertTrue(health["online"])

    def test_network_health_identifies_certificate_errors(self):
        error = SERVER.URLError(SERVER.ssl.SSLCertVerificationError(1, "certificate is not yet valid"))
        with patch.object(SERVER, "networking_enabled", return_value=True), patch.object(SERVER.socket, "getaddrinfo", return_value=[]), patch.object(SERVER, "urlopen", side_effect=error):
            health = SERVER.network_health(force=True)
        self.assertEqual(health["failure"], "certificate")
        self.assertIn("date and time", health["message"])
        self.assertFalse(health["online"])

    def test_network_health_identifies_timeouts(self):
        with patch.object(SERVER, "networking_enabled", return_value=True), patch.object(SERVER.socket, "getaddrinfo", return_value=[]), patch.object(SERVER, "urlopen", side_effect=SERVER.URLError(TimeoutError())):
            health = SERVER.network_health(force=True)
        self.assertEqual(health["failure"], "timeout")
        self.assertFalse(health["online"])

    def test_network_health_identifies_dns_failure(self):
        with patch.object(SERVER, "networking_enabled", return_value=True), patch.object(SERVER.socket, "getaddrinfo", side_effect=OSError("DNS unavailable")), patch.object(SERVER, "urlopen") as request:
            health = SERVER.network_health(force=True)
        self.assertEqual(health["failure"], "dns")
        request.assert_not_called()

    def test_iso_includes_and_enables_network_clock_sync(self):
        config = REPOSITORY / "iso/config"
        self.assertIn("systemd-timesyncd", (config / "package-lists/aos.list.chroot").read_text())
        self.assertIn("systemctl enable systemd-timesyncd.service", (config / "hooks/live/0100-aos-permissions.hook.chroot").read_text())
        self.assertIn("timedatectl set-ntp true", (config / "includes.chroot/usr/local/lib/aos/network-ready.sh").read_text())
        session = (config / "includes.chroot/etc/skel/.xinitrc").read_text()
        self.assertIn("connectivitycheck.gstatic.com/generate_204", session)
        self.assertNotIn("a-os-desktop.web.app/version.json", session)

    def test_iso_packages_and_enables_filedrop(self):
        config = REPOSITORY / "iso/config"
        service = (config / "includes.chroot/etc/systemd/system/aos-filedrop.service").read_text()
        hook = (config / "hooks/live/0100-aos-permissions.hook.chroot").read_text()
        workflow = (REPOSITORY / ".github/workflows/build-iso.yml").read_text()
        self.assertIn("/opt/a-os/filedrop/filedrop_service.py", service)
        self.assertIn("AOS_FILEDROP_NATIVE=1", service)
        self.assertIn("systemctl enable aos-filedrop.service", hook)
        self.assertIn("cp filedrop/__init__.py filedrop/filedrop_service.py", workflow)

    def test_iso_packages_advanced_terminal_and_linux_app_launcher(self):
        config = REPOSITORY / "iso/config"
        packages = (config / "package-lists/aos.list.chroot").read_text()
        desktop_entry = (config / "includes.chroot/usr/share/applications/aos-advanced-terminal.desktop").read_text()
        terminal_source = (config / "includes.chroot/usr/local/lib/aos/advanced_terminal.py").read_text(encoding="utf-8")
        for package in ("xterm", "python3-tk", "libgtk-3-bin"):
            self.assertIn(package, packages)
        self.assertIn("Name=A-OS Advanced Terminal", desktop_entry)
        self.assertIn("python3 /usr/local/lib/aos/advanced_terminal.py", desktop_entry)
        self.assertIn("Icon=aos-advanced-terminal", desktop_entry)
        self.assertTrue((config / "includes.chroot/usr/share/icons/hicolor/256x256/apps/aos-advanced-terminal.png").is_file())
        self.assertIn('versi = "A-OS V4.0"', terminal_source)
        compile(terminal_source, "advanced_terminal.py", "exec")

    def test_linux_application_catalog_includes_native_icons(self):
        original_app_roots = SERVER.LINUX_APPLICATION_ROOTS
        original_icon_roots = SERVER.LINUX_ICON_ROOTS
        with TemporaryDirectory() as directory:
            root = Path(directory)
            applications = root / "applications"
            icon_root = root / "icons"
            icon = icon_root / "AOS" / "scalable" / "apps" / "sample-app.svg"
            applications.mkdir()
            icon.parent.mkdir(parents=True)
            icon.write_text('<svg xmlns="http://www.w3.org/2000/svg"/>')
            (applications / "sample.desktop").write_text(
                "[Desktop Entry]\nType=Application\nName=Sample Linux App\n"
                "Comment=Runs on Debian\nIcon=sample-app\n"
            )
            SERVER.LINUX_APPLICATION_ROOTS = (applications,)
            SERVER.LINUX_ICON_ROOTS = (icon_root,)
            try:
                catalog = SERVER.linux_applications()
                resolved = SERVER.linux_application_icon("sample")
            finally:
                SERVER.LINUX_APPLICATION_ROOTS = original_app_roots
                SERVER.LINUX_ICON_ROOTS = original_icon_roots
        self.assertEqual(catalog["apps"], [{
            "id": "sample",
            "name": "Sample Linux App",
            "comment": "Runs on Debian",
            "icon": "/__aos/linux/icon/sample",
        }])
        self.assertEqual(resolved.name, "sample-app.svg")

    def test_volume_state_reads_pipewire_default_sink(self):
        with patch.object(SERVER, "run_as_aos", return_value=(0, "Volume: 0.65 [MUTED]", "")):
            state = SERVER.volume_state()
        self.assertTrue(state["available"])
        self.assertEqual(state["percentage"], 65)
        self.assertTrue(state["muted"])

    def test_set_volume_changes_pipewire_volume_and_mute(self):
        with patch.object(SERVER, "run_as_aos", return_value=(0, "", "")) as command:
            with patch.object(SERVER, "volume_state", return_value={"available": True, "percentage": 42, "muted": False}):
                state = SERVER.set_volume(42)
        self.assertEqual(state["percentage"], 42)
        self.assertEqual(command.call_args_list, [
            call(["wpctl", "set-volume", "@DEFAULT_AUDIO_SINK@", "42%"], timeout=5),
            call(["wpctl", "set-mute", "@DEFAULT_AUDIO_SINK@", "0"], timeout=5),
        ])

    def test_brightness_state_and_write_use_hardware_backlight(self):
        original_root = SERVER.BACKLIGHT_ROOT
        with TemporaryDirectory() as directory:
            root = Path(directory)
            device = root / "intel_backlight"
            device.mkdir()
            (device / "max_brightness").write_text("1000")
            (device / "brightness").write_text("600")
            SERVER.BACKLIGHT_ROOT = root
            try:
                self.assertEqual(SERVER.brightness_state(), {"available": True, "percentage": 60})
                self.assertEqual(SERVER.set_brightness(35), {"available": True, "percentage": 35})
                self.assertEqual((device / "brightness").read_text(), "350")
            finally:
                SERVER.BACKLIGHT_ROOT = original_root

    def test_iso_kiosk_starts_the_real_aos_page(self):
        script = (REPOSITORY / "iso/config/includes.chroot/etc/skel/.xinitrc").read_text(encoding="utf-8")
        self.assertIn("/a-os.html?aosLiveIso=1", script)
        self.assertNotIn("/index.html?aosLiveIso=1", script)

    def test_secure_browser_accepts_web_addresses_and_rejects_unsafe_schemes(self):
        self.assertEqual(SERVER.normalize_browser_url("accounts.google.com"), "https://accounts.google.com")
        self.assertEqual(SERVER.normalize_browser_url("https://example.com/sign-in"), "https://example.com/sign-in")
        with self.assertRaisesRegex(RuntimeError, "HTTP and HTTPS"):
            SERVER.normalize_browser_url("javascript:alert(1)")
        with self.assertRaisesRegex(RuntimeError, "credentials"):
            SERVER.normalize_browser_url("https://user:secret@example.com")

    def test_secure_browser_uses_a_separate_persistent_profile(self):
        original_state_root = SERVER.STATE_ROOT
        with TemporaryDirectory() as directory:
            SERVER.STATE_ROOT = Path(directory)
            try:
                with patch.object(SERVER, "run", side_effect=[(0, "1000", ""), (0, "", "")]), patch.object(SERVER.subprocess, "Popen") as launcher:
                    address = SERVER.open_native_browser("https://accounts.google.com")
            finally:
                SERVER.STATE_ROOT = original_state_root
        self.assertEqual(address, "https://accounts.google.com")
        command = launcher.call_args.args[0]
        self.assertIn("--app=https://accounts.google.com", command)
        self.assertTrue(any(value.startswith("--user-data-dir=") and "direct-browser-profile" in value for value in command))
        self.assertTrue(launcher.call_args.kwargs["start_new_session"])

    def test_iso_browser_allows_popups_and_exposes_secure_sign_in(self):
        runtime = (REPOSITORY / "public/aos-live-native-runtime.js").read_text(encoding="utf-8")
        bridge = (REPOSITORY / "public/aos-native-bridge.js").read_text(encoding="utf-8")
        self.assertIn('"allow-popups-to-escape-sandbox"', runtime)
        self.assertIn('"/__aos/browser/open"', bridge)
        self.assertIn('"Sign in"', runtime)

    def test_update_archive_stages_and_atomically_installs_native_service(self):
        source = SERVER_PATH.read_bytes()
        with TemporaryDirectory() as directory:
            root = Path(directory)
            archive_path = root / "update.tar.gz"
            member_name = "A-OS-Desktop-revision/iso/config/includes.chroot/usr/local/lib/aos/server.py"
            with tarfile.open(archive_path, "w:gz") as archive:
                member = tarfile.TarInfo(member_name)
                member.size = len(source)
                archive.addfile(member, io.BytesIO(source))
            staged = root / "staged-server.py"
            installed = root / "installed-server.py"
            SERVER.extract_native_server(archive_path, staged)
            original_target = SERVER.NATIVE_SERVER_PATH
            SERVER.NATIVE_SERVER_PATH = installed
            try:
                SERVER.install_native_server(staged)
            finally:
                SERVER.NATIVE_SERVER_PATH = original_target
            self.assertEqual(installed.read_bytes(), source)
            if os.name != "nt":
                self.assertTrue(installed.stat().st_mode & 0o100)

    def test_live_iso_copies_the_read_only_media_to_ram(self):
        config = (REPOSITORY / "iso/auto/config").read_text(encoding="utf-8")
        self.assertIn("persistence toram quiet splash", config)
        self.assertNotIn(" toram ", SERVER.standalone_grub_configuration("system-uuid"))

    def test_update_progress_is_persisted_and_can_resume(self):
        original_path = SERVER.UPDATE_STATE_FILE
        original_state = dict(SERVER.UPDATE_STATE)
        with TemporaryDirectory() as directory:
            SERVER.UPDATE_STATE_FILE = Path(directory) / "update-state.json"
            version = {"version": "3.0", "revision": "a" * 40}
            try:
                SERVER.set_update_state(running=True, stage="downloading", progress=31, version=version)
                saved = json.loads(SERVER.UPDATE_STATE_FILE.read_text(encoding="utf-8"))
                self.assertEqual(saved["progress"], 31)
                SERVER.UPDATE_STATE.update({"running": False, "stage": "idle", "progress": 0, "version": None})
                restored = SERVER.restore_update_state(start_worker=False)
            finally:
                SERVER.UPDATE_STATE_FILE = original_path
                SERVER.UPDATE_STATE.clear()
                SERVER.UPDATE_STATE.update(original_state)
            self.assertTrue(restored["running"])
            self.assertEqual(restored["stage"], "recovering")
            self.assertEqual(restored["version"], version)

    def test_update_download_reconnects_and_resumes_partial_file(self):
        class Response:
            def __init__(self, blocks, status, length):
                self.blocks = iter(blocks)
                self.status = status
                self.headers = {"Content-Length": str(length)}

            def __enter__(self):
                return self

            def __exit__(self, *_):
                return False

            def read(self, _):
                value = next(self.blocks)
                if isinstance(value, Exception):
                    raise value
                return value

        original_path = SERVER.UPDATE_STATE_FILE
        with TemporaryDirectory() as directory:
            root = Path(directory)
            SERVER.UPDATE_STATE_FILE = root / "state.json"
            partial = root / "update.partial"
            first = Response([b"first", SERVER.URLError("offline")], 200, 11)
            second = Response([b"second", b""], 206, 6)
            try:
                with patch.object(SERVER, "urlopen", side_effect=[first, second]) as opener, patch.object(SERVER.time, "sleep"):
                    SERVER.download_update_archive("b" * 40, partial, retries=2)
            finally:
                SERVER.UPDATE_STATE_FILE = original_path
            self.assertEqual(partial.read_bytes(), b"firstsecond")
            resumed_request = opener.call_args_list[1].args[0]
            self.assertEqual(resumed_request.get_header("Range"), "bytes=5-")

    def test_native_hibernate_dialog_uses_session_saving_bridge(self):
        runtime = (REPOSITORY / "public/aos-live-native-runtime.js").read_text(encoding="utf-8")
        self.assertIn('window.aosPowerBridge.perform(action)', runtime)

    def test_terminal_runs_debian_commands_as_the_unprivileged_aos_user(self):
        def terminal_result(command, timeout):
            marker = next(part for part in command[-1].splitlines() if part.startswith("printf '\\n__AOS_TERMINAL_CWD_"))
            marker = marker.split("\\n", 1)[1].split("%s", 1)[0]
            return 0, "hello\n" + marker + "/home/aos/Documents", ""

        with patch.object(SERVER, "security_check") as guard, patch.object(SERVER, "run_as_aos", side_effect=terminal_result) as runner:
            result = SERVER.run_terminal_command("printf hello")
        guard.assert_called_once_with("scan-code", source="printf hello")
        self.assertEqual(result["exitCode"], 0)
        self.assertEqual(result["output"], "hello")
        self.assertEqual(result["cwd"], "/home/aos/Documents")
        self.assertEqual(runner.call_args.args[0][:3], ["bash", "--noprofile", "--norc"])

    def test_linux_file_bridge_rejects_paths_outside_the_aos_home(self):
        with self.assertRaisesRegex(RuntimeError, "Linux home folder"):
            SERVER.safe_native_destination({"nativePath": "../etc/passwd", "name": "passwd"})

    def test_blocked_terminal_command_never_runs(self):
        with patch.object(SERVER, "security_check", side_effect=RuntimeError("Blocked")), patch.object(SERVER, "run_as_aos") as run:
            with self.assertRaises(RuntimeError):
                SERVER.run_terminal_command("some command")
        run.assert_not_called()

    def test_blocked_python_never_runs(self):
        with patch.object(SERVER, "security_check", side_effect=RuntimeError("Blocked")), patch.object(SERVER, "run") as run:
            with self.assertRaises(RuntimeError):
                SERVER.run_python("print('hello')")
        run.assert_not_called()

    def test_missing_guard_cannot_approve_an_app(self):
        with patch.object(SERVER, "SECURITY_GUARD", Path("/missing-aos-security-service")), patch.object(SERVER, "native_security_required", return_value=True):
            with self.assertRaisesRegex(RuntimeError, "unavailable"):
                SERVER.security_check("scan-code", source="hello")
            self.assertTrue(SERVER.security_recovery_required())

    def test_legacy_iso_keeps_working_without_claiming_native_protection(self):
        with patch.object(SERVER, "SECURITY_GUARD", Path("/missing-aos-security-service")), patch.object(SERVER, "native_security_required", return_value=False):
            result = SERVER.security_check("scan-code", source="hello")
            self.assertFalse(result["ok"])
            self.assertTrue(result["legacy"])
            self.assertEqual(SERVER.security_status()["scope"], "unavailable")
            self.assertFalse(SERVER.security_recovery_required())
            with self.assertRaises(RuntimeError):
                SERVER.security_check("approve-update", Path("update"))


if __name__ == "__main__":
    unittest.main()
