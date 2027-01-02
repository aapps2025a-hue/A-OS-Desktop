import {unpack,parseManifest,permissions,maxSize} from "./store-policy.mjs";
import {makePage,openPackagePage} from "./packages.js";
import {createActions} from "./app-actions.js";

const actions=window.AOS_APP_ACTIONS=createActions();
// Classic HTML apps predate the package port. Only accept their own frame.
window.addEventListener("message",event=>{
  if(event.data?.type!=="aos-app-action" || event.origin!=="null") return;
  const frame=[...document.querySelectorAll(".dev-published-app iframe,iframe[data-legacy],iframe[title='DevStudio app preview']")]
    .find(f=>f.contentWindow===event.source);
  if(frame) actions.handle(frame,event.data.data);
});

const github="https://raw.githubusercontent.com/aapps2025a-hue/A-Store-Apps/";
const profile=()=>localStorage.getItem("aos-profile")||"Person";
const key=(id,user=profile())=>JSON.stringify([user,id]);
let connection;
// Guest runs in a sandbox without IndexedDB. Its store lives in this frame only.
const guestStores=window.AOS_GUEST?{installed:new Map(),data:new Map(),catalog:new Map()}:null;
function db(store,op,id,value,expected) {
  // A second tab may have removed or updated this app during the download.
  const unchanged=row=>row?.app.sha256===expected;
  const conflict=()=>Error("Installation changed. Please try again.");
  if(guestStores) {
    const table=guestStores[store];
    if(op==="getAll") return Promise.resolve([...table.values()]);
    if(op==="replace") {
      if(!unchanged(table.get(id))) throw conflict();
      table.set(id,value);
      return Promise.resolve();
    }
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
    const s=t.objectStore(store);
    if(op==="replace"){
      const check=s.get(id);
      check.onsuccess=()=>{
        if(!unchanged(check.result)){t.abort();return;}
        s.put(value,id);
      };
      t.oncomplete=()=>resolve();
      t.onabort=()=>reject(t.error||conflict());
      return;
    }
    const r=op==="put"?s.put(value,id):op==="getAll"?s.getAll():s[op](id);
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
let installed=new Map(), owner=profile(),latest=new Map();
const held=new Map(), running=new Map(), busy=new Set();
const newer=(a,b)=>a.localeCompare(b,"en",{numeric:true})>0;
function remember({app,hold}){
  installed.set(app.slug,app);
  if(hold) held.set(app.slug,hold); else held.delete(app.slug);
}
function refreshInstalled(){
  window.dispatchEvent(new Event("astore-installed-change"));
}
async function catalog(){
  const user=profile();
  const old=(await db("installed","getAll").catch(()=>[])).filter(a=>a.user===user);
  if(user!==profile()) return {apps:[],offline:true};
  owner=user;installed.clear();held.clear();old.forEach(remember);
  refreshInstalled();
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
  if(user!==profile()) return {apps:[],offline:true};
  const listings=new Map(apps.map(a=>[a.slug,a]));
  latest=offline?new Map():listings;
  installed.forEach(checkUpdate);
  const combined=new Map([...installed,...listings]);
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
    "app-control":window.AOS_CMD_RUNNER?.lookupApp
      ?"Ask to open A-OS apps or open and close installed community apps"
      :"Ask to open or close installed community apps"
  })[p]).join("\n")+"\n\nAllow this access?");
}
async function install(app,active=()=>true) {
  const user=profile(),id=key(app.slug,user);
  if(busy.has(id)) return false;
  busy.add(id);
  try {
    const old=await db("installed","get",id);
    if(old?.app.sha256===app.sha256) return true;
    if(old && !newer(app.version,old.app.version)) throw Error("This app is already up to date.");
    if(!active() || profile()!==user) return false;
    if(app.permissions.some(p=>!old?.app.permissions.includes(p)) && !consent(app)) return false;
    const response=await fetch(github+app.commit+"/apps/"+app.slug+".app",{credentials:"omit",signal:AbortSignal.timeout(25000)});
    if(!response.ok || Number(response.headers.get("content-length"))>maxSize) throw Error("Package unavailable. Try refreshing the store.");
    const bytes=new Uint8Array(await response.arrayBuffer());
    const verified=await checked(bytes,app);
    if(user!==profile() || !active()) return false;
    const record={app,user,bytes,previous:old?{app:old.app,bytes:old.bytes}:null};
    await commit(id,old,record,verified);
    return true;
  } finally {busy.delete(id);}
}
function state(app) {
  const record=owner===profile() && installed.get(app.slug);
  return !record?"install":newer(app.version,record.version)?"update":"open";
}
async function remove(app){
  const id=key(app.slug);
  await db("installed","delete",id);
  running.delete(id);held.delete(app.slug);
  installed.delete(app.slug);
  refreshInstalled();
}

async function commit(id,old,record,{files,manifest}){
  const {user,app}=record;
  if(user!==profile()) throw Error("A-OS profile changed.");
  // One IndexedDB write swaps the installed bytes and the single rollback copy.
  await db("installed","replace",id,record,old?.app.sha256);
  if(user!==profile()) return;
  remember(record);
  window.AOS_CENTER?.dismiss("update-"+app.sha256);
  const view=running.get(id);
  if(view?.frame.isConnected){
    const layer=view.frame.closest(".astore-app-instance");
    const frame=document.createElement("iframe");
    frame.title=app.name;
    frame.setAttribute("sandbox","allow-scripts");
    view.frame.replaceWith(frame);
    layer.querySelector(".astore-update")?.remove();
    layer.querySelector("header strong").textContent=app.name;
    layer.querySelector("header small").textContent="A-Store app · "+app.version;
    layer.querySelector("header img").src=app.logo;
    layer.dataset.aStoreLogo=app.logo;
    layer.dataset.aStoreName=app.name;
    running.set(id,{frame,user,app});
    await attach(frame,files,manifest,user,id);
  }
  refreshInstalled();
}
async function restoreOptions(){
  const user=profile();
  return (await db("installed","getAll")).filter(r=>r.user===user&&r.previous)
    .map(r=>({slug:r.app.slug,name:r.app.name,logo:r.app.logo,version:r.app.version,previous:r.previous.app.version,hash:r.app.sha256}));
}
async function restore({slug,hash}){
  const user=profile(),id=key(slug);
  if(busy.has(id)) throw Error("Please wait for the current update.");
  busy.add(id);
  try{
    const old=await db("installed","get",id);
    if(!old?.previous || old.app.sha256!==hash || old.previous.app.slug!==slug) throw Error("This version is no longer available.");
    const {app,bytes}=old.previous;
    const verified=await checked(bytes,app);
    if(user!==profile() || (app.permissions.some(p=>!old.app.permissions.includes(p)) && !consent(app))) return false;
    await commit(id,old,{app,user,bytes,hold:old.app.sha256},verified);
    return true;
  } finally {busy.delete(id);}
}
function checkUpdate(app){
  const next=latest.get(app.slug);
  if(!next || owner!==profile() || !newer(next.version,app.version) || held.get(app.slug)===next.sha256) return;
  const id=key(app.slug),view=running.get(id);
  window.AOS_CENTER?.push(app.name,"Update available · "+next.version,"update-"+next.sha256);
  if(!view?.frame.isConnected || view.app.sha256!==app.sha256 || view.offered===next.sha256) return;
  const layer=view.frame.closest(".astore-app-instance");
  if(!layer || layer.querySelector(".astore-update")) return;
  view.offered=next.sha256;
  const panel=document.createElement("section");
  panel.className="astore-update";
  panel.setAttribute("role","status");
  panel.innerHTML='<strong></strong><span></span><div><button>Later</button><button>Update now</button></div>';
  layer.querySelector(".astore-app-window").append(panel);
  const [later,now]=panel.querySelectorAll("button"),detail=panel.querySelector("span");
  const deadline=Date.now()+10000;
  panel.querySelector("strong").textContent=app.name+" needs an update";
  const active=()=>panel.isConnected && running.get(id)===view && view.user===profile() && latest.get(app.slug)?.sha256===next.sha256;
  let timer;
  const close=()=>{clearInterval(timer);panel.remove();};
  later.onclick=close;
  async function update(){
    clearInterval(timer);
    if(!active()) return close();
    now.disabled=later.disabled=true;
    detail.textContent="Checking version "+next.version+"…";
    try{
      if(await install(next,active)){
        window.AOS_CENTER?.push(app.name,"Updated to "+next.version);
      }
      close();
    }catch(e){
      detail.textContent=e.message;
      now.textContent="Retry";
      now.disabled=later.disabled=false;
    }
  }
  now.onclick=update;
  function tick(){
    if(!active()) return close();
    const seconds=Math.ceil((deadline-Date.now())/1000);
    if(seconds<=0) return update();
    detail.textContent=app.version+" → "+next.version+" · Updating in "+seconds+"s";
  }
  timer=setInterval(tick,250);tick();
}

const frames=new WeakMap();
window.addEventListener("message",e=>{
  if(e.data?.type!=="astore-ready"||!e.ports[0]) return;
  const record=frames.get(e.source);
  if(!record||record.bound) return;
  record.bound=true;
  const {frame,user,manifest,id}=record;
  let last=0;
  e.ports[0].onmessage=({data:msg,ports})=>{
    if(!frame.isConnected || user!==profile()) return;
    if(actions.handle(frame,msg,target=>openPackagePage(record.files,record.entry,target,
      (child,path)=>attach(child,record.files,manifest,user,id,path)))) return;
    if(msg?.runner && window.AOS_CMD_RUNNER) return window.AOS_CMD_RUNNER.open();
    if(msg?.close) return frame.closest(".astore-app-instance,.system-window")?.querySelector('.astore-close,button[aria-label="Close"],button[title="Close"]')?.click();
    if(msg?.action && manifest.permissions.includes("app-control")){
      if(msg.action==="openByName" && ports.length===1){
        const reply=status=>{ports[0].postMessage(status);ports[0].close();};
        if(Date.now()-last<1500) return reply("busy");
        if(!frame.getClientRects().length || document.hidden || typeof msg.name!=="string" ||
            !msg.name.trim() || msg.name.length>80 || /[\x00-\x1f]/.test(msg.name)) return reply("unavailable");
        last=Date.now();
        const targetName=msg.name.trim().replace(/\.app$/i,"").toLowerCase();
        const other=installed.get(targetName) || [...installed.values()].find(a=>a.name.toLowerCase()===targetName);
        const target=other ? {name:other.name,open:()=>window.AOS_STORE_PLATFORM.openApp(other)}
          : window.AOS_CMD_RUNNER?.lookupApp(targetName);
        if(!target || other?.slug===manifest.id || target.name.toLowerCase()===manifest.name.toLowerCase()) return reply("unavailable");
        if(!confirm(manifest.name+" wants to open "+target.name+". Allow?")) return reply("cancelled");
        if(!frame.isConnected || user!==profile()) return reply("unavailable");
        try {target.open();reply("requested");} catch {reply("unavailable");}
        return;
      }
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
async function attach(frame,files,manifest,user,id,entry=manifest.entry) {
  const initial=await db("data","get",id)||[];
  if(!frame.isConnected || user!==profile()) return;
  const {permissions:grants}=manifest;
  size(frame.closest(".astore-app-instance,.system-window"),manifest.window);
  frame.setAttribute("sandbox","allow-scripts"+(grants.includes("file-saving")?" allow-downloads":""));
  frame.allow=grants.includes("pc-control")?"fullscreen *":"fullscreen 'none'";
  frame.referrerPolicy="no-referrer";
  frames.set(frame.contentWindow,{frame,user,manifest,id,files,entry});
  frame.srcdoc=makePage({manifest,entry,resources:files,store:true,html:new TextDecoder().decode(files.get(entry))},initial);
}
async function open(frame,app) {
  const user=profile(),id=key(app.slug,user);
  const copy=await db("installed","get",id);
  if(!copy || copy.user!==user) throw Error("Install this app first.");
  const {files,manifest}=await checked(copy.bytes,copy.app);
  await attach(frame,files,manifest,user,id);
  if(!frame.isConnected || user!==profile()) return;
  running.set(id,{frame,user,app:copy.app});
  checkUpdate(copy.app);
  window.AOS_STORE_PLATFORM?.loadCatalog(true);
}
window.AOS_MARKET={catalog,install,state,remove,open,labels,restoreOptions,restore,
  closed(slug){running.delete(key(slug));},
  installed:()=>owner===profile()?[...installed.values()]:[],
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
