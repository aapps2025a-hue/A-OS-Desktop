// Build the downloadable app strictly from release files, never the host's saved site.
import {chmodSync, cpSync, mkdtempSync, rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join, resolve} from "node:path";
import {execFileSync} from "node:child_process";
const temp = mkdtempSync(join(tmpdir(), "aos-release-"));
const folder = join(temp, "A-OS-Server");
const target = resolve("_site/A-OS-Server.zip");
try {
  rmSync(target, {force:true});
  cpSync("_site", join(folder,"desktop"), {
    recursive:true,
    filter: path => !path.endsWith("assets/video") && !path.endsWith("s9_over_the_horizon.mp3")
  });
  for (const name of ["server.mjs","README.md","Start A-OS Server.command","Start A-OS Server.cmd","console/custom.html","console/shell.txt"]) {
    cpSync(join("server",name),join(folder,name));
  }
  chmodSync(join(folder,"Start A-OS Server.command"),0o755);
  cpSync("LICENSE",join(folder,"LICENSE"));
  execFileSync("zip",["-q","-1","-r",target,"A-OS-Server"],{cwd:temp});
} finally {
  rmSync(temp,{recursive:true,force:true});
}
