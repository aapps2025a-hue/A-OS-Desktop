import {ZipReader,BlobReader} from "@zip.js/zip.js/index-native.js";
import {webOSPage} from "../../windows_app_opener/webos.mjs";
import {packageIcon} from "./app-icons.js";
import {installActions} from "./app-actions.js";

const limit = 25*1024*1024;
const utf8 = bytes => new TextDecoder("utf-8",{fatal:true}).decode(bytes);
const mime = name => ({css:"text/css",js:"text/javascript",mjs:"text/javascript",svg:"image/svg+xml",svc:"image/svg+xml",
  png:"image/png",jpeg:"image/jpeg",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp",ico:"image/x-icon",
  wav:"audio/wav",mp3:"audio/mpeg",mp4:"video/mp4",webm:"video/webm",html:"text/html",htm:"text/html",
  ttf:"font/ttf",woff:"font/woff",woff2:"font/woff2",json:"application/json"})[name.split(".").pop().toLowerCase()] || "application/octet-stream";

function validatePath(name) {
  if (typeof name!=="string" || name.length>512 || /[\\:\0-\x1f]/.test(name) ||
      name.split("/").some(piece=>!piece||piece==="."||piece==="..")) throw Error("Invalid package path.");
}

async function unpack(file) {
  const reader = new ZipReader(new BlobReader(file),{useWebWorkers:false});
  let count=0, remaining=limit;
  const resources = new Map();
  try {
    for await(const entry of reader.getEntriesGenerator()) {
      if (++count>512) throw Error("Too many package entries.");
      if (entry.directory) continue;
      const name = entry.filename;
      validatePath(name);
      if (entry.encrypted || entry.uncompressedSize>remaining || resources.has(name)) throw Error("Package is encrypted, too large or contains duplicate paths.");
      const bytes = new Uint8Array(entry.uncompressedSize);
      let offset=0;
      const writer = new WritableStream({write(part){
        if(offset+part.length>bytes.length) throw Error("Invalid archive size.");
        bytes.set(part,offset);
        offset+=part.length;
      }});
      await entry.getData(writer,{checkSignature:true,useWebWorkers:false});
      if (offset!==bytes.length) throw Error("Incomplete app package.");
      resources.set(name,bytes);
      remaining-=offset;
    }
  } finally { await reader.close(); }
  if (!resources.has("manifest.json")) {
    const roots = new Set([...resources.keys()].map(path=>path.split("/")[0]));
    const prefix = [...roots][0] + "/";
    if (roots.size===1 && [...resources.keys()].every(path=>path.startsWith(prefix)))
      return new Map([...resources].map(([name,data])=>[name.slice(prefix.length),data]));
  }
  return resources;
}

export async function inspect(file) {
  if (!file.size || file.size>limit) throw Error("Choose a non-empty .app file up to 25 MB.");
  if (!/\.app$/i.test(file.name) || /[\\/\0]/.test(file.name)) throw Error("Choose an .app file.");
  let app;
  if (await file.slice(0,2).text()==="PK") {
    const resources=await unpack(file);
    const raw=resources.get("manifest.json");
    if (!raw) {
      const paths=[...resources.keys()];
      const entry=paths.find(path=>/^index\.html?(?:\.app)?$/i.test(path)) || paths.find(path=>/^[^/]+\.html\.app$/i.test(path));
      if(!entry) throw Error("Include index.html, index.html.app or a WebOS manifest.json.");
      app={entry,resources,html:utf8(resources.get(entry))};
    } else {
      if (raw.length>65536) throw Error("Oversized WebOS manifest.");
      const manifest=JSON.parse(utf8(raw));
      const {id,name,version,entry="index.html",permissions=[]}=manifest || {};
      validatePath(entry);
      if (typeof id!=="string" || !/^[a-z0-9][a-z0-9-]{1,31}$/.test(id) || typeof name!=="string" || !name.trim() || name.length>40 ||
          typeof version!=="string" || !/^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(version) || !Array.isArray(permissions) || permissions.length>20 ||
          !permissions.every(p=>typeof p==="string" && p.length<=300) || !resources.has(entry) || !/\.html?$/i.test(entry)) {
        throw Error("Check the WebOS manifest and HTML entry page.");
      }
      app={manifest:{id,name,version,permissions},entry,resources,html:utf8(resources.get(entry)),declaredIcon:manifest.icon};
    }
  } else {
    const html=utf8(await file.arrayBuffer());
    if (html.includes("\0") || !/<(?:!doctype\s+html|html|head|body|main|div|section|script|canvas)\b/i.test(html)) throw Error("Choose an HTML A-OS app or a WebOS .app package.");
    app={html};
  }
  const scanner=window.AOS_SECURITY_API;
  if (!scanner?.dangerReason) throw Error("A-OS Security is not ready. Try again.");
  const scan=(name,source)=>{
    const reason=scanner.dangerReason({name,securityScanText:source},"app");
    if (reason) throw Error("A-OS Security blocked this app. "+reason);
  };
  scan(file.name,app.html);
  if (app.resources) for (const [name,bytes] of app.resources) {
    if (/\.(?:js|mjs|css|html?|html\.app|json|svg|svc|txt)$/i.test(name)) scan(name,utf8(bytes));
  }
  if(app.resources) app.icon=await packageIcon(app.resources,app.declaredIcon,mime);
  return app;
}

// Opaque sandbox. Each app gets a private port to its host.
function bootFrame(helpers, initial, urls, entry, grants, desktopLauncher) {
  const channel = new MessageChannel();
  parent.postMessage({type:grants?"astore-ready":"aos-upload-ready"},"*",[channel.port2]);
  const api=helpers((data,ports)=>channel.port1.postMessage(data,ports));
  if(grants){
    function gesture(){
      if(!navigator.userActivation.isActive) throw Error("Use a button to request this action.");
    }
    if(grants.includes("file-saving")) api.saveFile=(name,blob)=>{
      gesture();
      if(!(blob instanceof Blob)) blob=new Blob([String(blob)],{type:"text/plain"});
      if(blob.size>25*1024*1024) throw Error("Export too large.");
      const link=document.createElement("a");
      link.download=String(name).replace(/[^a-z0-9_. -]/ig,"_");
      if(!/\.(txt|json|csv|png|webp|jpe?g|gif|pdf)$/i.test(link.download)) link.download+=".txt";
      link.href=URL.createObjectURL(blob);
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    };
    if(grants.includes("pc-control")) api.fullscreen=()=>{gesture();return document.documentElement.requestFullscreen();};
    if(grants.includes("file-control")) Object.defineProperty(api,"files",{get:()=>window.os?.fs});
    if(grants.includes("app-control")) for(const action of ["openApp","closeApp"]) {
      api[action]=id=>{gesture();channel.port1.postMessage({action,id:String(id)});};
    }
    if(desktopLauncher && grants.includes("app-control")) api.openByName=name=>{
      gesture();
      return new Promise(resolve=>{
        const reply=new MessageChannel();
        const finish=status=>{clearTimeout(timer);reply.port1.close();resolve(status);};
        const timer=setTimeout(()=>finish("unavailable"),30000);
        reply.port1.onmessage=e=>finish(e.data);
        channel.port1.postMessage({action:"openByName",name:String(name)},[reply.port2]);
      });
    };
    Object.defineProperty(window,"AOS",{value:Object.freeze(api)});
  }
  window.addEventListener("keydown",event=>{
    if(event.isTrusted && event.ctrlKey && event.altKey && event.shiftKey && event.code==="KeyR") {
      event.preventDefault();
      event.stopImmediatePropagation();
      if(!event.repeat) channel.port1.postMessage({runner:true});
    }
  },true);
  const saved = new Map(initial);
  function update(next) {
    const pairs = [...next];
    if (JSON.stringify(pairs).length>4500000) throw new DOMException("App storage is full","QuotaExceededError");
    saved.clear();
    for (const [k,v] of pairs) saved.set(k,v);
    channel.port1.postMessage({data:pairs});
  }
  const storage = {
    get length(){return saved.size;},
    getItem(k){return saved.get(String(k))??null;},
    key(n){return [...saved.keys()][n]??null;},
    setItem(k,v){update(new Map(saved).set(String(k),String(v)));},
    removeItem(k){const next=new Map(saved);next.delete(String(k));update(next);},
    clear(){update(new Map());}
  };
  Object.defineProperty(window,"localStorage",{value:storage});
  window.addEventListener("webosclose",()=>channel.port1.postMessage({close:true}));
  const assets=new Map(urls);
  const original=window.fetch.bind(window);
  window.fetch=(input,opts)=>{
    if (typeof input==="string" && !/^[a-z]+:/i.test(input)) {
      const url=new URL(input,"https://bundle.invalid/"+entry);
      const asset=assets.get(decodeURIComponent(url.pathname.slice(1)));
      if (url.hostname==="bundle.invalid" && asset) return original(asset);
    }
    return original(input,opts);
  };
}

function resolvePath(path,base) {
  if (!path || /^(?:#|\/\/|[a-z]+:)/i.test(path)) return null;
  try { return decodeURIComponent(new URL(path,"https://bundle.invalid/"+base).pathname.slice(1)); }
  catch { return null; }
}
// A relative link can only open another HTML file from this same package.
export function openPackagePage(resources,entry,target,attach) {
  const path=resolvePath(target,entry);
  if(!resources?.has(path) || !/\.html?$/i.test(path)) return;
  window.AOS_STORE_PLATFORM?.openPage(path,frame=>attach(frame,path));
}
function linkedPage(app,urls) {
  // Parse in a detached template so no package script runs in the desktop.
  const template=document.createElement("template");
  template.innerHTML=app.html;
  const css=(value,name)=>value.replace(/url\(\s*(['"]?)(.*?)\1\s*\)/gi,(match,q,path)=>{
    const url=urls.get(resolvePath(path,name));
    return url?'url("'+url+'")':match;
  });
  for (const element of template.content.querySelectorAll("[src],link[href],[poster]")) {
    for (const attr of ["src","href","poster"]) {
      const name=resolvePath(element.getAttribute(attr),app.entry);
      if(!urls.has(name)) continue;
      if (element.tagName==="LINK" && element.rel==="stylesheet") {
        const style=document.createElement("style");
        style.textContent=css(utf8(app.resources.get(name)),name);
        element.replaceWith(style);
      } else element.setAttribute(attr,urls.get(name));
    }
  }
  for(const style of template.content.querySelectorAll("style")) style.textContent=css(style.textContent,app.entry);
  const reset=app.store?"<style>:root{color-scheme:normal}body{background:transparent;color:#151821}button,input,select,textarea{color:revert;background:revert;border:revert}"+
    (app.manifest.window?.transparent?":root,body{background:transparent!important}":"")+"</style>":"";
  const page="<body>"+reset+template.innerHTML+"</body>";
  return app.manifest?webOSPage(page,app):page;
}

export function makePage(app,initial) {
  const urls=new Map();
  for(const [name,bytes] of app.resources||[]) {
    let b64;
    if (bytes.toBase64) b64=bytes.toBase64();
    else {
      let raw="";
      for(let i=0;i<bytes.length;i+=8192) raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
      b64=btoa(raw);
    }
    urls.set(name,"data:"+mime(name)+";base64,"+b64);
  }
  const init=JSON.stringify([initial,[...urls],app.entry||"index.html",app.store?app.manifest.permissions:null,
    !!window.AOS_CMD_RUNNER?.lookupApp]).replaceAll("<","\\u003c");
  const net=app.resources?"":" https:";
  const policy="default-src 'none'; base-uri 'none'; object-src 'none'; form-action 'none'; script-src 'unsafe-inline' data:"+net+
    "; style-src 'unsafe-inline' data:"+net+"; img-src blob: data:; media-src blob: data:"+net+"; font-src data:"+net+"; connect-src blob: data:"+net;
  return '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+policy+'"><script>('+
    bootFrame.toString()+')('+installActions.toString()+',...'+init+');</script>'+(app.resources?linkedPage(app,urls):app.html);
}
