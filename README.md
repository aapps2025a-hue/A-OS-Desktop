# A-OS Desktop

A-OS Desktop is the best OS for computers you have ever used. It is web-based,
like a web OS for computers, and built to be better.

A-OS Desktop is a html-based computer interface with local files, apps,
widgets, account profiles, device sharing, security tools, and a customizable
desktop. 

<img width="1920" height="1080" alt="The new A-OS Liquid backgroungs are here, with some A-AI backgrounds too!" src="https://github.com/user-attachments/assets/27d186ca-aec0-4402-a2dc-a8aa51ad3402" />

## New Stuff

A-OS 4.0 adds fully reorderable and resizable taskbar controls, collision-safe
widgets, original A-OS notification and call sounds, and richer desktop motion.
It keeps the screenshot studio, FileDrop, native Debian terminal, and
Linux-backed files from A-OS 3.5.
## Run locally

Serve the `public` folder with any static web server. For example:

```powershell
python -m http.server 5000 --directory public
```

Then open `http://127.0.0.1:5000/`.

Opening `public/index.html` directly with a `file:` URL is not supported because
browser security rules block parts of the module and storage system.

## A-Store

- `public/store.html` is the standalone A-Store for browsers and Windows app installation.
- `public/store-dev.html` opens A-Store Dev directly.
- `public/downloads/A-Store-Android.apk` is the local Android build artifact.
- The public APK is distributed from the `astore-android-v1.0.0` GitHub release because Firebase's Spark plan blocks executable uploads.
- `android/astore/app` contains the Android A-Store client.
- `android/astore/storeapp` is the native host used to build a separate APK for each catalog app.
- `.github/workflows/build-astore-apps.yml` scans the catalog every five minutes, builds signed APKs, and publishes them in the `astore-apps` GitHub release.

A-Store Dev can import a folder containing `index.html`, edit HTML, CSS,
JavaScript, JSON, and local backend routes, attach a logo and preview media,
scan the package, and publish or update it through the shared Firestore catalog.
Publishing requires an A-Applications account. New apps appear in the catalog
immediately but retain a reputation warning until they qualify for the active
top-1,000 list. The home promotion area contains only administrator-selected
one-week show-off apps or highly downloaded apps.

On Android, A-Store installs each catalog item as a separate application with a
stable package identity. Updating an app keeps that identity and its Android
data. The signing key is stored only in GitHub Actions secrets; it is not part
of this repository.

Build the Android package with Android Studio or:

```powershell
cd android/astore
./gradlew assembleDebug
```

To test one generated app locally:

```powershell
node scripts/build-astore-apks.mjs --debug --only a-ai --output dist/astore-apks
```

## Assets

Runtime assets live in these folders:

- `public/assets/icons`
- `public/assets/icons/aos-originals` (recovered editable vector designs)
- `public/assets/emojis/aos-3d` (the active A-OS Originals emoji pack)
- `public/assets/backgrounds`
- `public/assets/media`
- `public/assets/sounds`
- `public/assets/cursors`
- `public/assets/os`

The boot animation is `public/assets/os/A-OS Boot.gif`. You can replace it with
another GIF using the same filename. The asset generator only creates files
that are missing, so it will never overwrite a replacement:

```powershell
python scripts/generate-a-os-assets.py
```

## First run and app icons

Open `a-os.html` in a fresh browser profile to try Hello setup. Existing
profiles keep their settings. The setup source is `scripts/app-uploader/setup.jsx`
and its stylesheet is `public/aos-setup.css`.

For a custom icon, put `icon.svg`, `icon.svc` (SVG content), `icon.png`,
`icon.jpg`, `icon.jpeg`, `icon.webp`, `icon.ico` or `icon.gif` inside your
`.app` folder or package. Keep one icon next to `index.html` or `index.html.app`
for predictable results. The web uploader also accepts WebOS manifests.
Root icons take priority over nested icons and the manifest fallback.

Run `npm ci` and `npm run build` in `scripts/app-uploader` to regenerate the
setup and uploader scripts. With the desktop served on port 5019, run
`node test-setup.cjs` and `node test.cjs`. Set `AOS_TEST_ICONS=1` for the
dedicated package icon tests.

## CMD Runner

On A-OS Web, press **Ctrl + Shift + Alt + R** or open **CMD Runner** from
the app menu. Type an app name and press Enter. Use the arrows to choose
between matches. The shortcut also works on the Hello and sign-in screens.
Before sign-in, apps and uploads open on an isolated Guest desktop with
temporary storage. **Leave guest** discards that session and returns to
the original screen. On a new device, `setup` still starts the real setup.

- `setup` or `settup` opens Hello. On an existing desktop it keeps your account.
- `desktop` starts Desktop.app and minimizes windows.
- `upld file` opens a file picker and adds a file or .app to the desktop.
- `refresh sys` asks before replacing edited or missing system images and
  apps with the originals. It keeps your documents and uploaded apps.

In Task Manager, select **Desktop.app** and **End Task** to stop the
desktop without closing other windows. Click CMD Runner or use the shortcut
to start it again. If `/OS/Apps/Desktop.app` is missing, use `refresh sys`.
Each successful password unlock has a 1 in 20 chance of starting with
the desktop stopped. This also happens at the overload threshold of 40
non-core windows or 10 unresponsive apps. Manual restarts skip the random
check. The existing crash guard still handles overloads above those limits.

Set `AOS_TEST_RUNNER=1` or `AOS_TEST_DESKTOP=1` when running `node test.cjs`
to exercise command handling or Guest and desktop recovery in a test profile.

## Publish

Firebase Hosting:

```powershell
firebase deploy --only hosting --project a-os-desktop
```

Firebase sends desktop visitors directly to the GitHub Pages desktop. The
predeploy script stages the Firebase build in `.firebase/desktop-hosting`.
Only the legacy `/a-os.html` entry checks for an embedded Windows companion
before forwarding browser visits. The companion requires a same-origin desktop.
Store pages, downloads and `/version.json` remain on Firebase.

GitHub Pages publishes automatically whenever the `main` branch is pushed.
The Pages workflow prepares a copy of `public` with project-relative asset URLs;
it does not modify the Firebase build.

## Bootable ISO

The open-source Debian Live configuration is in `iso`. GitHub Actions builds a
real ISO-hybrid image that starts the packaged A-OS interface directly and
serves this exact `public` folder locally, including the same A-OS boot GIF.
The generated ISO and SHA-256 checksum are published in the `iso-v3.5.0`
GitHub release. The release is blocked unless both the USB image and a generated
installed UEFI disk boot to the packaged A-OS HTML in QEMU.

## License

The A-OS software is MIT licensed. Third-party media keeps its original license;
where required, attribution is stored next to the asset. The local Samsung audio
file is intentionally excluded from the public repository.

