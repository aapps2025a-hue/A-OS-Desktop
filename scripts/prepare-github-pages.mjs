import {cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from "node:fs";
import {extname, join} from "node:path";
import {fileURLToPath} from "node:url";

const source = new URL("../public/", import.meta.url);
const output = new URL("../_site/", import.meta.url);
const sourceVersion = JSON.parse(readFileSync(new URL("version.json", source), "utf8"));

rmSync(output, {recursive: true, force: true});
mkdirSync(output, {recursive: true});
cpSync(source, output, {recursive: true});

function walk(folder) {
  for (const entry of readdirSync(folder, {withFileTypes: true})) {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) {
      walk(path);
      continue;
    }
    if (![".html", ".js", ".css", ".json"].includes(extname(entry.name))) continue;
    const original = readFileSync(path, "utf8");
    const relativeAssets = original
      .replaceAll('"/assets/', '"./assets/')
      .replaceAll("'/assets/", "'./assets/")
      .replaceAll("`/assets/", "`./assets/")
      .replaceAll("url(/assets/", "url(./assets/");
    if (relativeAssets !== original) writeFileSync(path, relativeAssets);
  }
}

walk(fileURLToPath(output));
writeFileSync(
  new URL("version.json", output),
  JSON.stringify({
    version: String(sourceVersion.version || "4.0.0"),
    build: new Date().toISOString(),
    revision: process.env.GITHUB_SHA || "github-pages"
  }, null, 2) + "\n"
);
const index = new URL("index.html", output);
if (!existsSync(index)) cpSync(new URL("download-aos.html", output), index);
cpSync(index, new URL("404.html", output));


// Include the self-hosted edition in the Pages download.
await import("./package-server.mjs");

// Keep previously shared branch-based Pages URLs working after an Actions deploy.
mkdirSync(new URL("public/", output), {recursive:true});
for (const name of ["a-os.html", "os.html", "server.html", "aos-site.html"]) {
  writeFileSync(new URL("public/" + name, output),
    `<!doctype html><meta charset="utf-8"><meta name="referrer" content="no-referrer"><title>A-OS</title>
<script>location.replace('../${name}'+location.search+location.hash)</script>
<a href="../${name}">Open A-OS</a>`);
}
