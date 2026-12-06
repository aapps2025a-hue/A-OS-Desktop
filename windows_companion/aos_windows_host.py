"""A-OS for Windows companion host.

Runs A-OS in an Edge app window and exposes one guarded native capability:
choosing and launching a Windows .exe or .lnk after explicit confirmation.
"""

from __future__ import annotations

import argparse
import hmac
import html
import json
import os
import queue
import secrets
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tkinter import Tk, filedialog, messagebox


APP_NAME = "A-OS for Windows"
APP_VERSION = "1.0.0"
DEFAULT_WEB_URL = "https://a-os-desktop.web.app/a-os.html"
DEFAULT_PORT = 0
LAUNCHABLE_EXTENSIONS = {".exe", ".lnk"}


def local_app_data() -> Path:
    return Path(os.environ.get("LOCALAPPDATA", Path.home() / "AppData" / "Local"))


def install_directory() -> Path:
    return local_app_data() / "Programs" / APP_NAME


def state_path() -> Path:
    return local_app_data() / "A-OS" / "windows-host.json"


def add_host_query(url: str) -> str:
    parsed = urllib.parse.urlsplit(url)
    query = urllib.parse.parse_qsl(parsed.query, keep_blank_values=True)
    query = [(key, value) for key, value in query if key != "aosWindowsHost"]
    query.append(("aosWindowsHost", "1"))
    return urllib.parse.urlunsplit((parsed.scheme, parsed.netloc, parsed.path, urllib.parse.urlencode(query), parsed.fragment))


def is_launchable_path(path: str | Path) -> bool:
    candidate = Path(path)
    return candidate.is_file() and candidate.suffix.lower() in LAUNCHABLE_EXTENSIONS


def browser_path() -> str | None:
    candidates = [
        Path(os.environ.get("PROGRAMFILES(X86)", "")) / "Microsoft" / "Edge" / "Application" / "msedge.exe",
        Path(os.environ.get("PROGRAMFILES", "")) / "Microsoft" / "Edge" / "Application" / "msedge.exe",
        local_app_data() / "Microsoft" / "Edge" / "Application" / "msedge.exe",
        Path(os.environ.get("PROGRAMFILES", "")) / "Google" / "Chrome" / "Application" / "chrome.exe",
        Path(os.environ.get("PROGRAMFILES(X86)", "")) / "Google" / "Chrome" / "Application" / "chrome.exe",
    ]
    for candidate in candidates:
        if candidate.is_file():
            return str(candidate)
    return None


def open_app_window(url: str) -> None:
    browser = browser_path()
    if browser:
        subprocess.Popen(
            [browser, "--app=" + url, "--start-maximized", "--new-window"],
            close_fds=True,
        )
        return
    os.startfile(url)  # type: ignore[attr-defined]


def wrapper_html(remote_url: str, token: str) -> str:
    remote_url = add_host_query(remote_url)
    origin_parts = urllib.parse.urlsplit(remote_url)
    remote_origin = f"{origin_parts.scheme}://{origin_parts.netloc}"
    remote_json = json.dumps(remote_url)
    origin_json = json.dumps(remote_origin)
    token_json = json.dumps(token)
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>{html.escape(APP_NAME)}</title>
  <style>
    html,body,iframe{{width:100%;height:100%;margin:0;border:0;overflow:hidden;background:#061927}}
    iframe{{display:block}}
  </style>
</head>
<body>
  <iframe id="aos" title="A-OS for Windows" src="{html.escape(remote_url, quote=True)}"
    allow="clipboard-read; clipboard-write; fullscreen"></iframe>
  <script>
    (() => {{
      const token = {token_json};
      const remoteOrigin = {origin_json};
      const remoteUrl = {remote_json};
      const frame = document.getElementById('aos');
      const headers = {{'Content-Type':'application/json','X-AOS-Host-Token':token}};
      const tellReady = () => frame.contentWindow.postMessage({{
        type:'aos-windows:host-ready', version:{json.dumps(APP_VERSION)}
      }}, remoteOrigin);
      async function nativeCall(action) {{
        const response = await fetch('/api/' + action, {{method:'POST',headers,body:'{{}}'}});
        const result = await response.json();
        if (!response.ok || result.ok === false) throw new Error(result.error || 'Windows host request failed.');
        return result;
      }}
      window.addEventListener('message', async (event) => {{
        if (event.origin !== remoteOrigin || event.source !== frame.contentWindow) return;
        const data = event.data || {{}};
        if (data.type !== 'aos-windows:request') return;
        let result;
        try {{
          result = data.action === 'status'
            ? {{ok:true,connected:true,version:{json.dumps(APP_VERSION)}}}
            : await nativeCall(data.action);
        }} catch (error) {{
          result = {{ok:false,error:error && error.message ? error.message : String(error)}};
        }}
        frame.contentWindow.postMessage({{type:'aos-windows:response',requestId:data.requestId,result}}, remoteOrigin);
      }});
      frame.addEventListener('load', tellReady);
      setInterval(tellReady, 1500);
      const heartbeat = () => fetch('/api/heartbeat', {{method:'POST',headers,body:'{{}}'}}).catch(() => {{}});
      heartbeat();
      setInterval(heartbeat, 5000);
    }})();
  </script>
</body>
</html>"""


class ActionDispatcher:
    def __init__(self, root: Tk) -> None:
        self.root = root
        self.actions: queue.Queue[tuple[str, threading.Event, dict]] = queue.Queue()
        self.root.after(75, self._pump)

    def submit(self, action: str, timeout: float = 180.0) -> dict:
        completed = threading.Event()
        holder: dict = {}
        self.actions.put((action, completed, holder))
        if not completed.wait(timeout):
            return {"ok": False, "error": "Windows did not answer in time."}
        return holder.get("result", {"ok": False, "error": "Windows host returned no result."})

    def _pump(self) -> None:
        try:
            while True:
                action, completed, holder = self.actions.get_nowait()
                try:
                    holder["result"] = self._perform(action)
                except Exception as exc:  # Native UI errors must reach the web view safely.
                    holder["result"] = {"ok": False, "error": str(exc)}
                completed.set()
        except queue.Empty:
            pass
        self.root.after(75, self._pump)

    def _perform(self, action: str) -> dict:
        if action != "launch":
            return {"ok": False, "error": "That native action is not supported."}
        selected = filedialog.askopenfilename(
            parent=self.root,
            title="Choose a Windows app to run in A-OS",
            filetypes=[("Windows applications", "*.exe *.lnk"), ("All files", "*.*")],
        )
        if not selected:
            return {"ok": False, "cancelled": True, "error": "No Windows app was selected."}
        if not is_launchable_path(selected):
            return {"ok": False, "error": "A-OS can launch only existing .exe and .lnk files."}
        name = Path(selected).name
        allowed = messagebox.askyesno(
            APP_NAME,
            f"Run this Windows app?\n\n{name}\n\nOnly continue if you trust this program.",
            parent=self.root,
        )
        if not allowed:
            return {"ok": False, "cancelled": True, "error": "Launch cancelled."}
        os.startfile(selected)  # type: ignore[attr-defined]
        return {"ok": True, "launched": name}


class HostState:
    def __init__(self, token: str, dispatcher: ActionDispatcher) -> None:
        self.token = token
        self.dispatcher = dispatcher
        self.last_heartbeat = time.monotonic()


def make_handler(host_state: HostState, remote_url: str):
    class Handler(BaseHTTPRequestHandler):
        server_version = "AOSWindowsHost/1.0"

        def log_message(self, _format: str, *_args) -> None:
            return

        def _authorized(self) -> bool:
            supplied = self.headers.get("X-AOS-Host-Token", "")
            return hmac.compare_digest(supplied, host_state.token)

        def _json(self, status: int, payload: dict) -> None:
            body = json.dumps(payload).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self) -> None:
            parsed = urllib.parse.urlsplit(self.path)
            if parsed.path != "/app":
                self.send_error(404)
                return
            query = urllib.parse.parse_qs(parsed.query)
            supplied = query.get("token", [""])[0]
            if not hmac.compare_digest(supplied, host_state.token):
                self.send_error(403)
                return
            body = wrapper_html(remote_url, host_state.token).encode("utf-8")
            frame_origin = urllib.parse.urlsplit(add_host_query(remote_url))
            frame_source = f"{frame_origin.scheme}://{frame_origin.netloc}"
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Security-Policy", f"default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; frame-src {frame_source};")
            self.send_header("X-Frame-Options", "DENY")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.end_headers()
            self.wfile.write(body)

        def do_POST(self) -> None:
            parsed = urllib.parse.urlsplit(self.path)
            if not self._authorized():
                self._json(403, {"ok": False, "error": "Invalid A-OS host token."})
                return
            length = min(int(self.headers.get("Content-Length", "0") or 0), 4096)
            if length:
                self.rfile.read(length)
            if parsed.path == "/api/heartbeat":
                host_state.last_heartbeat = time.monotonic()
                self._json(200, {"ok": True})
                return
            if parsed.path == "/api/launch":
                result = host_state.dispatcher.submit("launch")
                self._json(200 if result.get("ok") else 400, result)
                return
            self._json(404, {"ok": False, "error": "Unknown native action."})

    return Handler


def powershell_quote(value: str) -> str:
    return "'" + value.replace("'", "''") + "'"


def create_shortcut(target: Path, shortcut: Path) -> None:
    shortcut.parent.mkdir(parents=True, exist_ok=True)
    command = (
        "$w=New-Object -ComObject WScript.Shell;"
        f"$s=$w.CreateShortcut({powershell_quote(str(shortcut))});"
        f"$s.TargetPath={powershell_quote(str(target))};"
        f"$s.WorkingDirectory={powershell_quote(str(target.parent))};"
        f"$s.IconLocation={powershell_quote(str(target) + ',0')};"
        "$s.Save()"
    )
    subprocess.run(
        ["powershell.exe", "-NoProfile", "-NonInteractive", "-Command", command],
        check=True,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    )


def register_uninstaller(executable: Path) -> None:
    import winreg

    key_path = r"Software\Microsoft\Windows\CurrentVersion\Uninstall\A-OS for Windows"
    with winreg.CreateKey(winreg.HKEY_CURRENT_USER, key_path) as key:
        winreg.SetValueEx(key, "DisplayName", 0, winreg.REG_SZ, APP_NAME)
        winreg.SetValueEx(key, "DisplayVersion", 0, winreg.REG_SZ, APP_VERSION)
        winreg.SetValueEx(key, "Publisher", 0, winreg.REG_SZ, "A-OS")
        winreg.SetValueEx(key, "DisplayIcon", 0, winreg.REG_SZ, str(executable))
        winreg.SetValueEx(key, "InstallLocation", 0, winreg.REG_SZ, str(executable.parent))
        winreg.SetValueEx(key, "UninstallString", 0, winreg.REG_SZ, f'"{executable}" --uninstall')
        winreg.SetValueEx(key, "NoModify", 0, winreg.REG_DWORD, 1)
        winreg.SetValueEx(key, "NoRepair", 0, winreg.REG_DWORD, 1)


def install_self() -> bool:
    if not getattr(sys, "frozen", False):
        messagebox.showerror(APP_NAME, "Build the Windows executable before installing it.")
        return False
    destination_dir = install_directory()
    destination_dir.mkdir(parents=True, exist_ok=True)
    destination = destination_dir / "A-OS-for-Windows.exe"
    if Path(sys.executable).resolve() != destination.resolve():
        shutil.copy2(sys.executable, destination)
    desktop = Path(os.environ.get("USERPROFILE", str(Path.home()))) / "Desktop" / f"{APP_NAME}.lnk"
    start_menu = Path(os.environ.get("APPDATA", "")) / "Microsoft" / "Windows" / "Start Menu" / "Programs" / f"{APP_NAME}.lnk"
    create_shortcut(destination, desktop)
    create_shortcut(destination, start_menu)
    register_uninstaller(destination)
    messagebox.showinfo(APP_NAME, "A-OS for Windows is installed. It is available on your desktop and Start menu.")
    subprocess.Popen([str(destination), "--installed"], close_fds=True)
    return True


def uninstall_self() -> None:
    if not messagebox.askyesno(APP_NAME, "Uninstall A-OS for Windows from this account?"):
        return
    desktop = Path(os.environ.get("USERPROFILE", str(Path.home()))) / "Desktop" / f"{APP_NAME}.lnk"
    start_menu = Path(os.environ.get("APPDATA", "")) / "Microsoft" / "Windows" / "Start Menu" / "Programs" / f"{APP_NAME}.lnk"
    for shortcut in (desktop, start_menu):
        shortcut.unlink(missing_ok=True)
    try:
        import winreg

        winreg.DeleteKey(winreg.HKEY_CURRENT_USER, r"Software\Microsoft\Windows\CurrentVersion\Uninstall\A-OS for Windows")
    except OSError:
        pass
    cleanup = Path(tempfile.gettempdir()) / f"aos-windows-uninstall-{secrets.token_hex(4)}.cmd"
    cleanup.write_text(
        "@echo off\r\ntimeout /t 2 /nobreak >nul\r\n"
        f'rmdir /s /q "{install_directory()}"\r\n'
        'del /q "%~f0"\r\n',
        encoding="utf-8",
    )
    subprocess.Popen(["cmd.exe", "/c", str(cleanup)], creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))


def existing_host() -> dict | None:
    try:
        data = json.loads(state_path().read_text(encoding="utf-8"))
        request = urllib.request.Request(
            f"http://127.0.0.1:{int(data['port'])}/api/heartbeat",
            data=b"{}",
            method="POST",
            headers={"Content-Type": "application/json", "X-AOS-Host-Token": str(data["token"])},
        )
        with urllib.request.urlopen(request, timeout=1.5) as response:
            if response.status == 200:
                return data
    except (OSError, ValueError, KeyError, urllib.error.URLError):
        return None
    return None


def run_host(remote_url: str) -> None:
    current = existing_host()
    if current:
        open_app_window(f"http://127.0.0.1:{current['port']}/app?token={urllib.parse.quote(str(current['token']))}")
        return

    root = Tk()
    root.withdraw()
    dispatcher = ActionDispatcher(root)
    token = secrets.token_urlsafe(32)
    host_state = HostState(token, dispatcher)
    server = ThreadingHTTPServer(("127.0.0.1", DEFAULT_PORT), make_handler(host_state, remote_url))
    port = server.server_address[1]
    state_file = state_path()
    state_file.parent.mkdir(parents=True, exist_ok=True)
    state_file.write_text(json.dumps({"port": port, "token": token, "pid": os.getpid()}), encoding="utf-8")
    server_thread = threading.Thread(target=server.serve_forever, name="aos-windows-host", daemon=True)
    server_thread.start()
    open_app_window(f"http://127.0.0.1:{port}/app?token={urllib.parse.quote(token)}")

    started = time.monotonic()

    def stop_if_idle() -> None:
        if time.monotonic() - started > 45 and time.monotonic() - host_state.last_heartbeat > 30:
            root.quit()
            return
        root.after(5000, stop_if_idle)

    root.after(5000, stop_if_idle)
    try:
        root.mainloop()
    finally:
        server.shutdown()
        server.server_close()
        try:
            saved = json.loads(state_file.read_text(encoding="utf-8"))
            if saved.get("pid") == os.getpid():
                state_file.unlink(missing_ok=True)
        except (OSError, ValueError):
            pass


def main() -> int:
    parser = argparse.ArgumentParser(description=APP_NAME)
    parser.add_argument("--install", action="store_true")
    parser.add_argument("--installed", action="store_true")
    parser.add_argument("--uninstall", action="store_true")
    parser.add_argument("--web-url", default=os.environ.get("AOS_WEB_URL", DEFAULT_WEB_URL))
    args = parser.parse_args()
    if os.name != "nt":
        raise SystemExit("A-OS for Windows can run only on Windows.")
    if args.uninstall:
        uninstall_self()
        return 0
    if args.install:
        return 0 if install_self() else 1
    installed_path = install_directory() / "A-OS-for-Windows.exe"
    running_installed = getattr(sys, "frozen", False) and Path(sys.executable).resolve() == installed_path.resolve()
    if getattr(sys, "frozen", False) and not args.installed and not running_installed:
        if messagebox.askyesno(APP_NAME, "Install A-OS as a Windows app for this account?"):
            return 0 if install_self() else 1
    run_host(args.web_url)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
