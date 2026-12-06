# A-OS for Windows

The Windows companion opens the hosted A-OS desktop in an Edge app window and
provides a deliberately small native bridge. A-OS can ask Windows to show a
native picker for an existing `.exe` or `.lnk`; Windows then names the selected
program and asks for confirmation before launching it.

The helper listens only on `127.0.0.1`, uses a random per-session token and does
not accept command lines, shell commands, paths supplied by web content or
background launches. The selected path always comes from the native picker.

Build the installer executable from the repository root:

```powershell
.\scripts\build-windows-companion.ps1
```

The generated download is written to
`public/downloads/A-OS-for-Windows-Setup.exe`.
Its matching SHA-256 checksum is stored beside it as
`A-OS-for-Windows-Setup.exe.sha256`.
