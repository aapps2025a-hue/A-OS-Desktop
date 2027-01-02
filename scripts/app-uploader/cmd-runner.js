import css from "./cmd-runner.css";
import {installDesktop} from "./desktop-process.js";
import {startGuest} from "./guest.js";

const normalize=text=>String(text||"").toLowerCase().replace(/\.app$/i,"").replace(/[\s._-]+/g,"");
const title=name=>name.replace(/\.app$/i,"");
const icons={
  upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 14v5q0 2 2 2h12q2 0 2-2v-5"/>',
  desktop:'<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M12 17v4m-5 0h10"/>',
  setup:'<path d="M4 7h5m4 0h7M4 17h10m4 0h2"/><circle cx="11" cy="7" r="2.4"/><circle cx="16" cy="17" r="2.4"/>',
  repair:'<path d="M3 10a9 9 0 1 1 1 7m-1-7V4m0 6h6"/>'
};
const svg=path=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';

export function installRunner({system,files,upload,launchFile,icon,profile,looseApps}) {
  const style=document.createElement("style");
  style.textContent=css;
  document.head.append(style);
  let shell,dialog;
  function bind(next) {
    if(dialog?.open && shell?.screen==="desktop" && (next.screen!==shell.screen || next.profile!==shell.profile)) dialog.close();
    shell=next;
    if(window.AOS_RUNNER_PENDING && system.builtins().length) {
      delete window.AOS_RUNNER_PENDING;
      queueMicrotask(()=>open());
    }
  }
  function showDesktop() {
    shell.desktop();
    document.querySelectorAll(".aos-filedrop-window [data-fd-minimize], .aos-screenshot-window [data-screenshot-minimize], .astore-app-instance [data-window-minimize]").forEach(button=>button.click());
  }
  installDesktop(system,open,showDesktop);
  function addPrograms(add,close,message) {
    const overrides=JSON.parse(localStorage.getItem("aos-app-overrides")||"{}");
    const all=files();
    for(const {file:item,original,title:custom} of system.programs()) {
      if(item.systemApp==="cmdrunner" || item.systemApp==="desktop") continue;
      const label=custom||overrides[item.systemApp]?.name||title(item.name);
      const shortcut=item.uploadId && all.find(row=>row.id===item.uploadId);
      const src=icon(item)||overrides[item.systemApp]?.icon||item.icon;
      const aliases=[original,item.name,item.systemApp,shortcut?.name];
      if(item.systemApp==="weba") aliases.push("browser","internet");
      if(item.systemApp==="storage") aliases.push("storages");
      add(label,item.uploadId?"Uploaded app":item.systemApp?.startsWith("site-")?"Installed app":"A-OS app",
        ()=>{close();launchFile(item);},"app",aliases,src);
    }
    for(const file of looseApps(all)){
      add(title(file.name),"A-OS Files",()=>{close();launchFile(file);},"app",[file.name],file.icon||"Unnamed app.png");
    }
    for(const folder of all.filter(item=>item.type==="folder" && /\.app$/i.test(item.name) && item.id!=="hello-app" && !item.hidden && !item.protected)) {
      const entry=all.find(child=>child.parent===folder.id && /\.html\.app$/i.test(child.name));
      if(!entry?.content) continue;
      add(title(folder.name),"App folder",()=>{
        const reason=window.AOS_SECURITY_API.dangerReason(entry,"app");
        if(reason) return message("A-OS Security blocked this app. "+reason);
        close();shell.folder(folder,entry.content);
      },"app",[folder.name],icon(folder)||folder.icon);
    }
  }
  function appEntries() {
    if(shell?.screen!=="desktop") return [];
    const list=[];
    addPrograms((name,detail,action,key,aliases,src)=>{
      const image=src||"System.png";
      const url=/^(?:data:image\/|blob:|https?:|\.?\/)/i.test(image)?image:"./assets/icons/"+image;
      list.push({name,detail,action,aliases:aliases.filter(Boolean),icon:url,type:"App"});
    },()=>{},message=>window.dispatchEvent(new CustomEvent("aos-notification",{detail:{message}})));
    return list;
  }
  function open(command,guestFile) {
    if(dialog?.open) { dialog.querySelector("input[type=text]")?.focus();return; }
    const owner=profile();
    const unlocked=()=>shell?.screen==="desktop" && profile()===owner && !!document.querySelector(".desktop");
    const fresh=()=>localStorage.getItem("aos-configured")!=="true";
    const guest=!unlocked() && !window.AOS_GUEST;
    const box=dialog=document.createElement("dialog");
    box.className="cmd-runner";
    box.setAttribute("aria-labelledby","cmd-heading");
    box.innerHTML='<header><span aria-hidden="true">'+svg('<path d="m4 5 7 7-7 7m9 0h7"/>')+'</span><h2 id="cmd-heading">CMD Runner</h2>'+
      '<button type="button" class="cmd-close" aria-label="Close">'+svg('<path d="m6 6 12 12M18 6 6 18"/>')+'</button></header>'+
      '<form><input type="text" aria-label="App name or command" placeholder="Type an app name or command" autocomplete="off" spellcheck="false">'+
      '<button class="cmd-go" type="submit">Run</button></form>'+
      '<div class="cmd-list" data-no-translate=""></div><p role="status"></p>'+
      '<div class="cmd-confirm" hidden><h3>Restore system images and apps?</h3>'+
      '<p>Refresh sys replaces edited built-in apps and images with the originals and brings back missing ones. Your personal files, uploaded apps and profile stay in place.</p>'+
      '<footer><button type="button">Cancel</button><button type="button" class="cmd-go">Restore originals</button></footer></div>'+
      '<input type="file" data-aos-allowed-picker="true" hidden aria-label="Upload file">';
    const get=selector=>box.querySelector(selector);
    const field=get("input[type=text]"),list=get(".cmd-list"),status=get("[role=status]"),file=get("input[type=file]");
    const confirm=get(".cmd-confirm"),form=get("form");
    let selection=0,matches=[],working=false;
    box.onclose=()=>box.remove();
    get(".cmd-close").onclick=()=>box.close();
    const message=text=>{status.textContent=text;};
    const items=[];
    function add(label,detail,action,key,aliases=[],src) {
      items.push({label,detail,action,key,src,terms:[label,...aliases].map(normalize).filter(Boolean)});
    }
    if(guest) {
      const notice=document.createElement("p");
      notice.className="cmd-guest-note";
      notice.textContent="Signed out · Commands open a temporary guest desktop. Files disappear when you leave.";
      form.after(notice);
      const enter=(name,file)=>{box.close();startGuest(name,file);};
      add("Upload file","Add a file to the guest desktop",()=>file.click(),"upload",["upld file","upload","import file"]);
      add("Desktop","Start a guest desktop",()=>enter("desktop"),"desktop",["show desktop"]);
      add("Setup",fresh()?"Set up A-OS":"Open guest preferences",()=>{
        if(!fresh()) return enter("setup");
        box.close();
        if(document.querySelector(".hello-setup")) window.dispatchEvent(new Event("aos-show-setup"));
        else location.reload();
      },"setup",["settup","setup a-os"]);
      add("Refresh sys","Restore guest apps and images",()=>enter("refresh sys"),"repair",["refresh system","reset images and apps"]);
      for(const app of system.builtins()) {
        if(["desktop","cmdrunner"].includes(app.systemApp)) continue;
        const aliases=[app.systemApp];
        if(app.systemApp==="weba") aliases.push("browser","internet");
        add(title(app.name),"Open as Guest",()=>enter(app.systemApp),"app",aliases,app.icon);
      }
    }
    if(window.AOS_GUEST) add("Leave guest","Discard guest files and go back",window.AOS_GUEST.leave,"desktop",["exit","log out"]);
    if(unlocked()){
      add("Upload file","Add a file or .app to your desktop",()=>file.click(),"upload",["upld file","upload","import file"]);
      add("Desktop","Minimize windows and show the desktop",()=>{
        if(window.AOS_DESKTOP.start()) box.close();
        else message("Desktop.app is missing or changed. Run refresh sys to restore it.");
      },"desktop",["show desktop"]);
      add("Setup","Language, icons, search and internet",()=>{box.close();shell.setup();},"setup",["settup","setup a-os"]);
      add("Refresh sys","Restore system images and apps",()=>confirming(true),"repair",["refresh system","reset images and apps","reset apps and images"]);
      addPrograms(add,()=>box.close(),message);
    }
    function confirming(show) {
      form.hidden=list.hidden=show;
      confirm.hidden=!show;
      message("");
      (show?get("footer button"):field).focus();
    }
    get("footer button").onclick=()=>confirming(false);
    get("footer .cmd-go").onclick=()=>{
      if(!unlocked()) return box.close();
      try {
        system.resetSystem(shell.reset);
        if(!window.AOS_DESKTOP.current()) window.AOS_DESKTOP.start();
        box.close();
        window.dispatchEvent(new CustomEvent("aos-notification",{detail:{message:"System images and apps restored. Reopen apps to see changes."}}));
      } catch(error) { message(error.message); }
    };
    file.onchange=()=>receive(file.files[0]);
    async function receive(selected) {
      if(selected && guest) {box.close();return startGuest("upload",selected);}
      if(!selected||!unlocked()) return;
      working=true;
      message("Adding file…");
      try {
        await upload(selected);
        box.close();
      } catch(error) {message(error.message);}
      finally {file.value="";working=false;}
    };
    function mark() {
      [...list.children].forEach((node,i)=>node.classList.toggle("cmd-selected",i===selection));
      list.children[selection]?.scrollIntoView({block:"nearest"});
    }
    function run(index) {
      if(working || !confirm.hidden) return;
      if(!matches[index]) return message("No matching app or command. Try Refresh sys for a missing app.");
      if(!guest && !unlocked() && !window.AOS_GUEST) return box.close();
      matches[index].action();
    }
    function render() {
      const query=normalize(field.value.trim().replace(/^open\s+/i,""));
      const score=item=>item.terms.some(t=>t===query)?0:item.terms.some(t=>t.startsWith(query))?1:2;
      matches=query?items.filter(item=>item.terms.some(t=>t.includes(query))).sort((a,b)=>score(a)-score(b)):items.filter(item=>item.key!=="app");
      selection=0;
      list.replaceChildren();
      message(!matches.length?"No matching app or command.":"");
      for(const [index,item] of matches.entries()) {
        const row=document.createElement("button");
        row.type="button";
        row.innerHTML='<span class="cmd-symbol"></span><span><b></b><small></small></span>'+svg('<path d="M5 12h14m-6-6 6 6-6 6"/>');
        row.querySelector("b").textContent=item.label;
        row.querySelector("small").textContent=item.detail;
        const badge=row.firstChild;
        if(item.key!=="app") badge.innerHTML=svg(icons[item.key]);
        else {
          const img=document.createElement("img");img.alt="";
          const src=item.src||"Unnamed app.png";
          img.src=/^data:image\/|^\.\/assets\//.test(src)?src:"./assets/icons/"+encodeURIComponent(src);
          badge.append(img);
        }
        row.onclick=()=>run(index);
        list.append(row);
      }
      mark();
    }
    form.onsubmit=e=>{e.preventDefault();run(selection);};
    field.oninput=render;
    field.onkeydown=e=>{
      if(!["ArrowDown","ArrowUp"].includes(e.key)||!matches.length) return;
      e.preventDefault();
      selection=(selection+(e.key==="ArrowUp"?-1:1)+matches.length)%matches.length;
      mark();
    };
    box.addEventListener("cancel",e=>{
      if(!confirm.hidden) {e.preventDefault();confirming(false);}
    });
    document.body.append(box);
    render();box.showModal();field.focus();
    if(guestFile) receive(guestFile);
    else if(command) {
      field.value=command;
      render();
      if(matches[0]?.terms.includes(normalize(command))) run(0);
    }
  }

  window.addEventListener("keydown",e=>{
    if(e.ctrlKey && e.shiftKey && e.altKey && !e.metaKey && (e.code==="KeyR"||e.key?.toLowerCase()==="r")) {
      e.preventDefault();e.stopImmediatePropagation();
      if(!e.repeat) {
        if(!system.builtins().length && document.readyState!=="complete") window.AOS_RUNNER_PENDING=true;
        else open();
      }
    }
  },true);
  function taskManager(){
    if(shell?.screen!=="desktop" || dialog?.open) return false;
    const task=system.get("os-program-taskmanager");
    if(!task) return false;
    launchFile(task);
    return true;
  }
  // Resolve ordinary launchers on the active desktop. Never interpret app
  // input as a Runner command, path, URL or system-management action.
  const launchable=new Set(["files","calculator","notes","settings","store","paint","weba",
    "terminalapp","taskmanager","mediaview","zipviewer","minesweeper","music","video",
    "images","filedrop","pet","clock","a-ai","syssearch","appuploader","codeviewer"]);
  function lookupApp(name) {
    if(shell?.screen!=="desktop" || !document.querySelector("main.desktop") || dialog?.open) return;
    const query=normalize(name);
    if(!query)return;
    const matches=system.programs().filter(({file,original,title:custom})=>{
      const id=file.systemApp;
      if(!launchable.has(id) && !id?.startsWith("site-") && !file.uploadId) return false;
      return [file.name,id,original,custom].some(term=>normalize(term)===query);
    });
    if(matches.length!==1) return;
    const {file}=matches[0];
    return {name:title(file.name),open:()=>launchFile(file)};
  }
  window.AOS_CMD_RUNNER={open,bind,taskManager,lookupApp,appEntries};
  window.dispatchEvent(new Event("aos-runner-installed"));
  window.addEventListener("load",()=>{
    if(window.AOS_RUNNER_PENDING) {
      delete window.AOS_RUNNER_PENDING;
      open();
    }
  },{once:true});
}
