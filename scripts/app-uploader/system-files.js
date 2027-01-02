import {imageFiles,systemImages} from "./system-images.js";
import {folderIcons} from "./app-icons.js";
import {refreshedFiles} from "./system-reset.js";
import {editApp} from "./system-editor.js";
import calculator from "./calculator.html";
const calculatorIcons=["Calculator.png","Calculator Gloss.png","Calculator Gradient.png"];

const version="aos-system-inventory-v1";
const apps="os-apps-dir";
// Internal services and artwork used to get placeholder .app launchers.
// Match their factory IDs, never user filenames or A-Store display names.
const retired=new Set(["company","lucky","money","star","safe","unsafe","bugged","dead",
  "video","music","images","aiservices","aosdevice","system","systemservices","languages",
  "languagecontrol","fileviewsource"]);
const settingsOnly=new Set(["deviceoverpowered","simulator"]);
const factoryFile=f=>!f.uploadId && f.id==="os-program-"+f.systemApp;
const hiddenLauncher=f=>factoryFile(f) && (settingsOnly.has(f.systemApp) || retired.has(f.systemApp));
const extras=[
  ["desktop","Desktop","This PC.png"],
  ["notes","Notes","Notes.png"],["security","Security","Security Shield.png"],
  ["paint","Paint","Draw.png"],["minesweeper","Minesweeper","Bug.png"],
  ["zipviewer","ZIP Viewer","zip.png"],["simulator","A-OS Simulator","OS Logo.png"],
  ["deviceoverpowered","Device-OverPowered","PC.png"],["aapplications","A-Applications Login","Profile.png"],
  ["osegg","OSegg","OS Logo.png"],["appuploader",".app Uploader","App Uploader.svg"],
  ["filedrop","FileDrop","FileDrop.svg"],["pet","A-OS Pet","Unnamed app.png"],
  ["tvscreen","Share A-OS TV Screen","This PC.png"],
  ["syssearch","System Search","Search.svg"],["a-ai","A-AI","AI.png"],
  ["family","Family","Profile.png"],["childgames","Child Games","Bug.png"],
  ["a-store-dev","A-Store Developer","Downloads.png"]
].map(([id,name,file])=>({id,name,file}));
const lower=v=>String(v||"").toLowerCase();
const appFile=f=>f?.type==="file" && lower(f.name).endsWith(".app");
const same=(a,b)=>a.id===b.id || (a.parent===b.parent && lower(a.name)===lower(b.name));
const source=(name,id,icon)=>JSON.stringify({title:name,app:id,icon},null,2);
function launcher({id,name,file}) {
  return {id:"os-program-"+id,systemApp:id,parent:apps,type:"file",name:name+".app",
    mime:"application/x-aos-app",icon:file,content:source(name,id,file)};
}
function descendants(files,id) {
  const found=new Set([id]);
  const children=new Map();
  for(const f of files) {
    if(!children.has(f.parent)) children.set(f.parent,[]);
    children.get(f.parent).push(f.id);
  }
  for(const key of found) for(const child of children.get(key)||[]) found.add(child);
  return found;
}
function without(list,id) {
  const removed=descendants(list,id);
  return list.filter(f=>!removed.has(f.id));
}
function parse(file) {
  if(!file) return null;
  if(/^\s*</.test(file.content)) return {html:true,title:file.name.slice(0,-4)};
  try {
    const m=JSON.parse(file.content);
    if(typeof m.app!=="string" || !m.app || typeof m.title!=="string" || !m.title.trim() ||
      (m.icon && (typeof m.icon!=="string" || /[/:\\]/.test(m.icon)))) return null;
    return {title:m.title,app:m.app,icon:m.icon};
  } catch {return null;}
}
const siteId=site=>site && (site.storeSlug || site.domain || site.url || site.name);
function installed(catalog) {
  const registry=new Map();
  const names=new Set(JSON.parse(localStorage.getItem("aos-apps")||"[]"));
  for(const site of catalog) if(site.name!=="WebA" && names.has(site.name)) registry.set("site-"+siteId(site),site);
  for(const key of ["aos-dev-apps","aos-url-apps"]) {
    const entries=JSON.parse(localStorage.getItem(key)||"[]");
    if(Array.isArray(entries)) for(const site of entries) {
      if(site?.name && siteId(site)) registry.set("site-"+siteId(site),site);
    }
  }
  return registry;
}

export function systemFiles({files,refresh,notify,openPage,uploads}) {
  let catalog=[],openSite,openAI,samples=[],builtins=[];
  function configure(available,web,ai,toast) {catalog=available;openSite=web;openAI=ai;notify=toast;}
  let launch,defaults=[],ready=false,active=false,sites=new Map(),registry=new Map(),live=new Map(),pendingSetup=false;
  const pictures=systemImages();
  let automaticIcons=new Map();
  const program=id=>live.get("os-program-"+id);
  const meta=id=>{
    const file=program(id);
    if(id==="calculator" && file && /^\s*</.test(file.content)) return {title:file.name.slice(0,-4),icon:file.icon};
    if(!file || file.content===registry.get(id)?.content) return;
    return parse(file);
  };
  function index(list) {
    automaticIcons=folderIcons(list);
    const folder=(id,parent,name)=>list.some(f=>f.type==="folder" && f.id===id && f.parent===parent && lower(f.name)===name);
    const root=folder("os-root","root","os");
    active=root && folder(apps,"os-root","apps");
    live=new Map(active?list.filter(f=>f.parent===apps && appFile(f)).map(f=>[f.id,f]):[]);
    const inside=root?descendants(list,"os-root"):new Set();
    pictures.update(list.filter(f=>inside.has(f.id) && (f.parent!=="os-images-dir" || folder("os-images-dir","os-root","images"))));
  }
  function save(list) {
    const json=JSON.stringify(list);
    localStorage.setItem("aos-files",json);
    if(localStorage.getItem("aos-files")!==json) throw Error("A-OS Files is full. Free some space and try again.");
    index(list);
    refresh();
    window.dispatchEvent(new CustomEvent("aos-files-change"));
  }
  function siteLauncher(id,site) {
    const file=launcher({id,name:site.name,file:"Internet.png"});
    if(registry.has(site.name) || [...registry.values()].some(f=>lower(f.name)===lower(file.name))) file.name=site.name+" (Web).app";
    return file;
  }
  function uploadFile(item,list) {
    const names=new Set(list.filter(f=>f.parent===apps).map(f=>lower(f.name)));
    let name=item.name;
    for(let n=2;names.has(lower(name));n++) name=item.name.slice(0,-4)+" ("+n+").app";
    return {...item,name,parent:apps,id:"os-upload-"+item.uploadId,x:undefined,y:undefined};
  }
  function init(existing,base,media,native) {
    const first=!localStorage.getItem(version);
    const deleted=localStorage.getItem("aos-os-deleted")==="true";
    // The old shell supplies its factory template when no file list exists.
    // Ignore template OS entries after legacy removal, never erase saved files.
    const legacyRemoval=deleted && !localStorage.getItem("aos-files");
    const list=existing.filter(f=>{
      if(legacyRemoval && f.id.startsWith("os-")) return false;
      if(!factoryFile(f) || !retired.has(f.systemApp)) return true;
      // Keep edited files, including custom HTML, in Files.
      return f.content!==source(f.name.slice(0,-4),f.systemApp,f.icon);
    });
    registry=new Map([...native,...extras].map(item=>[item.id,launcher(item)]));
    builtins=[...registry.values()];
    const calculatorFile=registry.get("calculator");
    const previous=list.find(f=>f.id===calculatorFile.id);
    // Upgrade only the original launcher. Preserve custom edits and deletions.
    if(previous?.content===calculatorFile.content) previous.content=calculator;
    calculatorFile.content=calculator;
    sites=installed(catalog);
    for(const [id,site] of sites) registry.set(id,siteLauncher(id,site));
    const hello=base.find(f=>f.id==="hello-app-html");
    samples=base.filter(f=>f.id==="hello-app" || f.id==="hello-app-html");
    registry.set("hello",{...launcher({id:"hello",name:"Hello",file:"Unnamed app.png"}),content:hello.content});
    builtins.push(registry.get("hello"));
    defaults=[...base.filter(f=>f.id.startsWith("os-")),...media,...imageFiles(media),...registry.values()];
    const merge=f=>{if(!list.some(g=>same(f,g))) list.push({...f});};
    for(const f of base) if(!f.id.startsWith("os-") && !f.id.startsWith("hello-app")) merge(f);
    if(first && !deleted) {
      for(const f of defaults) merge(f);
      for(const f of existing) if(f.uploadId && f.parent==="root" && !list.some(g=>g.parent===apps && g.uploadId===f.uploadId)) list.push(uploadFile(f,list));
    }
    if(!first && !localStorage.getItem("aos-calculator-art-v1") && list.some(f=>f.id==="os-images-dir")) {
      for(const file of defaults) if(calculatorIcons.slice(1).includes(file.name)) merge(file);
    }
    if(!first && list.some(f=>f.id===apps)) {
      const runner=registry.get("cmdrunner");
      if(runner) merge(runner);
      if(!localStorage.getItem("aos-desktop-app-v1")) merge(registry.get("desktop"));
      for(const file of defaults) if(file.name==="CMD Runner.svg") merge(file);
    }
    // Keep the desktop sample pointing at its single editable source.
    const desktop=list.find(f=>f.id==="hello-app");
    if(desktop) {
      const original=list.find(f=>f.id==="hello-app-html");
      const target=list.find(f=>f.id==="os-program-hello");
      if(original && target && first) target.content=original.content;
    } else if(first) merge(base.find(f=>f.id==="hello-app"));
    pendingSetup=first;
    ready=true;
    index(list);
    return list;
  }
  function syncSites(){
    const next=installed(catalog), list=files();
    let modified=false;
    for(const [id,site] of next) {
      if(sites.has(id)) continue;
      const file=siteLauncher(id,site);
      registry.set(id,file);
      if(active && !list.some(f=>same(f,file))) {list.push(file);modified=true;}
    }
    for(const id of sites.keys()) if(!next.has(id)) {
      const i=list.findIndex(f=>f.id==="os-program-"+id);
      if(i>=0) {list.splice(i,1);modified=true;}
      registry.delete(id);
    }
    sites=next;
    if(modified) save(list);
  }
  function changed(key,value) {
    if(key==="aos-files") {
      if(value==null) {localStorage.removeItem(version);return;}
      let list;
      try {list=JSON.parse(value);} catch {return;}
      if(!Array.isArray(list)) return;
      if(ready || localStorage.getItem(version)) index(list);
      if(ready && !localStorage.getItem("aos-calculator-art-v1")) localStorage.setItem("aos-calculator-art-v1","1");
      if(ready && program("desktop")) localStorage.setItem("aos-desktop-app-v1","1");
      if(pendingSetup) {
        pendingSetup=false;
        localStorage.setItem(version,"1");
        localStorage.removeItem("aos-os-deleted");
      }
    }
    if(ready && (key==="aos-dev-apps"||key==="aos-url-apps"||key==="aos-apps")) queueMicrotask(syncSites);
  }
  if(localStorage.getItem(version)) index(files());
  window.addEventListener("storage",e=>changed(e.key,e.newValue));
  function restore() {
    const list=files();
    const missing=[...defaults.filter(f=>!f.systemApp),...registry.values()].filter(f=>!list.some(item=>same(item,f)));
    if(!missing.length) return notify("All system files are present. Use Edit .app to reset a changed launcher.");
    if(!confirm("Restore "+missing.length+" missing A-OS files? Your existing files and changes will stay in place.")) return;
    try {
      save([...list,...missing]);
      if(missing.some(file=>file.systemApp==="desktop")) window.AOS_DESKTOP?.start();
      notify("Restored "+missing.length+" system files.");
    }
    catch(error){notify(error.message);}
  }
  function resetSystem(update) {
    if(!ready) throw Error("Wait for A-OS to finish starting.");
    const templates=defaults.filter(f=>!f.systemApp);
    const programs=[...registry.values()];
    const next=refreshedFiles(files(),[...templates,...samples],programs,uploadFile);
    const overrides=JSON.parse(localStorage.getItem("aos-app-overrides")||"{}");
    for(const id of registry.keys()) delete overrides[id];
    const disabled=JSON.parse(localStorage.getItem("aos-disabled-apps")||"[]").filter(id=>!registry.has(id));
    // Both settings only shrink. Save the potentially larger file list first.
    save(next);
    localStorage.setItem("aos-app-overrides",JSON.stringify(overrides));
    localStorage.setItem("aos-disabled-apps",JSON.stringify(disabled));
    update(overrides,disabled);
  }
  function programs() {
    return [...live.values()].filter(file=>!hiddenLauncher(file)).map(file=>{
      const original=registry.get(file.systemApp);
      return {file,original:original?.name,title:meta(file.systemApp)?.title};
    });
  }
  const actions={
    desktop:()=>window.AOS_DESKTOP.start(),
    filedrop:()=>window.AOS_FILEDROP.open(),pet:()=>window.AOS_PET.open(),
    syssearch:()=>window.AOS_OPEN_SEARCH(),family:()=>window.AOS_FAMILY_DEVICE.open(),
    childgames:()=>window.AOS_FAMILY_DEVICE.games(),"a-store-dev":()=>window.AOS_STORE_PLATFORM.openDeveloper(),
    "a-ai":()=>openAI(),tvscreen:()=>window.AOS_OPEN_TV_SCREEN()
  };
  function start(id) {
    if(sites.has(id)) openSite(sites.get(id));
    else if(Object.hasOwn(actions,id)) actions[id]();
    else launch(id);
  }
  function unavailable(name) {
    document.querySelector(".launcher header button")?.click();
    notify("Cannot open "+name+". Check /OS/Apps or press Shift + Alt + A to restore system files.");
    return true;
  }
  function intercept(id,site) {
    if(id==="webapp") {
      if(site?.aosUploader==="picker") id="appuploader";
      else if(site?.aosUploader) return false;
      else id="site-"+siteId(site);
    }
    if(!ready || !registry.has(id)) return false;
    const seen=new Set();
    let target=id;
    while(!seen.has(target) && registry.has(target)) {
      seen.add(target);
      const f=program(target), config=parse(f);
      if(!config) return unavailable(registry.get(target).name);
      if(config.html) {
        if(target==="calculator") {
          if(target===id) return false;
          start(target);
        } else openPage(f);
        return true;
      }
      if(config.app===target) {
        if(target===id) return false;
        start(target);
        return true;
      }
      target=config.app;
    }
    notify("Invalid app target or circular link. Edit /OS/Apps/"+registry.get(id).name+".");
    return true;
  }
  function calculatorIcon(index) {
    const current=program("calculator");
    if(!current || !/^[012]$/.test(index)) return;
    const icon=calculatorIcons[Number(index)];
    if(icon!==current.icon) save(files().map(file=>file.id===current.id?{...file,icon}:file));
  }
  function navigate(file) {
    if(file.id!=="os-root") return false;
    window.dispatchEvent(new CustomEvent("aos-files-navigate",{detail:{folder:file.id}}));
    return true;
  }
  function handle(file) {
    if(file?.id==="hello-app" || file?.id==="hello-app-html") return intercept("hello");
    if(file?.uploadId) return false;
    if(file?.systemApp) {
      if(!live.has(file.id) || !registry.has(file.systemApp)) return unavailable(file.name);
      if(!intercept(file.systemApp)) start(file.systemApp);
      return true;
    }
    if(file?.parent===apps && appFile(file)) {
      if(!live.has(file.id)) return unavailable(file.name);
      openPage(live.get(file.id));
      return true;
    }
    return false;
  }
  function editable(file) {return appFile(file) && live.has(file.id);}
  const edit=file=>editApp({file:live.get(file.id),original:registry.get(file.systemApp),parse,
    get:id=>live.get(id),valid:id=>registry.has(id),uploads,notify,
    write:updated=>save(files().map(f=>f.id===updated.id?updated:f))});
  return {init,configure,bind(fn){launch=fn;},changed,without,restore,resetSystem,programs,save,handle,intercept,meta,edit,editable,navigate,
    hiddenLauncher,retiredApp:id=>retired.has(id),builtins:()=>builtins.filter(file=>!hiddenLauncher(file)),
    desktopReady:()=>parse(program("desktop"))?.app==="desktop",
    folderIcon:id=>automaticIcons.get(id),
    calculatorIcon,calculatorIndex:()=>Math.max(0,calculatorIcons.indexOf(program("calculator")?.icon)),
    image:pictures.image,reconcile:pictures.reconcile,fromOS:pictures.fromOS,
    get:id=>live.get(id),get active(){return active;},uploadFile,unavailable};
}
