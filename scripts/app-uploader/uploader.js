import {inspect,makePage,openPackagePage} from "./packages.js";
import styles from "./uploader.css";
import {systemFiles} from "./system-files.js";
import {installRunner} from "./cmd-runner.js";

if (new URLSearchParams(location.search).get("aosLiveIso") !== "1" && !window.AOS_NATIVE_BRIDGE &&
    document.documentElement.dataset.aosSurface==="desktop") install();

function install() {
  const style=document.createElement("style");
  style.textContent=styles;
  document.head.append(style);
  const notify=message=>window.dispatchEvent(new CustomEvent("aos-notification",{detail:{message}}));
  const profile=()=>localStorage.getItem("aos-profile")||"Person";
  const files=()=>JSON.parse(localStorage.getItem("aos-files")||"[]");
  const isUpload=item=>item?.type==="file" && /^web-upload-[a-f0-9-]{36}$/.test(item.uploadId);
  const lookup=id=>system.get("os-upload-"+id);
  // Standalone HTML apps can also be authored in Files. Exclude shortcuts,
  // private launchers and internal files of folder packages.
  function looseApps(list){
    const parents=new Map(list.map(item=>[item.id,item]));
    return list.filter(item=>{
      if(item.type!=="file" || item.systemApp || item.uploadId || item.protected || item.hidden ||
         !/\.app$/i.test(item.name) || !/^\s*</.test(item.content) || item.parent==="os-apps-dir" ||
         /^(?:os-|sysuser|hello-app)/i.test(item.id)) return false;
      let parent=item.parent;
      const seen=new Set();
      while(parent && parent!=="root"){
        if(seen.has(parent) || /^(?:trash|sysuser|os-root)$/i.test(parent)) return false;
        seen.add(parent);
        const folder=parents.get(parent);
        if(!folder) break;
        if(folder.hidden || folder.protected || /^(?:SYSUSER|Trash)$|\.app$/i.test(folder.name)) return false;
        parent=folder.parent;
      }
      return true;
    });
  }
  const key=(id,user=profile())=>JSON.stringify([user,id]);
  let desktop, database;
  // Keep large and animated icons in the original archive. Copying them to
  // every shortcut and profile snapshot would quickly fill localStorage.
  const archiveIcons=new Map();
  let iconQueue=Promise.resolve();
  function icon(item) {
    if(!item) return;
    if(!isUpload(item)) return system.folderIcon(item.id);
    const id=key(item.uploadId);
    if(!archiveIcons.has(id) && (item.iconSource==="archive" || (!item.iconSource && item.format==="WebOS"))) {
      archiveIcons.set(id,null);
      iconQueue=iconQueue.then(async()=>{
        const file=await data("files","get",id);
        if(!file) return;
        const image=(await inspect(file)).icon;
        if(!image || key(item.uploadId)!==id || !lookup(item.uploadId)) return;
        archiveIcons.set(id,image);
        desktop.refresh();
      }).catch(()=>{}); // Missing/corrupt package keeps its fallback icon.
    }
    return archiveIcons.get(id) || (item.icon?.startsWith("data:image/")?item.icon:undefined);
  }
  const system=window.AOS_SYSTEM_FILES=systemFiles({
    files,notify,refresh:()=>desktop.refresh(),
    openPage:file=>desktop.launch({name:file.name.slice(0,-4),domain:"local.app",aosUploader:file.id}),
    uploads:{
      get:id=>data("files","get",key(id)),
      put:(id,file,user)=>data("files","put",key(id,user),file)
    }
  });
  function db(){
    if(!database) database=new Promise((resolve,reject)=>{
      const request=indexedDB.open("aos-web-uploads",1);
      request.onupgradeneeded=()=>{ for(const name of ["files","state"]) request.result.createObjectStore(name); };
      request.onsuccess=()=>resolve(request.result);
      request.onerror=()=>reject(request.error);
    });
    return database;
  }
  async function data(store,operation,id,value){
    if(window.AOS_GUEST) {
      const memory=window.AOS_GUEST.packages,key=store+":"+id;
      if(operation==="put") return memory.set(key,value);
      return memory[operation](key);
    }
    const database=await db();
    return new Promise((resolve,reject)=>{
      const tx=database.transaction(store,operation==="get"?"readonly":"readwrite");
      const table=tx.objectStore(store);
      const request=operation==="put"?table.put(value,id):table[operation](id);
      tx.oncomplete=()=>resolve(request.result);
      tx.onabort=()=>reject(tx.error||Error("Browser storage is unavailable."));
    });
  }

  function position(list) {
    const used=Array.from(document.querySelectorAll(".desktop-files > button,.desk-shortcut,#aos-desktop-widgets-layer > div,.aos-home-search,.shelf"),el=>el.getBoundingClientRect());
    for (const f of list) if(f.parent==="root" && f.x!=null && f.y!=null) used.push({left:f.x,top:f.y,right:f.x+82,bottom:f.y+84});
    for(let y=100;y<innerHeight-155;y+=98) for(let x=18;x<innerWidth-84;x+=92){
      if(!used.some(r=>x<r.right && x+82>r.left && y<r.bottom && y+84>r.top)) return {x,y};
    }
    throw Error("Make some space on your desktop and try again.");
  }
  async function upload(file) {
    if(/\.app$/i.test(file.name)) return add(file);
    const owner=profile();
    const scanner=window.AOS_SECURITY_API;
    if(!scanner?.dangerReason) throw Error("Wait for A-OS Security to finish starting.");
    const text=/^text\//i.test(file.type) || /\.(txt|md|csv|json|xml|html?|css|js|py|log|ini)$/i.test(file.name);
    // Ordinary A-OS files use the same virtual drive format as OSInternet downloads.
    const content=await new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onerror=()=>reject(reader.error);
      reader.onload=()=>resolve(reader.result);
      if(text) reader.readAsText(file);
      else reader.readAsDataURL(file);
    });
    if(profile()!==owner || !document.querySelector(".desktop")) throw Error("Sign in again to upload files.");
    const list=files();
    const taken=new Set(list.filter(f=>f.parent==="root").map(f=>f.name.toLowerCase()));
    const original=file.name.replace(/[\\/\x00-\x1f]/g,"-");
    const dot=original.lastIndexOf(".");
    let name=original;
    for(let i=2;taken.has(name.toLowerCase());i++)
      name=dot>0?original.slice(0,dot)+" ("+i+")"+original.slice(dot):original+" ("+i+")";
    const mime=file.type || (text?"text/plain":"application/octet-stream");
    const symbol=mime.startsWith("image/")?"Image.png":mime.startsWith("video/")?"Video.png":
      mime.startsWith("audio/")?"Music.png":text?"Text Editor.png":"Downloads.png";
    const item={name,content,mime,id:crypto.randomUUID(),type:"file",parent:"root",icon:symbol,size:file.size};
    const reason=scanner.dangerReason(item,"file");
    if(reason) throw Error("A-OS Security blocked this file. "+reason);
    Object.assign(item,position(list));
    system.save([...list,item]);
    notify(name+" added to Desktop");
  }
  async function add(file){
    const user=profile();
    const parsed=await inspect(file);
    const uploadId="web-upload-"+crypto.randomUUID();
    const id=key(uploadId,user);
    await data("files","put",id,file);
    let name=file.name;
    try {
      if (profile()!==user || !document.querySelector(".desktop")) throw Error("Sign in again to add this app.");
      const list=files();
      if(!system.active) throw Error("Restore /OS/Apps with Shift + Alt + A before uploading.");
      const used=new Set(list.filter(f=>f.parent==="root").map(f=>f.name.toLowerCase()));
      for(let i=2;used.has(name.toLowerCase());i++) name=file.name.slice(0,-4)+" ("+i+").app";
      const iconSource=!parsed.icon?"default":parsed.icon.length>44000?"archive":"inline";
      if(iconSource==="archive") archiveIcons.set(id,parsed.icon);
      const item={id:uploadId,uploadId,name,type:"file",parent:"root",mime:"application/x-aos-app",
        content:"aos-upload:"+uploadId,iconSource,icon:iconSource==="inline"?parsed.icon:"Unnamed app.png",
        size:file.size,format:parsed.manifest?"WebOS":"A-OS",...position(list)};
      localStorage.setItem("aos-files",JSON.stringify([...list,system.uploadFile(item,list),item]));
      if (!lookup(uploadId)) throw Error("A-OS Files could not save the app.");
    } catch(error) {
      archiveIcons.delete(id);
      await data("files","delete",id);
      throw error;
    }
    desktop.refresh();
    window.dispatchEvent(new CustomEvent("aos-files-change"));
    notify(name+" added to Desktop");
    return name;
  }

  function launchFile(file) {
    if(system.handle(file)) return true;
    if(!isUpload(file) && file?.type==="file" && /\.app$/i.test(file.name) && looseApps(files()).some(f=>f.id===file.id)){
      desktop.launch({name:file.name.slice(0,-4),domain:"local.app",aosUploader:"loose:"+file.id});
      return true;
    }
    if (!isUpload(file)) return false;
    if(!lookup(file.uploadId)) return system.unavailable(file.name);
    const name=file.name.replace(/\.app$/i,"");
    desktop.launch({name,domain:"local.app",aosUploader:file.uploadId});
    return true;
  }
  function render(host){
    host.innerHTML='<div class="upload-panel"><div class="upload-main"><h1>.app Uploader</h1><p>Install A-OS and WebOS apps on your desktop.</p>'+
      '<div class="upload-drop"><img alt="" src="./assets/icons/App%20Uploader.svg"><strong>Drop an .app file here</strong>'+
      '<span>Up to 25 MB per app</span><button type="button" class="pick-app">Choose file</button>'+
      '<input type="file" data-aos-allowed-picker="true" accept=".app" hidden aria-label="Choose .app file"></div>'+
      '<p class="upload-status" role="status">Saved in this browser for your current profile.</p>'+
      '<button type="button" class="open-apps">Open /OS/Apps</button><h2>Uploaded apps</h2><div class="upload-list"></div></div></div>';
    const get=s=>host.querySelector(s);
    const input=get("input"), pick=get(".pick-app"), pad=get(".upload-drop"), status=get(".upload-status");
    function showList(){
      const list=get(".upload-list");
      const all=files();
      const items=all.filter(item=>isUpload(item)&&item.parent==="os-apps-dir"&&lookup(item.uploadId));
      list.replaceChildren();
      if(!items.length) list.textContent="No apps uploaded yet.";
      for(const item of items.reverse()){
        const row=document.createElement("div");
        const name=document.createElement("strong"),type=document.createElement("span");
        name.textContent=all.find(f=>f.id===item.uploadId)?.name||item.name;
        name.title="/OS/Apps/"+item.name;
        type.textContent=item.format;
        const run=document.createElement("button"),save=document.createElement("button");
        run.textContent="Open";
        save.textContent="Download";
        run.onclick=()=>launchFile(item);
        save.onclick=async()=>{
          const file=await data("files","get",key(item.uploadId));
          if(!file){status.textContent="Original file unavailable. Upload it again.";return;}
          const a=document.createElement("a");
          a.download=item.name;
          a.href=URL.createObjectURL(file);
          a.click();
          setTimeout(()=>URL.revokeObjectURL(a.href),30000);
        };
        const logo=document.createElement("img");
        logo.src=icon(item)||"./assets/icons/Unnamed app.png";
        logo.alt="";
        logo.width=logo.height=28;
        row.append(logo,name,type,run,save);
        list.append(row);
      }
    }
    async function upload(file){
      if (!file || pick.disabled) return;
      pick.disabled=true;
      status.textContent="Checking app…";
      status.removeAttribute("data-error");
      try {
        const name=await add(file);
        status.textContent=name+" added to Desktop. Double-click its icon to open it.";
        showList();
      } catch(error) {
        status.dataset.error="true";
        status.textContent=error.message;
      } finally { pick.disabled=false;input.value=""; }
    }
    get(".open-apps").onclick=()=>window.dispatchEvent(new CustomEvent("aos-files-navigate",{detail:{folder:"os-apps-dir"}}));
    pick.onclick=()=>input.click();
    input.onchange=()=>upload(input.files[0]);
    pad.ondragover=e=>{e.preventDefault();e.stopPropagation();pad.classList.add("hover");};
    pad.ondragleave=()=>pad.classList.remove("hover");
    pad.ondrop=e=>{e.preventDefault();e.stopPropagation();pad.classList.remove("hover");upload(e.dataTransfer.files[0]);};
    showList();
  }

  const frames=new WeakMap();
  window.addEventListener("message",event=>{
    if(event.data?.type!=="aos-upload-ready" || !event.ports[0]) return;
    const record=frames.get(event.source);
    if (!record || record.connected || event.origin!=="null") return;
    record.connected=true;
    const port=event.ports[0];
    port.onmessage=({data:msg})=>{
      if (!record.host.isConnected || profile()!==record.user) {port.close();return;}
      if(window.AOS_APP_ACTIONS?.handle(record.frame,msg,target=>{
        const {app,user,id}=record;
        openPackagePage(app.resources,app.entry,target,async(frame,entry)=>{
          const initial=await data("state","get",id)||[];
          if(!frame.isConnected || profile()!==user) return;
          const page={...app,entry,html:new TextDecoder().decode(app.resources.get(entry))};
          frames.set(frame.contentWindow,{host:frame,frame,user,id,app:page});
          frame.srcdoc=makePage(page,initial);
        });
      })) return;
      if(msg?.runner===true && record.host.contains(document.activeElement)) {
        window.AOS_CMD_RUNNER.open();
        return;
      }
      if (msg?.close===true) {
        record.host.closest(".system-window")?.querySelector('button[title="Close"],button[aria-label="Close"]')?.click();
        return;
      }
      if (!Array.isArray(msg?.data) || msg.data.length>8192 || !msg.data.every(pair=>Array.isArray(pair)&&pair.length===2&&pair.every(v=>typeof v==="string"))) return;
      if (JSON.stringify(msg.data).length>4500000) return;
      if(record.calculator) {
        try {system.calculatorIcon(new Map(msg.data).get("calculator-icon"));}
        catch(error) {notify(error.message);}
      }
      data("state","put",record.id,msg.data).catch(()=>notify("Browser storage is full. App changes could not be saved."));
    };
  });
  async function run(host,uploadId){
    const user=profile(), id=key(uploadId,user);
    host.textContent="Checking app…";
    const uploaded=uploadId.startsWith("web-upload-");
    const loose=uploadId.startsWith("loose:");
    const item=loose?looseApps(files()).find(f=>f.id===uploadId.slice(6)):uploaded?lookup(uploadId):system.get(uploadId);
    if(!item) throw Error("The app is missing from /OS/Apps.");
    const file=uploaded?await data("files","get",id):new File([item.content],item.name);
    if(!file) throw Error("This app is unavailable in this profile. Upload the original file again.");
    const app=await inspect(file);
    const manifest=app.resources?.get("manifest.json");
    if(uploaded && manifest && window.AOS_MARKET) {
      const meta=JSON.parse(new TextDecoder().decode(manifest));
      if(meta.window && meta.description && meta.icon && Array.isArray(meta.permissions) &&
        meta.permissions.every(p=>["file-saving","file-control","app-control","pc-control"].includes(p))) {
        return window.AOS_MARKET.upload(host,file,uploadId);
      }
    }
    await resolveImages(app);
    const initial=await data("state","get",id)||[];
    const calculator=uploadId==="os-program-calculator";
    if(calculator) initial.push(["calculator-icon",String(system.calculatorIndex())]);
    if(!host.isConnected || profile()!==user || !(loose?looseApps(files()).some(f=>f.id===item.id):system.get(item.id))) return;
    const frame=document.createElement("iframe");
    frame.setAttribute("sandbox","allow-scripts");
    frame.referrerPolicy="no-referrer";
    frame.title=file.name;
    frame.srcdoc=makePage(app,initial);
    host.replaceChildren(frame);
    frames.set(frame.contentWindow,{host,user,id,calculator,frame,app});
    if(calculator) {
      frame.addEventListener("load",()=>{if(host.isConnected) frame.focus();},{once:true});
    }
  }
  // Copy only referenced images into the opaque frame. Never grant access
  // to the desktop origin or any of the user's other virtual files.
  async function resolveImages(app) {
    const paths=new Set(app.html.match(/\/OS\/Images\/[^"'<>\r\n)]+/gi)||[]);
    if(paths.size>64) throw Error("Too many image references in this app.");
    let remaining=25*1024*1024;
    for(const path of paths) {
      const src=system.fromOS(path.slice(11));
      if(!src) continue;
      // A local preview server may disallow cross-origin image reads from
      // an opaque guest. An unavailable icon must not prevent app startup.
      const response=await fetch(src).catch(error=>{
        if(!window.AOS_GUEST) throw error;
        return null;
      });
      if(!response) {
        app.html=app.html.replaceAll(path,"data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=");
        continue;
      }
      if(!response.ok) continue;
      const blob=await response.blob();
      if(!blob.type.startsWith("image/")) continue;
      remaining-=blob.size;
      if(remaining<0) throw Error("The app's images are too large.");
      const url=await new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.onload=()=>resolve(reader.result);
        reader.onerror=()=>reject(reader.error);
        reader.readAsDataURL(blob);
      });
      app.html=app.html.replaceAll(path,()=>url);
    }
  }
  installRunner({system,files,upload,launchFile,profile,icon,looseApps});
  window.AOS_APP_UPLOADER={
    icon,windowIcon:site=>site?.aosUploader?icon(lookup(site.aosUploader)):system.folderIcon(site?.folderId),
    bind(controls){desktop=controls;},
    open(){desktop.launch({name:".app Uploader",domain:"local.app",aosUploader:"picker"});},
    launchFile,
    mount(host){
      if(!host || host.dataset.ready) return;
      host.dataset.ready="true";
      const id=host.dataset.uploadId;
      if(id==="picker") render(host);
      else run(host,id).catch(error=>{host.textContent=error.message;});
    }
  };
}
