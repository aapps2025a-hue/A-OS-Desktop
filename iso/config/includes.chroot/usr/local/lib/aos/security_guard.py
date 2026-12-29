#!/usr/bin/env python3
"""Native A-OS scanning and device identity. Never expose key material over HTTP."""

import argparse
import contextlib
import hashlib
import hmac
import json
import os
from pathlib import Path
import socket
import stat
import struct
import subprocess
import tempfile
import time


STATE = Path("/var/lib/aos-security")
MANIFEST = Path("/usr/share/aos-security/boot-manifest.json")
CLAMD_SOCKET = "/run/clamav/clamd.ctl"
TPM_TRANSPORT = "device:/dev/tpmrm0"
MAX_SCAN_BYTES = 128 * 1024 * 1024
MAX_QUARANTINE_BYTES = 512 * 1024 * 1024
MAX_SIGNATURE_AGE = 7 * 24 * 60 * 60
USER_HOME = Path("/home/aos")
BOOT_ID = Path("/proc/sys/kernel/random/boot_id")
BOOT_ROOTS = (Path("/opt/a-os/public"), Path("/usr/local/lib/aos"),
              Path("/opt/a-os/filedrop"), Path("/etc/xdg/autostart"))
BOOT_FILES = (Path("/etc/skel/.xinitrc"), Path("/var/lib/clamav/aos-selftest.ndb"))
# Keep the harmless test signature out of the scanner's own source bytes.
ACCESS_PROBE = bytes.fromhex("414f532d46414e4f544946592d53454c46544553542d3265303862663437366161643461343362383364323731626633313663386263")
CODE_SUFFIXES = {".js", ".mjs", ".html", ".json", ".py", ".sh", ".desktop", ".service", ".wasm"}


class Blocked(RuntimeError):
    pass


def atomic_json(path, value):
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(dir=path.parent)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as output:
            json.dump(value, output, ensure_ascii=True)
            output.flush()
            os.fsync(output.fileno())
        os.replace(temporary, path)
    finally:
        Path(temporary).unlink(missing_ok=True)


def read_json(path, default):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return default


def current_boot_id():
    try:
        value = BOOT_ID.read_text(encoding="ascii").strip()
    except OSError as error:
        raise Blocked("The current Linux boot could not be identified.") from error
    if not value:
        raise Blocked("The current Linux boot could not be identified.")
    return value


@contextlib.contextmanager
def state_lock():
    # Separate from /var/lib/aos: the desktop user owns some of that tree.
    import fcntl
    STATE.mkdir(mode=0o700, parents=True, exist_ok=True)
    os.chmod(STATE, 0o700)
    with (STATE / "lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        yield


def event(action, path, reason):
    events = read_json(STATE / "events.json", [])
    if not isinstance(events, list):
        events = []
    events.append({"at": int(time.time()), "action": action,
                   "name": Path(path).name, "reason": str(reason)[:240]})
    atomic_json(STATE / "events.json", events[-100:])


def tpm(command):
    try:
        result = subprocess.run(command, capture_output=True, timeout=30,
                                env={**os.environ, "TPM2TOOLS_TCTI": TPM_TRANSPORT})
    except (OSError, subprocess.TimeoutExpired) as error:
        raise Blocked("The hardware device key is unavailable.") from error
    if result.returncode:
        # TPM tool errors and key authorization material never enter browser reports.
        raise Blocked("The TPM could not use the A-OS device key.")


def device_mac(payload, provision=False):
    if not Path("/dev/tpmrm0").exists():
        raise Blocked("No usable TPM 2.0 was found on this device.")
    key = STATE / "device-key"
    key.mkdir(mode=0o700, exist_ok=True)
    public, private = key / "device.pub", key / "device.priv"
    if public.exists() != private.exists():
        raise Blocked("The device key needs administrator recovery.")
    if not public.exists() and not provision:
        raise Blocked("The device key has not been provisioned.")
    with tempfile.TemporaryDirectory(dir=STATE) as temporary:
        work = Path(temporary)
        parent, child = work / "parent.ctx", work / "child.ctx"
        try:
            tpm(["tpm2_createprimary", "-Q", "-C", "o", "-G", "rsa", "-c", str(parent)])
            if not public.exists():
                tpm(["tpm2_create", "-Q", "-C", str(parent), "-G", "hmac:sha256",
                     "-a", "fixedtpm|fixedparent|sensitivedataorigin|userwithauth|sign",
                     "-u", str(work / "device.pub"), "-r", str(work / "device.priv")])
                os.replace(work / "device.pub", public)
                os.replace(work / "device.priv", private)
            tpm(["tpm2_load", "-Q", "-C", str(parent), "-u", str(public),
                 "-r", str(private), "-c", str(child)])
            (work / "input").write_bytes(payload)
            tpm(["tpm2_hmac", "-Q", "-c", str(child), "-g", "sha256",
                 "-o", str(work / "mac"), str(work / "input")])
            tag = (work / "mac").read_bytes()
            if len(tag) != 32:
                raise Blocked("The TPM returned an invalid authentication result.")
            return tag.hex()
        finally:
            for context in (child, parent):
                if context.exists():
                    try:
                        tpm(["tpm2_flushcontext", str(context)])
                    except Blocked:
                        pass


def signature_database_ready():
    databases = list(Path("/var/lib/clamav").glob("daily.c[vl]d"))
    if not databases or time.time() - max(p.stat().st_mtime for p in databases) > MAX_SIGNATURE_AGE:
        raise Blocked("Malware definitions are missing or older than seven days. Connect to the internet to update them.")


def scan_bytes(data):
    if len(data) > MAX_SCAN_BYTES:
        raise Blocked("This file exceeds the scanner's 128 MB limit.")
    signature_database_ready()
    try:
        with socket.socket(socket.AF_UNIX, socket.SOCK_STREAM) as client:
            client.settimeout(60)
            client.connect(CLAMD_SOCKET)
            client.sendall(b"zINSTREAM\0")
            for start in range(0, len(data), 65536):
                chunk = data[start:start + 65536]
                client.sendall(struct.pack("!I", len(chunk)) + chunk)
            client.sendall(struct.pack("!I", 0))
            result = b""
            while b"\0" not in result:
                chunk = client.recv(4096)
                if not chunk or len(result) > 8192:
                    raise Blocked("The malware scanner returned an incomplete result.")
                result += chunk
    except (OSError, AttributeError) as error:
        raise Blocked("The malware scanner is unavailable. The app was not started.") from error
    verdict = result.split(b"\0", 1)[0].decode("utf-8", errors="replace")
    if verdict == "stream: OK":
        return ""
    if verdict.startswith("stream: ") and verdict.endswith(" FOUND"):
        return verdict[len("stream: "):-len(" FOUND")]
    raise Blocked("The malware scanner could not finish checking this file.")


def read_regular(path):
    path = Path(path)
    fd = os.open(path, os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0))
    with os.fdopen(fd, "rb") as source:
        before = os.fstat(source.fileno())
        if not stat.S_ISREG(before.st_mode) or before.st_size > MAX_SCAN_BYTES:
            raise Blocked("Only regular files up to 128 MB can be scanned.")
        data = source.read(MAX_SCAN_BYTES + 1)
        after = os.fstat(source.fileno())
        if (before.st_mtime_ns, before.st_size) != (after.st_mtime_ns, after.st_size):
            raise Blocked("The file changed while it was being checked.")
        return data, before


def quarantine(path, data, identity, reason):
    directory = STATE / "quarantine"
    directory.mkdir(mode=0o700, exist_ok=True)
    digest = hashlib.sha256(data).hexdigest()
    destination = directory / (digest + ".blocked")
    if destination.exists():
        if hashlib.sha256(read_regular(destination)[0]).hexdigest() != digest:
            raise Blocked("The quarantine copy could not be verified. The original file was not removed.")
    else:
        used = sum(item.stat().st_size for item in directory.glob("*.blocked"))
        if used + len(data) > MAX_QUARANTINE_BYTES:
            event("blocked", path, "Quarantine storage is full. The original file was not removed.")
            raise Blocked("Quarantine storage is full. Access was blocked; the original file was not removed.")
        fd = os.open(destination, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
        with os.fdopen(fd, "wb") as output:
            output.write(data)
            output.flush()
            os.fsync(output.fileno())
    action = "blocked"
    # Anchor every directory to an open fd. A replaced directory or symlink must
    # never turn quarantine into a root-level arbitrary file deletion.
    try:
        relative = Path(path).absolute().relative_to(USER_HOME)
        if ".." in relative.parts:
            raise ValueError("Unsafe quarantine path")
        directory_fd = os.open(USER_HOME, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
        try:
            for part in relative.parts[:-1]:
                child_fd = os.open(part, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW, dir_fd=directory_fd)
                os.close(directory_fd)
                directory_fd = child_fd
            current = os.stat(relative.name, dir_fd=directory_fd, follow_symlinks=False)
            unchanged = (current.st_dev, current.st_ino, current.st_mtime_ns, current.st_size) == (
                identity.st_dev, identity.st_ino, identity.st_mtime_ns, identity.st_size)
            if unchanged and stat.S_ISREG(current.st_mode):
                os.unlink(relative.name, dir_fd=directory_fd)
                action = "quarantined"
        finally:
            os.close(directory_fd)
    except (OSError, ValueError):
        pass
    atomic_json(destination.with_suffix(".json"), {
        "originalPath": str(path), "reason": reason, "at": int(time.time()),
        "sha256": digest, "action": action})
    event(action, path, reason)


def scan_file(path):
    data, identity = read_regular(path)
    reason = scan_bytes(data)
    if reason:
        if reason.startswith("Heuristics.Limits."):
            raise Blocked("The scanner could not fully inspect " + Path(path).name + ". The file was not removed.")
        quarantine(Path(path), data, identity, reason)
        raise Blocked("A-OS blocked " + Path(path).name + ": " + reason)
    return hashlib.sha256(data).hexdigest()


def authenticated_record(path, payload=None):
    auth = path.with_suffix(".auth.json")
    if payload is not None:
        data = json.dumps(payload, sort_keys=True).encode("utf-8")
        if (STATE / "device-key/device.pub").exists():
            tag = device_mac(data)
            atomic_json(auth, {"mac": tag})
        atomic_json(path, payload)
        return payload
    value = read_json(path, None)
    if value is not None and (STATE / "device-key/device.pub").exists():
        tag = read_json(auth, {}).get("mac", "")
        if not hmac.compare_digest(tag, device_mac(json.dumps(value, sort_keys=True).encode("utf-8"))):
            raise Blocked("The device could not authenticate its update approval.")
    return value


def approve_update(server, release):
    require_ready()
    release = Path(release).resolve(strict=True)
    if release.parent != Path("/var/lib/aos/releases"):
        raise Blocked("The update is outside the A-OS release directory.")
    server_hash = scan_file(server)
    files = {str(path.relative_to(release)): scan_file(path) for path in code_files(release)}
    if "index.html" not in files or "a-os.html" not in files:
        raise Blocked("The update is missing its desktop pages.")
    approvals = authenticated_record(STATE / "updates.json") or {}
    approvals[str(release)] = {"server": server_hash, "files": files}
    authenticated_record(STATE / "updates.json", approvals)


def code_files(root):
    return sorted(path for path in root.rglob("*")
                  if path.is_file() and not path.is_symlink() and path.suffix in CODE_SUFFIXES)


def build_manifest():
    paths = [path for root in BOOT_ROOTS if root.exists() for path in code_files(root)]
    paths.extend(path for path in BOOT_FILES if path.exists())
    paths.extend(Path("/etc/systemd/system").glob("aos-*.service"))
    paths.extend(Path("/etc/clamav").glob("*.conf"))
    manifest = {str(path): hashlib.sha256(path.read_bytes()).hexdigest() for path in sorted(set(paths))}
    atomic_json(MANIFEST, manifest)


def boot_check():
    report = {"bootId": current_boot_id(), "at": int(time.time()), "status": "checking",
              "key": "unavailable", "issues": [], "checked": 0}
    # Invalidate the last successful boot before any operation that can fail.
    atomic_json(STATE / "boot-report.json", report)
    key_required = (STATE / "key-required.json").exists() or (STATE / "device-key/device.pub").exists()
    try:
        device_mac(b"A-OS device identity v1", provision=True)
        report["key"] = "tpm"
        atomic_json(STATE / "key-required.json", {"required": True})
    except Blocked as error:
        report["issues"].append(str(error))
    manifest = read_json(MANIFEST, {})
    try:
        if key_required and report["key"] != "tpm":
            raise Blocked("This installation's existing hardware key is unavailable. Administrator recovery is required.")
        if not isinstance(manifest, dict) or not manifest:
            raise Blocked("The A-OS boot manifest is missing.")
        approvals = authenticated_record(STATE / "updates.json") or {}
        if not isinstance(approvals, dict):
            raise Blocked("The update approval record is invalid.")
        active = Path("/var/lib/aos/active-public")
        release = active.resolve(strict=True) if active.is_symlink() else None
        approval = approvals.get(str(release), {}) if release else {}
        for name, expected in manifest.items():
            data, _ = read_regular(name)
            digest = hashlib.sha256(data).hexdigest()
            allowed = {expected}
            if name == "/usr/local/lib/aos/server.py" and approval.get("server"):
                allowed.add(approval["server"])
            if digest not in allowed:
                raise Blocked("An A-OS boot file changed: " + Path(name).name)
        # clamd may still be loading its database after systemd starts it.
        deadline = time.monotonic() + 90
        while True:
            try:
                scan_bytes(b"A-OS boot scanner readiness")
                break
            except Blocked:
                if time.monotonic() >= deadline:
                    raise
                time.sleep(2)
        # Check the live shell separately: installed updates are not in the ISO manifest.
        if release:
            if Path("/var/lib/aos/releases") not in release.parents:
                raise Blocked("The active A-OS update points outside the release directory.")
            expected_files = approval.get("files", {})
            if not expected_files:
                raise Blocked("This A-OS update has no native security approval.")
            actual_files = {str(path.relative_to(release)): hashlib.sha256(read_regular(path)[0]).hexdigest()
                            for path in code_files(release)}
            if actual_files != expected_files:
                raise Blocked("The approved A-OS update files have changed.")
            for path in code_files(release):
                scan_file(path)
                report["checked"] += 1
        for name in manifest:
            scan_file(name)
            report["checked"] += 1
        # Check saved hooks, even though the kiosk no longer implicitly runs them.
        home = Path("/home/aos")
        startup = [home / name for name in (".xinitrc", ".xsession", ".xprofile", ".profile")]
        for root in (home / ".config/autostart", home / ".config/openbox"):
            if root.exists():
                startup.extend(path for path in root.rglob("*") if path.is_file())
        for path in startup:
            if path.exists():
                scan_file(path)
                report["checked"] += 1
        report["status"] = "checked"
    except (Blocked, OSError, ValueError, TypeError, AttributeError) as error:
        report["status"] = "blocked"
        report["issues"].append(str(error))
    payload = json.dumps(report, sort_keys=True).encode("utf-8")
    if report["key"] == "tpm":
        try:
            atomic_json(STATE / "boot-report-auth.json", {"mac": device_mac(payload)})
        except Blocked as error:
            report["key"] = "unavailable"
            report["status"] = "blocked"
            report["issues"].append(str(error))
    atomic_json(STATE / "boot-report.json", report)
    return report


def on_access_running():
    try:
        return subprocess.run(["systemctl", "is-active", "--quiet", "aos-onaccess.service"],
                              capture_output=True, timeout=5).returncode == 0
    except (OSError, subprocess.TimeoutExpired):
        return False


def access_self_test():
    if not scan_bytes(ACCESS_PROBE).startswith("AOS.AccessProbe"):
        raise Blocked("The harmless file-access test signature is unavailable.")
    descriptor, name = tempfile.mkstemp(prefix=".aos-access-test-", dir="/opt/a-os")
    try:
        with os.fdopen(descriptor, "wb") as output:
            output.write(ACCESS_PROBE)
        os.chmod(name, 0o644)
        script = (
            "import sys\n"
            "try:\n"
            "    open(sys.argv[1], 'rb').read()\n"
            "except PermissionError:\n"
            "    sys.exit(13)\n"
        )
        deadline = time.monotonic() + 30
        while True:
            result = subprocess.run(["runuser", "-u", "aos", "--", "/usr/bin/python3", "-I", "-c", script, name],
                                    capture_output=True, timeout=10)
            if result.returncode == 13:
                return
            if time.monotonic() >= deadline:
                raise Blocked("Linux did not block the harmless file-access test. Access protection is unavailable.")
            time.sleep(1)
    finally:
        Path(name).unlink(missing_ok=True)


def verified_boot_report():
    report = read_json(STATE / "boot-report.json", {})
    if not isinstance(report, dict) or report.get("status") != "checked":
        raise Blocked("A-OS is in security recovery. Resolve the boot report before starting apps.")
    if report.get("bootId") != current_boot_id():
        raise Blocked("The saved security report belongs to a previous boot.")
    if (STATE / "key-required.json").exists() and report.get("key") != "tpm":
        raise Blocked("This installation's hardware key protection is unavailable.")
    if report.get("key") == "tpm":
        saved = read_json(STATE / "boot-report-auth.json", {}).get("mac", "")
        actual = device_mac(json.dumps(report, sort_keys=True).encode("utf-8"))
        if not hmac.compare_digest(saved, actual):
            raise Blocked("The boot report could not be authenticated by this device.")
    return report


def access_events():
    # Log lines are display data only. Never turn a path from a log into a root command.
    try:
        with (STATE / "onaccess.log").open("rb") as source:
            source.seek(0, os.SEEK_END)
            source.seek(max(0, source.tell() - 65536))
            lines = source.read(65536).decode("utf-8", errors="replace").splitlines()
        return [{"name": "File access", "action": "blocked", "reason": line[-320:]}
                for line in lines if " FOUND" in line and "AOS.AccessProbe" not in line][-10:]
    except OSError:
        return []


def status_report():
    report = read_json(STATE / "boot-report.json", {})
    if not isinstance(report, dict):
        report = {}
    try:
        verified_boot_report()
    except Blocked as error:
        report = {**report, "status": "blocked", "issues": [*report.get("issues", []), str(error)]}
    events = read_json(STATE / "events.json", [])
    if not isinstance(events, list):
        events = []
    try:
        scan_bytes(b"A-OS scanner health check")
        scanner = "ready"
    except Blocked:
        scanner = "unavailable"
    return {"ok": True, "boot": report, "events": events[-10:] + access_events(),
            "scanner": scanner, "onAccess": on_access_running(),
            "keyExportable": False if report.get("key") == "tpm" else None,
            "scope": "native-a-os"}


def require_ready():
    verified_boot_report()
    if not on_access_running():
        raise Blocked("File access protection is unavailable. The app was not started.")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=("build-manifest", "boot", "status", "scan", "scan-code", "scan-tree", "approve-update", "access-test"))
    parser.add_argument("path", nargs="?")
    parser.add_argument("release", nargs="?")
    args = parser.parse_args()
    if os.geteuid() != 0:
        raise SystemExit("The native guard must run as root.")
    try:
        if args.action == "build-manifest":
            build_manifest()
            return
        with state_lock():
            if args.action == "boot":
                report = boot_check()
                print(json.dumps(report))
                if report["status"] == "checked":
                    print("AOS_SECURITY_BOOT_CHECKED key=" + report["key"])
            elif args.action == "status":
                print(json.dumps(status_report()))
            elif args.action == "approve-update":
                approve_update(args.path, args.release)
                print(json.dumps({"ok": True}))
            elif args.action == "access-test":
                access_self_test()
                print(json.dumps({"ok": True}))
                print("AOS_FILE_ACCESS_PREVENTION_READY")
            else:
                require_ready()
                if args.action == "scan-code":
                    import sys
                    reason = scan_bytes(sys.stdin.buffer.read(MAX_SCAN_BYTES + 1))
                    if reason:
                        event("blocked", "Submitted code", reason)
                        raise Blocked("A-OS blocked this code: " + reason)
                elif args.action == "scan-tree":
                    for path in code_files(Path(args.path)):
                        scan_file(path)
                elif args.path:
                    scan_file(Path(args.path))
                else:
                    raise Blocked("No file was provided for scanning.")
                print(json.dumps({"ok": True}))
    except (Blocked, OSError, ValueError, subprocess.TimeoutExpired) as error:
        print(json.dumps({"ok": False, "error": str(error)}))
        raise SystemExit(1)


if __name__ == "__main__":
    main()
