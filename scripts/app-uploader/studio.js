import {basicSetup} from "codemirror";
import {EditorView,keymap} from "@codemirror/view";
import {EditorState} from "@codemirror/state";
import {indentWithTab} from "@codemirror/commands";
import {html} from "@codemirror/lang-html";
import {css} from "@codemirror/lang-css";
import {javascript} from "@codemirror/lang-javascript";
import {json} from "@codemirror/lang-json";
import {oneDark} from "@codemirror/theme-one-dark";
import {zipSync} from "fflate";
import {createElement,Files,FilePlus2,FileCode2,FileJson2,Image,Braces,Hash,Play,Download,X,ChevronDown,Check,FolderOpen,
  ShieldCheck,ExternalLink,RefreshCw,Trash2,FilePenLine,PanelRight,PanelLeft,Upload,Box,Plus,CodeXml,ArrowUpRight,Monitor,Settings2} from "lucide";
import {validate,unpack,permissions,textFile,validPath,maxSize,parseManifest} from "./store-policy.mjs";
import {starter} from "./starter.js";
import {makePage} from "./packages.js";
import {createActions} from "./app-actions.js";
import "./studio.css";

const $=s=>document.querySelector(s);
const icons={Files,FilePlus2,FileCode2,FileJson2,Image,Braces,Hash,Play,Download,X,ChevronDown,Check,FolderOpen,
  ShieldCheck,ExternalLink,RefreshCw,Trash2,FilePenLine,PanelRight,PanelLeft,Upload,Box,Plus,CodeXml,ArrowUpRight,Monitor,Settings2};
const glyph=name=>createElement(icons[name],{width:17,height:17,"stroke-width":1.8,"aria-hidden":"true"});
for(const span of document.querySelectorAll("[data-icon]")) span.replaceWith(glyph(span.dataset.icon));
const decode=bytes=>new TextDecoder("utf-8",{fatal:true}).decode(bytes);
const encode=text=>new TextEncoder().encode(text);
let files=starter(),current="",editor,saveTimeout,previewTimeout,iconURL,database;
const states=new Map();
const embedded=self!==top;
const isolated=self.origin==="null";
const profile=isolated?"Guest":localStorage.getItem("aos-profile")||"Person";
const apps="https://github.com/aapps2025a-hue/A-Store-Apps";
const draftKey="draft:"+profile;
function notice(text,error=false){
  const box=$("#notice");box.textContent=text;box.classList.toggle("error",error);
}
function saveDraft(){
  clearTimeout(saveTimeout);
  if(!database) return $("#saved").textContent="Draft in memory";
  const tx=database.transaction("drafts","readwrite");
  tx.objectStore("drafts").put(files,draftKey);
  tx.oncomplete=()=>$("#saved").textContent="Saved locally";
  tx.onabort=()=>$("#saved").textContent="Download to save";
}
function draft() {
  clearTimeout(saveTimeout);
  $("#saved").textContent="Saving…";
  saveTimeout=setTimeout(saveDraft,180);
}
window.addEventListener("pagehide",()=>{if($("#saved").textContent==="Saving…")saveDraft();});
if(isolated) $("#saved").textContent="Draft in memory";
else restoreDraft();
function restoreDraft(){
  const db=indexedDB.open("astore-studio",1);
  db.onupgradeneeded=()=>db.result.createObjectStore("drafts");
  db.onsuccess=()=>{
    database=db.result;
    const request=database.transaction("drafts").objectStore("drafts").get(draftKey);
    request.onsuccess=()=>{
      if(!saveTimeout && request.result instanceof Map && request.result.size) {
        load(request.result,false);
        $("#saved").textContent="Saved locally";
      }
    };
  };
}
function manifest(){return parseManifest(decode(files.get("manifest.json")));}
function setManifest(fn) {
  try {
    const m=manifest();fn(m);
    files.set("manifest.json",encode(JSON.stringify(m,null,2)+"\n"));
    states.delete("manifest.json");
    if(current==="manifest.json") select(current,true);
    changed();
  }catch(e){notice(e.message,true);sync();}
}
function sync(){
  let m;
  try{m=manifest();}catch{}
  $("#project").textContent=m?.name||"Project";
  $("#project").title=m?.id||"Check manifest.json";
  $("#size").textContent=m?m.window.width+" × "+m.window.height:"";
  $("#transparent").checked=m?.window.transparent===true;
  for(const input of document.querySelectorAll("#access input")) input.checked=!!m?.permissions.includes(input.value);
}
function changed(){
  draft();sync();clearTimeout(previewTimeout);
  previewTimeout=setTimeout(preview,600);
}
function fileIcon(name) {
  const ext=name.split(".").pop().toLowerCase();
  const svg=glyph(({html:"CodeXml",htm:"CodeXml",js:"Braces",mjs:"Braces",css:"Hash",json:"FileJson2",txt:"FileCode2"})[ext]||"Image");
  svg.classList.add("ext-"+ext);
  return svg;
}
function tree(){
  $("#files").replaceChildren();$("#tabs").replaceChildren();
  for(const name of files.keys()){
    for(const dest of ["#files","#tabs"]){
      const btn=document.createElement("button");
      const label=document.createElement("span");label.textContent=btn.title=name;
      btn.append(fileIcon(name),label);
      btn.setAttribute("aria-pressed",String(name===current));
      btn.onclick=()=>{select(name);if(innerWidth<=900)document.body.classList.remove("explore");};
      $(dest).append(btn);
    }
  }
}
function select(name,force=false) {
  if(name===current&&!force)return;
  if(editor){
    if(!force && files.has(current)) states.set(current,editor.state);
    editor.destroy();editor=null;
  }
  if(iconURL)URL.revokeObjectURL(iconURL);
  current=name;
  tree();$("#path").textContent=name;$("#editor").replaceChildren();
  $("#rename").disabled=$("#delete").disabled=name==="manifest.json";
  const tab=$("#tabs [aria-pressed=true]");
  $("#tabs").scrollLeft=Math.max(0,tab.offsetLeft-100);
  if(!textFile.test(name)){
    const img=document.createElement("img");img.alt=name;
    img.src=iconURL=URL.createObjectURL(new Blob([files.get(name)]));
    $("#editor").append(img);$("#position").textContent=files.get(name).length+" bytes";return;
  }
  const syntax=({html,htm:html,css,js:javascript,mjs:javascript,json})[name.split(".").pop().toLowerCase()];
  const state=states.get(name)||EditorState.create({doc:decode(files.get(name)),extensions:[
    basicSetup,oneDark,EditorView.lineWrapping,keymap.of([indentWithTab]),syntax?syntax():[],
    EditorView.updateListener.of(update=>{
      if(update.docChanged){files.set(name,encode(update.state.doc.toString()));changed();}
      const pos=update.state.selection.main.head,line=update.state.doc.lineAt(pos);
      $("#position").textContent="Ln "+line.number+", Col "+(pos-line.from+1);
    })
  ]});
  $("#position").textContent="Ln 1, Col 1";
  editor=new EditorView({state,parent:$("#editor")});
}
function load(project,save=true) {
  files=project;states.clear();select(files.has("index.html")?"index.html":files.keys().next().value,true);
  sync();preview();if(save)draft();
}
// Preview app messages stay in Studio. Only the real desktop supplies extra
// app privileges, and the preview never navigates away from unsaved code.
const previews=new WeakMap();
function showPage(title) {
  const dialog=document.createElement("dialog"),button=document.createElement("button");
  dialog.className="link-preview";
  button.textContent="Close";
  button.onclick=()=>dialog.close();
  dialog.onclose=()=>dialog.remove();
  const heading=document.createElement("strong");
  heading.textContent=title;
  const frame=document.createElement("iframe");
  frame.title=title;
  frame.referrerPolicy="no-referrer";
  frame.setAttribute("sandbox","allow-scripts");
  dialog.append(button,heading,frame);document.body.append(dialog);dialog.showModal();
  return frame;
}
let hostPlay,hostMedia;
if(embedded && !isolated) {
  try { hostPlay=parent.AOS_APP_ACTIONS?.play;hostMedia=parent.AOS_APP_ACTIONS?.chooseMedia; } catch {}
}
const actions=createActions({notice,play:hostPlay,chooseMedia:hostMedia,link:url=>{showPage(url.host).src=url.href;}});
function renderPage(frame,m,entry) {
  previews.set(frame.contentWindow,{frame,m,entry});
  frame.srcdoc=makePage({store:true,manifest:{...m,permissions:m.permissions.filter(p=>p==="file-control")},entry,resources:files,html:decode(files.get(entry))},[]);
}
window.addEventListener("message",event=>{
  if(event.data?.type!=="astore-ready" || !event.ports[0] || event.origin!=="null") return;
  const record=previews.get(event.source);
  if(!record || record.bound) return;
  record.bound=true;
  const {frame,m,entry}=record;
  event.ports[0].onmessage=({data})=>actions.handle(frame,data,target=>{
    try {
      const path=decodeURIComponent(new URL(target,"https://bundle.invalid/"+entry).pathname.slice(1));
      if(files.has(path) && /\.html?$/i.test(path)) renderPage(showPage(path),m,path);
    } catch {}
  });
});
function preview(){
  clearTimeout(previewTimeout);
  try{
    const m=validate(files);
    const frame=document.createElement("iframe");
    frame.title="App preview";frame.setAttribute("sandbox","allow-scripts");frame.referrerPolicy="no-referrer";
    $("#preview").replaceChildren(frame);
    renderPage(frame,m,m.entry);
    $("#preview").classList.toggle("transparent",m.window.transparent===true);
    resize(); notice("Package checks passed");return m;
  }catch(e){notice(e.message,true);$("#preview").textContent="Fix the issue below to refresh the preview.";}
}
function resize(){
  const frame=$("#preview iframe");if(!frame)return;
  try{
    const {width,height}=manifest().window,area=$("#stage");
    const scale=Math.min(1,(area.clientWidth-36)/width,(area.clientHeight-36)/height);
    if(scale<=0)return;
    Object.assign($("#preview").style,{width:width*scale+"px",height:height*scale+"px"});
    Object.assign(frame.style,{width:width+"px",height:height+"px",transform:"scale("+scale+")"});
  }catch{}
}
new ResizeObserver(resize).observe($("#stage"));
function togglePanel(cls){document.body.classList.toggle(cls);}
$("#sidebar").onclick=()=>togglePanel("explore");
$("#view").onclick=()=>togglePanel("view");
$("#reload").onclick=preview;
$("#run").onclick=()=>{document.body.classList.toggle("view",innerWidth<=900);preview();};
$("#hide-preview").onclick=()=>togglePanel("view");
$("#close").onclick=()=>{
  if($("#saved").textContent==="Saving…")saveDraft();
  if(embedded)parent.postMessage({type:"astore-studio-close"},isolated?"*":location.origin);
  else location.href="store.html";
};
$("#new").onclick=()=>{if(confirm("Start again with A-Paint? Download your current project first to keep a copy."))load(starter());};
$("#add").onclick=()=>fileDialog(false);
$("#rename").onclick=()=>fileDialog(true);
function fileDialog(rename){
  const dialog=$("#filename");
  $("#operation").textContent=rename?"Rename file":"New file";
  const input=$("#name");input.value=rename?current:"";input.setCustomValidity("");
  input.oninput=()=>input.setCustomValidity("");
  $("#fileform").onsubmit=event=>{
    event.preventDefault();
    const name=input.value.trim();
    if(!validPath(name)||(!rename&&!textFile.test(name))||[...files.keys()].some(k=>k.toLowerCase()===name.toLowerCase())||
        (rename&&textFile.test(name)!==textFile.test(current))){
      input.setCustomValidity("Choose a unique filename. Use Import for images.");input.reportValidity();return;
    }
    files.set(name,rename?files.get(current):encode(""));
    if(rename){files.delete(current);states.delete(current);setManifest(m=>{for(const k of ["entry","icon"])if(m[k]===current)m[k]=name;});}
    select(name);changed();dialog.close();editor?.focus();
  };
  dialog.showModal(); input.select();
}
$("#delete").onclick=()=>{
  if(current==="manifest.json"||!confirm("Remove "+current+"?"))return;
  files.delete(current);states.delete(current);select(files.keys().next().value);changed();
};
$("#import").onclick=()=>$("#picker").click();
$("#folder").onclick=()=>$("#directory").click();
async function importFiles(list,folder=false) {
  try{
    if(!list.length)return;
    if(list.length>128||list.reduce((n,f)=>n+f.size,0)>maxSize)throw Error("Choose up to 128 files totalling at most 5 MB.");
    if(list.length===1&&/\.app$/i.test(list[0].name)){
      const project=await unpack(new Uint8Array(await list[0].arrayBuffer()));
      if(confirm("Open "+project.manifest.name+" in place of the current project?"))load(project.files);
      return;
    }
    const next=folder?new Map():new Map(files);
    let first;
    for(const f of list){
      const name=folder?f.webkitRelativePath.split("/").slice(1).join("/"):f.name;
      if(!validPath(name))throw Error("Unsupported file "+name);
      if(!folder&&next.has(name)&&!confirm("Replace "+name+"?"))return;
      const data=new Uint8Array(await f.arrayBuffer());
      if(textFile.test(name))decode(data);
      first ||= name; next.set(name,data);
    }
    if(folder && !next.has("manifest.json"))next.set("manifest.json",files.get("manifest.json"));
    if(folder && !confirm("Replace this project with the selected folder?"))return;
    load(next);if(!folder)select(first);
  }catch(e){notice(e.message,true);}
}
for(const el of [$("#picker"),$("#directory")])el.onchange=()=>{importFiles([...el.files],el.id==="directory");el.value="";};
document.ondragover=e=>{if(e.dataTransfer.types.includes("Files"))e.preventDefault();};
document.ondrop=e=>{if(e.dataTransfer.files.length){e.preventDefault();importFiles([...e.dataTransfer.files]);}};
for(const [id,title] of Object.entries(permissions)){
  const label=document.createElement("label"),input=document.createElement("input");
  input.type="checkbox";input.value=id;
  label.title=({"file-saving":"Export files","file-control":"Manage this app’s private files","app-control":"Ask to open or close other store apps","pc-control":"Request fullscreen"})[id];
  input.onchange=()=>setManifest(m=>{m.permissions=[...document.querySelectorAll("#access input:checked")].map(i=>i.value);});
  label.append(input,title);$("#access").append(label);
}
$("#transparent").onchange=e=>setManifest(m=>{m.window.transparent=e.target.checked;});
$("#export").onclick=()=>{
  try{
    const m=validate(files),bytes=zipSync(Object.fromEntries(files),{level:6});
    if(bytes.length>maxSize)throw Error("Package exceeds 5 MB.");
    const link=document.createElement("a");
    link.download=m.id+".app";link.href=URL.createObjectURL(new Blob([bytes],{type:"application/octet-stream"}));link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    $("#downloaded").textContent=link.download;
    $("#starter-id").hidden=m.id!=="app";
    $("#upload").href=apps+"/upload/main/apps";
    $("#done").showModal();
  }catch(e){notice(e.message,true);}
};
for(const button of document.querySelectorAll("[data-close]"))button.onclick=()=>button.closest("dialog").close();
document.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey) && ["s","Enter"].includes(e.key)){e.preventDefault();if(e.key==="s")draft();else $("#run").click();}
},true);
load(files,false);
