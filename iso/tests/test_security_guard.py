import hashlib
import importlib.util
import json
import os
from pathlib import Path
import socket
import tempfile
import unittest
from unittest.mock import MagicMock, patch


ROOT = Path(__file__).resolve().parents[2]
SPEC = importlib.util.spec_from_file_location("aos_security_guard", ROOT / "iso/config/includes.chroot/usr/local/lib/aos/security_guard.py")
GUARD = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(GUARD)


class SecurityGuardTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.root = Path(self.temporary.name)
        self.state = self.root / "state"
        self.state.mkdir()
        self.state_patch = patch.object(GUARD, "STATE", self.state)
        self.state_patch.start()
        self.addCleanup(self.state_patch.stop)
        self.addCleanup(self.temporary.cleanup)
        self.boot_patch = patch.object(GUARD, "current_boot_id", return_value="test-boot")
        self.boot_patch.start()
        self.addCleanup(self.boot_patch.stop)
        self.socket_patch = patch.object(GUARD.socket, "AF_UNIX", 1, create=True)
        self.socket_patch.start()
        self.addCleanup(self.socket_patch.stop)

    def fake_scanner(self, replies):
        client = MagicMock()
        client.recv.side_effect = replies
        client.__enter__.return_value = client
        return client

    def test_access_probe_matches_database_but_not_packaged_guard(self):
        signature = ROOT / "iso/config/includes.chroot/var/lib/clamav/aos-selftest.ndb"
        self.assertEqual(bytes.fromhex(signature.read_text().strip().split(":")[-1]), GUARD.ACCESS_PROBE)
        self.assertNotIn(GUARD.ACCESS_PROBE, Path(GUARD.__file__).read_bytes())

    def test_scan_streams_exact_bytes_and_accepts_only_clean_verdict(self):
        client = self.fake_scanner([b"stream: ", b"OK\0"])
        with patch.object(GUARD, "signature_database_ready"), patch.object(GUARD.socket, "socket", return_value=client):
            self.assertEqual(GUARD.scan_bytes(b"safe data"), "")
        messages = [call.args[0] for call in client.sendall.call_args_list]
        self.assertEqual(messages, [b"zINSTREAM\0", b"\0\0\0\x09safe data", b"\0\0\0\0"])

    def test_scanner_detection_is_not_mistaken_for_clean(self):
        client = self.fake_scanner([b"stream: Test.Signature FOUND\0"])
        with patch.object(GUARD, "signature_database_ready"), patch.object(GUARD.socket, "socket", return_value=client):
            self.assertEqual(GUARD.scan_bytes(b"test input"), "Test.Signature")

    def test_scanner_errors_fail_closed(self):
        for reply in (b"stream: Permission denied ERROR\0", b"OK\0", b"", b"strange response\0"):
            with self.subTest(reply=reply):
                client = self.fake_scanner([reply])
                with patch.object(GUARD, "signature_database_ready"), patch.object(GUARD.socket, "socket", return_value=client):
                    with self.assertRaises(GUARD.Blocked):
                        GUARD.scan_bytes(b"test")

    def test_missing_scanner_and_oversized_content_are_blocked(self):
        with patch.object(GUARD, "signature_database_ready"), patch.object(GUARD.socket, "socket", side_effect=OSError("offline")):
            with self.assertRaises(GUARD.Blocked):
                GUARD.scan_bytes(b"test")
        with patch.object(GUARD, "MAX_SCAN_BYTES", 3):
            with self.assertRaises(GUARD.Blocked):
                GUARD.scan_bytes(b"four")

    def test_old_definitions_are_not_reported_as_ready(self):
        database = self.root / "daily.cld"
        database.write_bytes(b"test database")
        os.utime(database, (1, 1))
        with patch.object(Path, "glob", return_value=[database]):
            with self.assertRaisesRegex(GUARD.Blocked, "older than seven days"):
                GUARD.signature_database_ready()

    def test_critical_file_is_blocked_and_preserved(self):
        target = self.root / "boot.py"
        target.write_bytes(b"test input")
        with patch.object(GUARD, "scan_bytes", return_value="Test.Signature"):
            with self.assertRaises(GUARD.Blocked):
                GUARD.scan_file(target)
        self.assertTrue(target.exists())
        copies = list((self.state / "quarantine").glob("*.blocked"))
        self.assertEqual(copies[0].read_bytes(), b"test input")
        self.assertEqual(GUARD.read_json(self.state / "events.json", [])[0]["action"], "blocked")

    def test_scan_limit_detection_does_not_delete_or_quarantine(self):
        target = self.root / "large-archive.zip"
        target.write_bytes(b"test archive")
        with patch.object(GUARD, "scan_bytes", return_value="Heuristics.Limits.Exceeded.MaxFileSize"):
            with self.assertRaisesRegex(GUARD.Blocked, "not removed"):
                GUARD.scan_file(target)
        self.assertTrue(target.exists())
        self.assertFalse((self.state / "quarantine").exists())

    def test_repeated_detection_does_not_duplicate_quarantine_data(self):
        target = self.root / "boot.py"
        target.write_bytes(b"test input")
        data, identity = GUARD.read_regular(target)
        GUARD.quarantine(target, data, identity, "Test.Signature")
        GUARD.quarantine(target, data, identity, "Test.Signature")
        self.assertEqual(len(list((self.state / "quarantine").glob("*.blocked"))), 1)

    def test_full_quarantine_never_deletes_the_original(self):
        target = self.root / "file.app"
        target.write_bytes(b"test input")
        data, identity = GUARD.read_regular(target)
        with patch.object(GUARD, "MAX_QUARANTINE_BYTES", 0):
            with self.assertRaisesRegex(GUARD.Blocked, "storage is full"):
                GUARD.quarantine(target, data, identity, "Test.Signature")
        self.assertEqual(target.read_bytes(), data)

    @unittest.skipUnless(os.name == "posix", "Requires Linux directory file descriptors")
    def test_detected_user_file_is_removed_from_original_location(self):
        home = self.root / "home"
        home.mkdir()
        target = home / "unsafe.app"
        target.write_bytes(b"test input")
        with patch.object(GUARD, "USER_HOME", home), patch.object(GUARD, "scan_bytes", return_value="Test.Signature"):
            with self.assertRaises(GUARD.Blocked):
                GUARD.scan_file(target)
        self.assertFalse(target.exists())
        self.assertEqual(GUARD.read_json(self.state / "events.json", [])[0]["action"], "quarantined")

    @unittest.skipUnless(os.name == "posix", "Requires Linux directory file descriptors")
    def test_parent_symlink_cannot_delete_outside_user_home(self):
        home = self.root / "home"
        home.mkdir()
        outside = self.root / "outside"
        outside.mkdir()
        target = outside / "important"
        target.write_bytes(b"important data")
        (home / "link").symlink_to(outside, target_is_directory=True)
        with patch.object(GUARD, "USER_HOME", home), patch.object(GUARD, "scan_bytes", return_value="Test.Signature"):
            with self.assertRaises(GUARD.Blocked):
                GUARD.scan_file(home / "link/important")
        self.assertTrue(target.exists())

    @unittest.skipUnless(os.name == "posix", "Requires Linux directory file descriptors")
    def test_replaced_file_is_not_deleted(self):
        home = self.root / "home"
        home.mkdir()
        target = home / "app"
        target.write_bytes(b"original")
        data, identity = GUARD.read_regular(target)
        replacement = home / "replacement"
        replacement.write_bytes(b"replacement")
        os.replace(replacement, target)
        with patch.object(GUARD, "USER_HOME", home):
            GUARD.quarantine(target, data, identity, "Test.Signature")
        self.assertEqual(target.read_bytes(), b"replacement")

    def test_modified_boot_file_prevents_app_start(self):
        target = self.root / "boot.py"
        target.write_bytes(b"changed boot file")
        manifest = self.root / "manifest.json"
        manifest.write_text(json.dumps({str(target): hashlib.sha256(b"original").hexdigest()}))
        with patch.object(GUARD, "MANIFEST", manifest), patch.object(GUARD, "device_mac", side_effect=GUARD.Blocked("No TPM")):
            report = GUARD.boot_check()
        self.assertEqual(report["status"], "blocked")
        self.assertIn("boot file changed", " ".join(report["issues"]))
        with self.assertRaises(GUARD.Blocked):
            GUARD.require_ready()

    def test_tampered_boot_report_is_rejected(self):
        GUARD.atomic_json(self.state / "boot-report.json", {"status": "checked", "key": "tpm", "bootId": "test-boot"})
        GUARD.atomic_json(self.state / "boot-report-auth.json", {"mac": "a" * 64})
        with patch.object(GUARD, "device_mac", return_value="b" * 64):
            with self.assertRaisesRegex(GUARD.Blocked, "authenticated"):
                GUARD.require_ready()

    def test_previous_boot_report_cannot_authorize_new_boot(self):
        GUARD.atomic_json(self.state / "boot-report.json", {
            "status": "checked", "key": "unavailable", "bootId": "previous-boot"})
        with self.assertRaisesRegex(GUARD.Blocked, "previous boot"):
            GUARD.require_ready()

    def test_boot_invalidates_old_success_before_provisioning(self):
        GUARD.atomic_json(self.state / "boot-report.json", {"status": "checked"})
        with patch.object(GUARD, "device_mac", side_effect=OSError("device offline")):
            with self.assertRaises(OSError):
                GUARD.boot_check()
        self.assertEqual(GUARD.read_json(self.state / "boot-report.json", {})["status"], "checking")
        with self.assertRaises(GUARD.Blocked):
            GUARD.require_ready()

    def test_existing_hardware_key_cannot_silently_downgrade(self):
        GUARD.atomic_json(self.state / "key-required.json", {"required": True})
        with patch.object(GUARD, "device_mac", side_effect=GUARD.Blocked("TPM unavailable")):
            report = GUARD.boot_check()
        self.assertEqual(report["status"], "blocked")
        self.assertIn("existing hardware key", " ".join(report["issues"]))

    def test_missing_access_protection_blocks_launch(self):
        GUARD.atomic_json(self.state / "boot-report.json", {
            "status": "checked", "key": "unavailable", "bootId": "test-boot"})
        with patch.object(GUARD, "on_access_running", return_value=False):
            with self.assertRaisesRegex(GUARD.Blocked, "access protection"):
                GUARD.require_ready()

    def test_onaccess_findings_are_reported_without_executing_log_content(self):
        (self.state / "onaccess.log").write_text(
            "/home/aos/test: Test.Signature FOUND\nnormal status\n/opt/a-os/test: AOS.AccessProbe.UNOFFICIAL FOUND\n")
        events = GUARD.access_events()
        self.assertEqual(len(events), 1)
        self.assertEqual(events[0]["action"], "blocked")

    def test_access_self_test_requires_signature_and_actual_denial(self):
        real_mkstemp = tempfile.mkstemp
        def temporary_probe(**kwargs):
            return real_mkstemp(prefix=kwargs["prefix"], dir=self.root)
        with patch.object(GUARD, "scan_bytes", return_value="AOS.AccessProbe.UNOFFICIAL"), \
                patch.object(GUARD.tempfile, "mkstemp", side_effect=temporary_probe), \
                patch.object(GUARD.subprocess, "run", return_value=MagicMock(returncode=13)):
            GUARD.access_self_test()
        self.assertFalse(list(self.root.glob(".aos-access-test-*")))

    def test_access_self_test_rejects_notify_only_mode(self):
        real_mkstemp = tempfile.mkstemp
        def temporary_probe(**kwargs):
            return real_mkstemp(prefix=kwargs["prefix"], dir=self.root)
        with patch.object(GUARD, "scan_bytes", return_value="AOS.AccessProbe.UNOFFICIAL"), \
                patch.object(GUARD.tempfile, "mkstemp", side_effect=temporary_probe), \
                patch.object(GUARD.time, "monotonic", side_effect=[0, 31]), \
                patch.object(GUARD.subprocess, "run", return_value=MagicMock(returncode=0)):
            with self.assertRaisesRegex(GUARD.Blocked, "did not block"):
                GUARD.access_self_test()
        self.assertFalse(list(self.root.glob(".aos-access-test-*")))

    def test_access_self_test_never_runs_when_probe_signature_is_missing(self):
        with patch.object(GUARD, "scan_bytes", return_value=""), patch.object(GUARD.subprocess, "run") as runner:
            with self.assertRaisesRegex(GUARD.Blocked, "signature is unavailable"):
                GUARD.access_self_test()
        runner.assert_not_called()

    def test_authenticated_approval_is_checked_before_use(self):
        key = self.state / "device-key"
        key.mkdir()
        (key / "device.pub").write_bytes(b"public data")
        record = self.state / "updates.json"
        with patch.object(GUARD, "device_mac", return_value="a" * 64):
            GUARD.authenticated_record(record, {"release": "approved"})
            self.assertEqual(GUARD.authenticated_record(record), {"release": "approved"})
        with patch.object(GUARD, "device_mac", return_value="b" * 64):
            with self.assertRaisesRegex(GUARD.Blocked, "authenticate"):
                GUARD.authenticated_record(record)

    def test_missing_device_key_has_no_software_secret_fallback(self):
        with patch.object(Path, "exists", return_value=False):
            with self.assertRaises(GUARD.Blocked):
                GUARD.device_mac(b"test", provision=True)
        self.assertEqual(list(self.state.iterdir()), [])


if __name__ == "__main__":
    unittest.main()
