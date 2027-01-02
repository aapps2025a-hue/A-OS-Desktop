// Regenerate after the normal build when publishing a new desktop release.
// Keep the last ten distinct releases, newest first. No Git access at runtime.
import {execFileSync} from "node:child_process";
import {readFileSync,writeFileSync,mkdirSync,existsSync} from "node:fs";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
import {basename} from "node:path";

process.chdir(fileURLToPath(new URL("../../",import.meta.url)));
const releases = [
  ["b8873fd","Classic A-Store"],
  ["9dd6e96","A-Store Studio"],
  ["0c7f839","Guest desktop"],
  ["1a5ba6b","CMD Runner"],
  ["4d9bcd4","Hello setup"],
  ["4655011","Calculator and .app Uploader"],
  ["c53447a","A-OS Pet"],
  ["9d0ae1b","Web protection"],
  ["025cee7","Restart sound"],
  ["f9fb710","Notification sound"]
];
const dir="public/aos-builds/";
mkdirSync(dir+"files",{recursive:true});
const git=(...args)=>execFileSync("git",args,{encoding:"utf8",maxBuffer:16*1024*1024});
const main="assets/index-D5wdOlTt-managed9.js";
const links=/(?:src|href)="\.\/([^"?]+\.(?:js|css))(?:\?[^"]*)?"/g;
const shared=/^(?:vendor\/|assets\/emojis\/|aos-(?:security-service|native-security|responsiveness-guard|boot-sequence)\.)/;
const blobs=new Map();
function fileFor(path,hash) {
  if (blobs.has(hash)) return blobs.get(hash);
  let text=git("cat-file","blob",hash);
  if(path===main){
    const heading='(0,i.jsx)("h1",{children:c}),c==="Language"?';
    if(!text.includes(heading)) throw Error("Check Settings integration for "+hash);
    text=text.replace(heading,'(0,i.jsx)("h1",{children:c}),c==="Device"&&window.AOS_HISTORY?.button(x),c==="Language"?');
  }else if(existsSync("public/"+path) && readFileSync("public/"+path,"utf8").replace(/\r\n/g,"\n")===text){
    blobs.set(hash,null);
    return null;
  }
  text=text.replaceAll("document.currentScript.src",'new URL("./'+path+'",document.baseURI).href');
  // Styles in the archive still point at the web edition's common artwork.
  if(path.endsWith(".css")) text=text.replace(/url\((["']?)(?:\.\/)?(assets\/)/g,"url($1../../$2");
  const name=archive(path,text);
  blobs.set(hash,name);
  return name;
}
function archive(path,text){
  const name=createHash("sha256").update(text).digest("hex").slice(0,14)+"-"+basename(path);
  writeFileSync(dir+"files/"+name,text);
  return name;
}
const index=[];
for(const [id,title] of releases){
  const tree=new Map(git("ls-tree","-r",id,"public").trim().split("\n").map(line=>{
    const [info,path]=line.split("\t");
    return [path.slice(7),info.split(" ")[2]];
  }));
  // Never reintroduce the retired advertising script when restoring a build.
  let html=git("show",id+":public/a-os.html").replace(/^.*counter12\.com.*\n/gm,"");
  html=html.replace(/^\s*<meta charset="UTF-8"\s*\/?>\s*$/mi,"");
  const bundle=fileFor(main,tree.get(main));
  const loader=git("show",id+":public/aos-desktop-loader.js").replace(/import\("\.\/assets\/index-[^"]+"\)/,'import("./'+bundle+'")');
  if(!loader.includes(bundle)) throw Error("Missing desktop import for "+id);
  const boot=archive("aos-desktop-loader.js",loader);
  html=html.replace(links,(original,path)=>{
    if(shared.test(path)) return original;
    if(!tree.has(path)) throw Error("Missing asset "+path+" in "+id);
    const copy=path==="aos-desktop-loader.js"?boot:fileFor(path,tree.get(path));
    return copy?original.split('"')[0]+'"./aos-builds/files/'+copy+'"':original;
  });
  html=html.replace("<head>",'<head>\n    <base href="../">\n    <meta charset="UTF-8">\n    <link rel="stylesheet" href="./aos-updates.css?v=updates1">\n    <script src="./aos-builds/index.js?v=updates1"></script>\n    <script data-build="'+id+'" src="./aos-history.js?v=updates1"></script>');
  writeFileSync(dir+id+".html",html);
  index.push({id,title,date:git("show","-s","--format=%cs",id).trim(),bundle});
}
writeFileSync(dir+"index.js","window.AOS_RELEASES = "+JSON.stringify(index,null,2)+";\n");
console.log("Archived",index.length,"A-OS web releases.");
