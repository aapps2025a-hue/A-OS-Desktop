import {build} from "esbuild";
import {readdirSync} from "node:fs";

const assets = new URL("../../public/assets/",import.meta.url);
const inventory = ["icons","backgrounds","os","pets/pixel-penguin"].flatMap(dir=>
  readdirSync(new URL(dir+"/",assets)).filter(file=>/\.(png|jpg|jpeg|svg|webp|gif|ico)$/i.test(file))
    .map(file=>dir+"/"+file)
);
await build({
  entryPoints:["uploader.js"],bundle:true,loader:{".css":"text",".html":"text"},legalComments:"inline",
  define:{AOS_BUNDLED_IMAGES:JSON.stringify(inventory)},target:"es2022",outfile:"../../public/aos-web-uploader.js"
});
