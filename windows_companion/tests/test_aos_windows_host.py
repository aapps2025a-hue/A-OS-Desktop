import tempfile
import unittest
from pathlib import Path

from windows_companion.aos_windows_host import add_host_query, is_launchable_path, wrapper_html


class WindowsHostTests(unittest.TestCase):
    def test_host_query_preserves_existing_query(self):
        value = add_host_query("https://example.com/a-os.html?preview=1")
        self.assertIn("preview=1", value)
        self.assertIn("aosWindowsHost=1", value)

    def test_only_existing_exe_and_shortcuts_are_launchable(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            executable = root / "demo.exe"
            shortcut = root / "demo.lnk"
            script = root / "unsafe.cmd"
            executable.write_bytes(b"test")
            shortcut.write_bytes(b"test")
            script.write_bytes(b"test")
            self.assertTrue(is_launchable_path(executable))
            self.assertTrue(is_launchable_path(shortcut))
            self.assertFalse(is_launchable_path(script))
            self.assertFalse(is_launchable_path(root / "missing.exe"))

    def test_wrapper_validates_the_remote_origin(self):
        page = wrapper_html("https://a-os-desktop.web.app/a-os.html", "secret")
        self.assertIn("https://a-os-desktop.web.app", page)
        self.assertIn("aos-windows:request", page)
        self.assertIn("X-AOS-Host-Token", page)


if __name__ == "__main__":
    unittest.main()
