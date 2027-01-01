import { cpSync, existsSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = realpathSync(fileURLToPath(new URL("../", import.meta.url)));
const { hosting } = JSON.parse(readFileSync(join(root, "firebase.json"), "utf8"));
const desktop = hosting.redirects.find(rule => new RegExp(rule.regex).test("/")).destination;
const source = join(root, "public");
const output = join(root, ".firebase", "desktop-hosting");

// Keep the Pages and ISO desktop unchanged. Only replace this generated build.
if (existsSync(output)) {
  if (realpathSync(output) !== output || !existsSync(join(output, ".generated"))) {
    throw new Error("Refusing to replace an unrecognized Firebase staging directory");
  }
  rmSync(output, { recursive: true });
}
cpSync(source, output, {
  recursive: true,
  filter: path => !/^(\.|node_modules$)|\.(apk|exe)$/i.test(basename(path))
});
writeFileSync(join(output, ".generated"), "");

// Installed Windows hosts frame this exact path with a same-origin restriction.
// Hosting redirects cannot distinguish the host query from a normal browser visit.
cpSync(join(source, "a-os.html"), join(output, "windows-desktop.html"));
writeFileSync(join(output, "a-os.html"), `<!doctype html>
<meta charset="utf-8">
<title>A-OS</title>
<script>
  const host = self !== top && new URLSearchParams(location.search).get("aosWindowsHost") === "1";
  location.replace((host ? "/windows-desktop.html" : ${JSON.stringify(desktop)}) + location.search + location.hash);
</script>
<noscript><meta http-equiv="refresh" content="0;url=${desktop}"></noscript>
`);
