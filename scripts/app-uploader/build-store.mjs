import {build} from "esbuild";
import {readFileSync,writeFileSync,existsSync} from "node:fs";
const output=await build({
  entryPoints:{"astore-studio":"studio.js","astore-runtime":"store-runtime.js"},
  outdir:"../../public",bundle:true,target:"es2022",legalComments:"external",minify:true,
  charset:"utf8",logLevel:"info",metafile:true
});
const packages=new Set(Object.keys(output.metafile.inputs)
  .map(path=>path.match(/^node_modules\/((?:@[^/]+\/)?[^/]+)\//)?.[1]).filter(Boolean));
const notices=[];
for(const name of [...packages].sort()){
  const file=["LICENSE","LICENSE.txt","LICENSE.md","LICENCE"].map(f=>"node_modules/"+name+"/"+f).find(existsSync);
  if(!file) throw Error("Missing license for "+name);
  notices.push(name+"\n\n"+readFileSync(file,"utf8").replaceAll("\r","").trim());
}
writeFileSync("../../public/astore-licenses.txt",notices.join("\n\n-----\n\n")+"\n");
