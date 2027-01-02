import {unpack,parseManifest,permissions,maxSize} from "./store-policy.mjs";
import {makePage} from "./packages.js";

const github="https://raw.githubusercontent.com/aapps2025a-hue/A-Store-Apps/";
const profile=()=>localStorage.getItem("aos-profile")||"Person";
const key=(id,user=profile())=>JSON.stringify([user,id]);
let connection;
// Guest runs in a sandbox without IndexedDB. Its store lives in this frame only.
const guestStores=window.AOS_GUEST?{installed:new Map(),data:new Map(),catalog:new Map()}:null;
function db(store,op,id,value) {
  if(guestStores) {
    const table=guestStores[store];
    if(op==="getAll") return Promise.resolve([...table.values()]);
    if(op==="put") table.set(id,value);
    if(op==="delete") table.delete(id);
    return Promise.resolve(table.get(id));
  }
  connection ||= new Promise((resolve,reject)=>{
    const req=indexedDB.open("astore-community",1);
    req.onupgradeneeded=()=>{for (const k of ["data","installed","catalog"]) req.result.createObjectStore(k);};
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
  return connection.then(database=>new Promise((resolve,reject)=>{
    const t=database.transaction(store,op==="get"||op==="getAll"?"readonly":"readwrite");
    const s=t.objectStore(store), r=op==="put"?s.put(value,id):op==="getAll"?s.getAll():s[op](id);
    t.oncomplete=()=>resolve(r.result);
    t.onabort=()=>reject(t.error||Error("Could not access A-Store storage."));
  }));
}

function entries({commit,apps}) {
  if(!/^[0-9a-f]{40}$/.test(commit)||!Array.isArray(apps)) throw Error("Invalid catalog.");
  return apps.map(a=>{
    const m=parseManifest(JSON.stringify({...a,icon:"icon.png",entry:"index.html"}));
    if(!/^[a-f0-9]{64}$/.test(a.sha256) || !/^data:image\/(?:png|jpeg|gif|webp|x-icon);base64,[A-Za-z0-9+/]+=*$/.test(a.icon)) throw Error("Invalid catalog record.");
    return {slug:m.id,name:m.name,description:m.description,version:m.version,logo:a.icon,
      community:true,category:"Tools",publisher:"A-Store community",commit,sha256:m.sha256,
      permissions:m.permissions,window:m.window};
  });
}
let installed=new Map();
async function catalog(){
  const user=profile();
  const old=(await db("installed","getAll").catch(()=>[])).filter(a=>a.user===user);
  installed=new Map(old.map(a=>[a.app.slug,a.app]));
  let apps,offline=false;
  try {
    const r=await fetch(github+"refs/heads/catalog/catalog.json",{cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(10000)});
    if(!r.ok) throw Error();
    const json=await r.json();
    apps=entries(json);
    await db("catalog","put","latest",json).catch(()=>{});
  }catch{
    offline=true;
    const cached=await db("catalog","get","latest").catch(()=>null);
    apps=cached?entries(cached):[];
  }
  const combined=new Map([...installed,...apps.map(a=>[a.slug,a])]);
  return {apps:[...combined.values()],offline};
}
async function checked(bytes,app) {
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),n=>n.toString(16).padStart(2,"0")).join("");
  if(digest!==app.sha256) throw Error("Package does not match the reviewed copy.");
  const result=await unpack(bytes);
  const m=result.manifest;
  if(m.id!==app.slug || m.version!==app.version || m.name!==app.name || JSON.stringify(m.permissions)!==JSON.stringify(app.permissions))
    throw Error("Package details differ from the listing.");
  return result;
}
const labels=app=>app.permissions.map(p=>permissions[p]).join(", ")||"No extra permissions";
function consent(app){
  if(!app.permissions.length) return true;
  return confirm(app.name+" requests the following access in A-OS.\n\n"+app.permissions.map(p=>({
    "file-saving":"Save downloads to your device",
    "file-control":"Manage its private virtual files",
    "pc-control":"Enter fullscreen on request",
    "app-control":"Ask to open or close installed community apps"
  })[p]).join("\n")+"\n\nAllow this access?");
}
async function install(app) {
  const user=profile();
  if (!consent(app)) return false;
  const response=await fetch(github+app.commit+"/apps/"+app.slug+".app",{credentials:"omit",signal:AbortSignal.timeout(25000)});
  if(!response.ok || Number(response.headers.get("content-length"))>maxSize) throw Error("Package unavailable. Try refreshing the store.");
  const bytes=new Uint8Array(await response.arrayBuffer());
  await checked(bytes,app);
  if(user!==profile()) throw Error("Profile changed. Try again.");
  await db("installed","put",key(app.slug,user),{app,user,bytes});
  installed.set(app.slug,app);
  return true;
}
function state(app) {
  const record=installed.get(app.slug);
  return !record?"install":record.sha256===app.sha256?"open":"update";
}
async function remove(app){
  await db("installed","delete",key(app.slug));
  installed.delete(app.slug);
}

const frames=new WeakMap();
window.addEventListener("message",e=>{
  if(e.data?.type!=="astore-ready"||!e.ports[0]) return;
  const record=frames.get(e.source);
  if(!record||record.bound) return;
  record.bound=true;
  const {frame,user,manifest,id}=record;
  let last=0;
  e.ports[0].onmessage=({data:msg})=>{
    if(!frame.isConnected || user!==profile()) return;
    if(msg?.runner && window.AOS_CMD_RUNNER) return window.AOS_CMD_RUNNER.open();
    if(msg?.close) return frame.closest(".astore-app-instance,.system-window")?.querySelector('.astore-close,button[aria-label="Close"],button[title="Close"]')?.click();
    if(msg?.action && manifest.permissions.includes("app-control")){
      if(Date.now()-last<1500 || !["openApp","closeApp"].includes(msg.action)) return;
      const other=installed.get(msg.id);
      if(!other || other.slug===manifest.id) return;
      last=Date.now();
      const opening=msg.action==="openApp";
      const target=document.querySelector('.astore-app-instance[data-a-store-slug="'+other.slug+'"]');
      if(!opening&&!target) return;
      if(!confirm(manifest.name+" wants to "+(opening?"open ":"close ")+other.name+". Allow?")) return;
      if(opening) window.AOS_STORE_PLATFORM.openApp(other);
      else target.querySelector(".astore-close").click();
      return;
    }
    const pairs=msg?.data;
    if(!Array.isArray(pairs)||pairs.length>8192||!pairs.every(p=>Array.isArray(p)&&p.length===2&&p.every(x=>typeof x==="string"))||JSON.stringify(pairs).length>4500000) return;
    db("data","put",id,pairs).catch(()=>window.dispatchEvent(new CustomEvent("aos-notification",{detail:{message:"Could not save "+manifest.name+" data."}})));
  };
});
function size(layer,{width,height,minWidth,minHeight,transparent=true}){
  // Desktop windows use a centre origin for their drag transform. The
  // standalone store positions the upper left corner directly.
  const native=layer.classList.contains("system-window");
  const bar=layer.querySelector("header")?.offsetHeight || (native?43:54);
  const w=Math.min(innerWidth-16,width), h=Math.min(innerHeight-100,height+bar);
  Object.assign(layer.style,{width:w+"px",height:h+"px",minWidth:Math.min(w,minWidth)+"px",minHeight:Math.min(h,minHeight+bar)+"px",
    left:native?"50%":Math.max(8,(innerWidth-w)/2)+"px",top:native?"calc(50% - 24px)":Math.max(8,(innerHeight-h)/2-24)+"px"});
  layer.classList.toggle("astore-transparent",transparent);
  if(transparent) for(const node of layer.querySelectorAll(":scope > .astore-app-window,:scope > .aos-uploader-host,iframe")){
    node.style.setProperty("background","transparent","important");
  }
  if(transparent) layer.style.setProperty("background","transparent","important");
}
async function attach(frame,files,manifest,user,id) {
  const initial=await db("data","get",id)||[];
  if(!frame.isConnected || user!==profile()) return;
  const {entry,permissions:grants}=manifest;
  size(frame.closest(".astore-app-instance,.system-window"),manifest.window);
  frame.setAttribute("sandbox","allow-scripts"+(grants.includes("file-saving")?" allow-downloads":""));
  frame.allow=grants.includes("pc-control")?"fullscreen *":"fullscreen 'none'";
  frame.referrerPolicy="no-referrer";
  frames.set(frame.contentWindow,{frame,user,manifest,id});
  frame.srcdoc=makePage({manifest,entry,resources:files,store:true,html:new TextDecoder().decode(files.get(entry))},initial);
}
async function open(frame,app) {
  const user=profile(),id=key(app.slug,user);
  const copy=await db("installed","get",id);
  if(!copy||copy.app.sha256!==app.sha256) throw Error("Install this version first.");
  const {files,manifest}=await checked(copy.bytes,copy.app);
  await attach(frame,files,manifest,user,id);
}
window.AOS_MARKET={catalog,install,state,remove,open,labels,installed:()=>[...installed.values()],
  async upload(host,file,uploadId){
    const user=profile();
    const {files,manifest}=await unpack(new Uint8Array(await file.arrayBuffer()));
    if(!host.isConnected || profile()!==user) return;
    if(!consent(manifest)) throw Error("Permission request cancelled.");
    const frame=document.createElement("iframe");
    frame.title=manifest.name;
    host.replaceChildren(frame);
    await attach(frame,files,manifest,user,key("upload:"+uploadId,user));
  }
};
