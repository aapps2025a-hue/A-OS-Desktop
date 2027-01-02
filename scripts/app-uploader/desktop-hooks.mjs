// Apply the narrow integration points to the checked-in compiled desktop.
// Require exact matches so a different upstream build cannot be patched silently.
import {readFileSync,writeFileSync} from "node:fs";
const entry = new URL("../../public/assets/index-D5wdOlTt-managed9.js",import.meta.url);
let code = readFileSync(entry,"utf8");
function hook(original,updated) {
  if (code.includes(updated)) return;
  if (code.split(original).length !== 2) throw Error("Desktop signature missing or ambiguous: "+original);
  code = code.replace(original,()=>updated);
}
hook("window.AOS_IMPORT_PACKAGE=ud;",'window.AOS_IMPORT_PACKAGE=ud;window.AOS_APP_UPLOADER?.bind({refresh:()=>Qn(JSON.parse(localStorage.getItem("aos-files")||"[]")),launch:site=>Xe("webapp",site)});');
hook('if(!w||isRetiredDesktopApp(w))','if(w==="appuploader")return window.AOS_APP_UPLOADER?.open();if(!w||isRetiredDesktopApp(w))');
hook('["Notes","Notes.png","notes"],["Security","Security Shield.png","security"]',
  '["Notes","Notes.png","notes"],...window.AOS_APP_UPLOADER?[[".app Uploader","App Uploader.svg","appuploader"]]:[],["Security","Security Shield.png","security"]');
hook('onDoubleClick:()=>{if(w.type==="folder"&&w.name.toLowerCase().endsWith(".app"))',
  'onDoubleClick:()=>{if(window.AOS_APP_UPLOADER?.launchFile(w))return;if(w.type==="folder"&&w.name.toLowerCase().endsWith(".app"))');
hook('openItem:()=>{let w=Pt.file;w.type===','openItem:()=>{let w=Pt.file;if(window.AOS_APP_UPLOADER?.launchFile(w)){ms(null);return}w.type===');
hook('ke=L=>{if(L.type==="folder"){ie(L.id,L.name)','ke=L=>{if(window.AOS_APP_UPLOADER?.launchFile(L))return;if(L.type==="folder"){ie(L.id,L.name)');
hook('function j2({site:n,onDownload:c,onOpenWebWindow:d}){return n?',
  'function j2({site:n,onDownload:c,onOpenWebWindow:d}){if(n?.aosUploader&&window.AOS_APP_UPLOADER)return(0,i.jsx)("div",{className:"aos-uploader-host","data-upload-id":n.aosUploader,ref:window.AOS_APP_UPLOADER.mount},n.aosUploader);return n?');
hook('initialOffset:U,resizable:Zi','initialOffset:w.webApp?.aosUploader?2:U,resizable:Zi');
hook('appOverride:{...ps[w.app],icon:Bt.iconPack===','appOverride:{...ps[w.app],icon:w.webApp?.aosUploader==="picker"?"App Uploader.svg":w.webApp?.aosUploader?"Unnamed app.png":Bt.iconPack===');
hook('icon:F[Uc($e.name)]||rf($e.name)||$e.icon','icon:$e.uploadId&&window.AOS_APP_UPLOADER?$e.icon:F[Uc($e.name)]||rf($e.name)||$e.icon');
// A-OS Web resolves these operations through its virtual /OS directory.
// With no web file service, the ISO keeps its native behavior.
hook('function Kw(){if(typeof window>"u")return;', 'function Kw(){if(typeof window>"u"||window.AOS_SYSTEM_FILES)return;');
hook('let U=localStorage.getItem("aos-os-deleted")', 'let U=!window.AOS_SYSTEM_FILES&&localStorage.getItem("aos-os-deleted")');
hook('X=[...Y,...he].map($e=>','X=(window.AOS_SYSTEM_FILES?window.AOS_SYSTEM_FILES.init(Y,sr,Pw(),tn):[...Y,...he]).map($e=>');
hook('window.AOS_IMPORT_PACKAGE=ud;', 'window.AOS_SYSTEM_FILES?.bind(Xe);window.AOS_IMPORT_PACKAGE=ud;');
hook('let F=++Ja.current;G(Y=>[...Y,{id:crypto.randomUUID(),app:w,', 'if(window.AOS_SYSTEM_FILES?.intercept(w,U))return;let F=++Ja.current;G(Y=>[...Y,{id:crypto.randomUUID(),app:w,');
hook('Q=(b==null?void 0:b.icon)||{embed:', 'Q=window.AOS_SYSTEM_FILES?.meta(n)?.icon||(b==null?void 0:b.icon)||{embed:');
hook('children:(b==null?void 0:b.name)||G[n]', 'children:window.AOS_SYSTEM_FILES?.meta(n)?.title||(b==null?void 0:b.name)||G[n]');
hook('onClick:()=>ke(W.file),children:"Open"}),W.file.type==="file"',
  'onClick:()=>ke(W.file),children:"Open"}),window.AOS_SYSTEM_FILES?.editable(W.file)&&l.jsx("button",{type:"button",className:"w-full rounded-md px-3 py-2 text-left hover:bg-slate-700",onClick:()=>{O(null);window.AOS_SYSTEM_FILES.edit(W.file)},children:"Edit .app"}),W.file.type==="file"');
hook('remove:()=>{if(Pt.file.name==="a-os"', 'remove:()=>{if(window.AOS_SYSTEM_FILES){Yt(window.AOS_SYSTEM_FILES.without(pt,Pt.file.id)),ms(null);return}if(Pt.file.name==="a-os"');
hook('U==="rm -rf /os"){localStorage.setItem("aos-os-deleted"', 'U==="rm -rf /os"){if(window.AOS_SYSTEM_FILES){Yt(window.AOS_SYSTEM_FILES.without(pt,U==="rm -rf /os"?"os-root":"os-aos-file"));F("Removed from A-OS Files.");return}localStorage.setItem("aos-os-deleted"');
hook('let Y=localStorage.getItem("aos-os-deleted")==="true"?"recovery":w', 'let Y=!window.AOS_SYSTEM_FILES&&localStorage.getItem("aos-os-deleted")==="true"?"recovery":w');
hook('U==="/restart-aos"?localStorage.getItem("aos-os-deleted")', 'U==="/restart-aos"?!window.AOS_SYSTEM_FILES&&localStorage.getItem("aos-os-deleted")');
hook('F=localStorage.getItem("aos-os-deleted")==="true"||!pt.some(Y=>Y.name==="a-os"||Y.id==="os-aos-file")',
  'F=!window.AOS_SYSTEM_FILES&&(localStorage.getItem("aos-os-deleted")==="true"||!pt.some(Y=>Y.name==="a-os"||Y.id==="os-aos-file"))');
hook('JSON.stringify(/^(data:|https?:)/i.test(_)?_:wf+_)','JSON.stringify(window.AOS_SYSTEM_FILES?window.AOS_SYSTEM_FILES.image(/^(data:|https?:)/i.test(_)?_:wf+_):/^(data:|https?:)/i.test(_)?_:wf+_)');
hook('else if(w.type==="folder")Xe("files");else{ml(w.id);','else if(w.type==="folder")window.AOS_SYSTEM_FILES?.navigate(w)||Xe("files");else{ml(w.id);');
hook('w.type==="folder"?Xe("files"):(ml(w.id),Xe("vscode")),ms(null)','w.type==="folder"?window.AOS_SYSTEM_FILES?.navigate(w)||Xe("files"):(ml(w.id),Xe("vscode")),ms(null)');
hook('if(w==="A-AI")gr(!0);else if(w==="Quick settings")','if(w==="A-AI")window.AOS_SYSTEM_FILES?.intercept("a-ai")||gr(!0);else if(w==="Quick settings")');
hook('url("${N}")`,backgroundSize:"cover",backgroundPosition:"center"','url("${window.AOS_SYSTEM_FILES?.image(N)??N}")`,backgroundSize:"cover",backgroundPosition:"center"');
hook('window.AOS_SYSTEM_FILES?.bind(Xe);','window.AOS_SYSTEM_FILES?.configure(rr,yr,()=>gr(!0),Ie);window.AOS_SYSTEM_FILES?.bind(Xe);');
hook('h.filter(g=>!p.includes(g[2])).map(g=>{var b,E,C,j,M;', 'h.filter(g=>!p.includes(g[2])).map(g=>{var b,E,C,j,M;let info=window.AOS_SYSTEM_FILES?.meta(g[2]);if(info)g=[info.title,info.icon||g[1],g[2]];');
hook('src:b!=null&&b.devCode?Te+"Code.png":b?pr(b.domain):Te+"Unnamed app.png"', 'src:b!=null&&b.devCode?Te+"Code.png":window.AOS_SYSTEM_FILES?Te+"Internet.png":b?pr(b.domain):Te+"Unnamed app.png"');
hook('n.app==="calculator"?(0,i.jsx)(o2,{})','n.app==="calculator"?window.AOS_SYSTEM_FILES?(0,i.jsx)("div",{className:"aos-uploader-host aos-calculator-host","data-upload-id":"os-program-calculator",ref:window.AOS_APP_UPLOADER.mount}):(0,i.jsx)(o2,{})');
hook('let[E,C]=(0,x.useState)(!1),[j,M]=(0,x.useState)({x:(y||0)%5*34-68','const smallCalculator=n==="calculator"&&!!window.AOS_SYSTEM_FILES;if(smallCalculator){y=2;h=false}let[E,C]=(0,x.useState)(!1),[j,M]=(0,x.useState)({x:(y||0)%5*34-68');
hook('width:Math.max(480,Math.min(window.innerWidth-24,D.current.width','width:Math.max(smallCalculator?274:480,Math.min(window.innerWidth-24,D.current.width');
hook('((he=ps[U.id])==null?void 0:he.icon)||U.file', 'window.AOS_SYSTEM_FILES?.meta(U.id)?.icon||((he=ps[U.id])==null?void 0:he.icon)||U.file');
// The web FileDrop shortcut already occupies the first desktop grid cell.
hook('left:w.x??18+U%5*92,top:w.y??100+Math.floor(U/5)*98','left:w.x??18+(U+(window.AOS_SYSTEM_FILES?1:0))%5*92,top:w.y??100+Math.floor((U+(window.AOS_SYSTEM_FILES?1:0))/5)*98');
// Use the original login client, but defer saving its session until setup finishes.
hook('async function Cg(n,c,d){','async function Cg(n,c,d,persist=true){');
hook('return Fi(p),p}async function kS','return persist&&Fi(p),p}async function kS');
hook('return n==="boot"?(0,i.jsxs)("main",{className:"boot",',
  'return n==="boot"&&window.AOSSetup&&localStorage.getItem("aos-configured")!=="true"?(0,i.jsx)(window.AOSSetup,{React:x,languages:Vc,language:As,setLanguage:Wi,authenticate:Cg,sessionKey:$x,engines:MS,favicon:pr}):n==="boot"?(0,i.jsxs)("main",{className:"boot",');
// An intentionally empty per-profile password differs from a missing credential.
hook('li&&Wt?"login":li?"setup":"boot"', 'li&&Wt?"login":li&&localStorage.getItem(ma(He))===""?"desktop":li?"setup":"boot"');
for(const variable of ["c","p"]) {
  const url='`https://www.google.com/search?q=${encodeURIComponent('+variable+')}`';
  hook(url,'(window.AOSSearchURL?.('+variable+')??'+url+')');
}
// Resolve a package's icon before generic file-type and icon-pack defaults.
const desktopIcon='Bt.iconPack==="A-Emoji 3D"&&w.type==="folder"?or(w.name.endsWith(".app")?"webapp":"files"):(F=w.icon)!=null&&F.startsWith("data:")?w.icon:Te+(w.icon||"Unnamed app.png")';
hook(desktopIcon,'window.AOS_APP_UPLOADER?.icon(w)||('+desktopIcon+')');
const filesIcon='(ne=L.icon)!=null&&ne.startsWith("data:")?L.icon:Ke(L.icon||(L.type==="folder"?"Files.png":"Unnamed app.png"))';
const resolved='window.AOS_APP_UPLOADER?.icon(L)||('+filesIcon+')';
if(!code.includes(resolved)) {
  if(code.split(filesIcon).length!==3) throw Error("Expected both Files views");
  code=code.replaceAll(filesIcon,resolved);
}
hook('devCode:Y.content}):Ie("This .app folder','devCode:Y.content,folderId:w.id}):Ie("This .app folder');
const titleIcon='Q!=null&&Q.startsWith("data:")||Q!=null&&Q.startsWith("/")?Q:Te+Q';
hook(titleIcon,'window.AOS_APP_UPLOADER?.windowIcon(c)||('+titleIcon+')');
const pin='Bt.iconPack==="A-Emoji 3D"?or(X.type==="folder"?"files":"mediaview"):X.icon||"Unnamed app.png"';
hook(pin,'window.AOS_APP_UPLOADER?.icon(X)||('+pin+')');
hook('ml(X.id),Xe(X.name.endsWith(".zip")','if(window.AOS_APP_UPLOADER?.launchFile(X))return;ml(X.id),Xe(X.name.endsWith(".zip")');
const task='Bt.iconPack==="A-Emoji 3D"?or(U.id):window.AOS_SYSTEM_FILES?.meta(U.id)?.icon||((he=ps[U.id])==null?void 0:he.icon)||U.file';
hook(task,'window.AOS_APP_UPLOADER?.windowIcon(F?.webApp)||('+task+')');
// CMD Runner is a web desktop utility. Keep the keyboard entry available even
// when /OS/Apps itself needs repair. Only expose actions for the current screen.
hook('tn=[{id:"coderunner"', 'tn=[...window.AOS_CMD_RUNNER?[{id:"cmdrunner",name:"CMD Runner",file:"CMD Runner.svg"}]:[],{id:"coderunner"');
hook('Xe=(w,U)=>{if(w==="appuploader")', 'Xe=(w,U)=>{if(w==="cmdrunner"&&window.AOS_CMD_RUNNER){N(false);window.AOS_CMD_RUNNER.open();return}if(w==="appuploader")');
hook('function US(){let[n,c]=','function US(){const [runnerSetup,setRunnerSetup]=x.useState(false);let[n,c]=');
hook('window.AOS_SYSTEM_FILES?.configure(rr,yr,()=>gr(!0),Ie);',
  'window.AOS_CMD_RUNNER?.bind({screen:n,profile:Ue,setup:()=>{N(false);if(n==="desktop")setRunnerSetup(true);else if(n==="boot"||n==="setup")c("boot")},desktop:()=>{setRunnerSetup(false);N(false);H(false);O(false);gr(false);ro(null);G(list=>list.map(win=>({...win,minimized:true})));D(null)},reset:(overrides,disabled)=>{at(overrides);mn(disabled)},folder:(folder,html)=>Xe("webapp",{name:folder.name.slice(0,-4),devCode:html,folderId:folder.id})});window.AOS_SYSTEM_FILES?.configure(rr,yr,()=>gr(!0),Ie);');
hook('children:[(0,i.jsx)("div",{id:"aos-custom-pointer",',
  'children:[runnerSetup&&window.AOSSetup&&(0,i.jsx)("dialog",{className:"aos-runner-setup",ref:el=>{if(el&&!el.open)el.showModal()},onCancel:()=>setRunnerSetup(false),children:(0,i.jsx)(window.AOSSetup,{React:x,languages:Vc,language:As,setLanguage:Wi,engines:MS,favicon:pr,exit:()=>setRunnerSetup(false)})}),(0,i.jsx)("div",{id:"aos-custom-pointer",');
// Expose Desktop.app as one running process, independently of its windows.
hook('function US(){const [runnerSetup,setRunnerSetup]=x.useState(false);let[n,c]=(0,x.useState)("boot"),',
  'function US(){const [runnerSetup,setRunnerSetup]=x.useState(false);let[n,c]=(0,x.useState)("boot");x.useLayoutEffect(()=>{window.AOS_DESKTOP?.screen(n,A)},[n]);let ');
hook('function $j({windows:n=[],closeWindow:c,focusWindow:d,openApp:u}){const[m,p]',
  'function $j({windows:n=[],closeWindow:c,focusWindow:d,openApp:u}){const desktopTask=window.AOS_DESKTOP?x.useSyncExternalStore(window.AOS_DESKTOP.subscribe,window.AOS_DESKTOP.current):null;const[m,p]');
hook('],D=n.map((O,_)=>{var ie,ee;const ae=!!O.minimized',
  '],D=[...desktopTask?[desktopTask]:[],...n.map((O,_)=>{var ie,ee;const ae=!!O.minimized');
hook('windowId:O.id,isBackground:!1}}),A=[...D,...q]', 'windowId:O.id,isBackground:!1}})],A=[...D,...q]');
hook('N=()=>{Q&&(Q.windowId&&c&&c(Q.windowId)', 'N=()=>{if(Q&&Q===desktopTask){window.AOS_DESKTOP.stop();h(null);return}Q&&(Q.windowId&&c&&c(Q.windowId)');
hook('z=()=>{Q!=null&&Q.windowId&&d&&d(Q.windowId)', 'z=()=>{if(Q&&Q===desktopTask)return window.AOS_DESKTOP.start();Q!=null&&Q.windowId&&d&&d(Q.windowId)');
// A sandboxed Guest has no service worker or cross-device profile.
hook('"serviceWorker"in navigator&&navigator.serviceWorker.getRegistrations()', '!window.AOS_GUEST&&"serviceWorker"in navigator&&navigator.serviceWorker.getRegistrations()');
hook('catch{}this.startPolling()}}getCurrentEmail()', 'catch{}if(!window.AOS_GUEST)this.startPolling()}}getCurrentEmail()');
hook('ya=(w="login")=>{clearInterval(Ft.current.provision)',
  'ya=(w="login")=>{if(window.AOS_GUEST&&w==="desktop")return c(w);clearInterval(Ft.current.provision)');
const storeOffset='rememberSize:h,compact:g,appOverride:b}){if(window.AOS_GUEST||n==="store")y=2;const smallCalculator';
hook(code.includes('if(window.AOS_GUEST)y=2;const smallCalculator')?
  'rememberSize:h,compact:g,appOverride:b}){if(window.AOS_GUEST)y=2;const smallCalculator':
  'rememberSize:h,compact:g,appOverride:b}){const smallCalculator',storeOffset);
// Keep the classic grid, URL installer and shortcuts. Feed it the same
// reviewed catalog used in the standalone store, including live updates.
hook('function FS(n){let c=rr[0],',
  'function FS(n){const store=window.AOS_STORE_PLATFORM;const [,refresh]=x.useReducer(v=>v+1,0);'+
  'x.useEffect(()=>store?.watchCatalog(refresh),[store]);const catalog=store?store.classicCatalog(n.apps,n.search):n.apps;let c=rr[0],');
hook('className:"store-modern",children:[', 'className:"store-modern","data-astore-desktop":"",children:[');
hook('children:"Apps run in focused A-OS windows with WebA Engine"', 'children:"Apps for A-OS"');
hook('children:"Install from URL"})]}),d&&',
  'children:"Install from URL"}),store&&i.jsx("button",{type:"button",className:"astore-make","data-dev":"",onClick:store.openDeveloper,children:"Make an app"})]}),d&&');
hook(',(0,i.jsxs)("div",{className:"featured",children:[(0,i.jsx)("img",{src:Wx("https://chatgpt.com")',
  ',store?store.classicFeature(x,n.search):(0,i.jsxs)("div",{className:"featured",children:[(0,i.jsx)("img",{src:Wx("https://chatgpt.com")');
hook('children:"Popular on A-OS"}),(0,i.jsx)("div",{className:"store-grid",children:n.apps.map(v=>',
  'children:n.search?"Search results":"All apps"}),!catalog.length&&i.jsx("p",{children:"No apps match this search."}),(0,i.jsx)("div",{className:"store-grid",children:catalog.map(v=>v.storeListing?store.classicCard(x,v.storeListing):');
hook('className:"site-preview",children:[v.devCode?', 'className:"site-preview","data-name":v.name,children:[v.devCode?');
hook('src:Wx(v.url.startsWith("http")?', 'onError:e=>{e.target.hidden=true},src:Wx(v.url.startsWith("http")?');
hook('src:v.devCode?Te+"Code.png":v.name==="WebA"?Te+"Internet.png":pr(v.domain)',
  'onError:e=>{if(e.target.src.endsWith("Internet.png"))e.target.hidden=true;else e.target.src=Te+"Internet.png"},src:v.devCode?Te+"Code.png":v.name==="WebA"?Te+"Internet.png":pr(v.domain)');
// Use the desktop's own toast and tone player, including the current settings.
if(!code.includes("toastTimer=x.useRef(null)")) hook('Ie=w=>{re(w),wl(),setTimeout(()=>re(""),2800)}',
  'toastTimer=x.useRef(null),Ie=w=>{clearTimeout(toastTimer.current);re(w);wl();toastTimer.current=setTimeout(()=>re(""),2800)}');
hook('className:"toast",children:[(0,i.jsx)("img",{src:Te+"Success.png"',
  'className:"toast",role:"status",children:[(0,i.jsx)("img",{src:Te+"Success.png"');
hook('window.AOS_SYSTEM_FILES?.bind(Xe);',
  'window.AOS_SYSTEM_FILES?.bind(Xe);window.AOS_APP_ACTIONS?.bind(n==="desktop"?{notify:Ie,tones:RS,notification:us,ringtone:Es,play:name=>cr(name,pt,ds)}:null);');
// OSInternet owns its tabs. A request from a web app opens a separate window.
hook('const Z=String(je.url||(O==null?void 0:O.url)||n);d?me(Z):m==null||m(Z,je.title?String(je.title):Gi(Z))',
  'const bridge=window.AOS_APP_ACTIONS,Z=bridge?.webAddress(je.url||Vn,d?O.url:n);if(Z){if(d)me(Z.href);else bridge.handle(W.current,{action:"link",url:Z.href})}');
// The old DevStudio bridge still handles file inputs and downloads.
hook('function Kj(n){return`<script>${Pj}',
  'function Kj(n){return`<script>${Pj}\\n${window.AOS_APP_ACTIONS?.script||""}');
hook('if (anchor.target === "_blank") {','if (anchor.target === "_blank" && !window.__aosLinks) {');
hook('srcDoc:typeof I=="string"?\'<script>window.alert=', 'srcDoc:typeof I=="string"?(window.AOS_APP_ACTIONS?"<script>"+window.AOS_APP_ACTIONS.script+"<"+"/script>":"")+\'<script>window.alert=');
// In the generated picker Vv is the File *icon*. Use the browser File
// constructor for legacy uploads, and let A-OS resolve virtual media bytes.
hook('return new Vv([Q],A.name,{type:G,lastModified:Date.now()})',
  'return new File([Q],A.name,{type:G,lastModified:Date.now()})');
hook('E=()=>{try{const D=localStorage.getItem("aos-files");if(D){const A=JSON.parse(D);if(Array.isArray(A)&&A.length>0){p(A);return}}}catch{}p([{id:"f-doc-1"',
  'E=filter=>{try{const D=localStorage.getItem("aos-files");if(D){const A=JSON.parse(D);if(Array.isArray(A)&&A.length>0){p(filter?A.filter(filter):A);return}}}catch{}if(filter){p([]);return}p([{id:"f-doc-1"');
hook('window.showAosFileUploader=A=>{E(),u(A),k([]),c(!0)}',
  'window.showAosFileUploader=A=>{E(A?.mediaType),h(""),u(A),k([]),c(!0)}');
hook('const q=m.filter(A=>y.includes(A.id));if(q.length===0)return;const D=q.map',
  'const q=m.filter(A=>y.includes(A.id));if(q.length===0)return;if(d?.onSelect){d.onSelect(q);c(false);u(null);return}const D=q.map');
// A modal keeps the picker usable above a maximized app or Studio preview.
hook('return l.jsx("div",{className:"fixed inset-0 z-[100000] flex items-center justify-center bg-slate-950/70',
  'return l.jsx(d?.mediaType?"dialog":"div",{...(d?.mediaType?{ref:node=>{if(node&&!node.open)node.showModal()},onCancel:C,style:{width:"100vw",height:"100dvh",maxWidth:"none",maxHeight:"none",margin:0,border:"none"}}:{}),className:"fixed inset-0 z-[100000] flex items-center justify-center bg-slate-950/70');
hook('children:"Select stored files for the requesting application"',
  'children:d?.mediaType?"Choose images, audio or video to open":"Select stored files for the requesting application"');
hook('onClick:()=>j(q.id),className:`flex items-center justify-between p-2.5',
  'onClick:()=>j(q.id),role:"checkbox","aria-checked":D,tabIndex:0,onKeyDown:event=>{if(event.key===" "||event.key==="Enter"){event.preventDefault();j(q.id)}},className:`flex items-center justify-between p-2.5');
hook('children:q.size||"Unknown size"','children:d?.mediaType?d.mediaType(q).split("/")[0]:q.size||"Unknown size"');
hook('children:q.date||"Today"','children:d?.mediaType?({root:"My files","os-root":"OS","os-images-dir":"OS / Images",documents:"Documents",downloads:"Downloads",desktop:"Desktop"}[q.parent]||"A-OS Files"):q.date||"Today"');
// Use the same notification feed for shell toasts and sandboxed app messages.
hook('Ie=w=>{clearTimeout(toastTimer.current);re(w);',
  'Ie=(w,source)=>{window.AOS_CENTER?.push(source,w);clearTimeout(toastTimer.current);re(w);');
hook('Ie(String(Y.message||"New app notification"))',
  'Ie(String(Y.message||"New app notification"),window.AOS_CENTER?.source(F.source))');
hook('(0,i.jsx)("h1",{children:c}),c==="Language"?',
  '(0,i.jsx)("h1",{children:c}),window.AOS_CENTER?.settings(x,c),c==="Language"?');
hook('l.jsxs("section",{className:"quick",children:[l.jsxs("header"',
  'l.jsxs("section",{className:"quick",children:[window.AOS_CENTER?.panel(x),l.jsxs("header"');
hook('className:"status",onClick:()=>H(!z),children:[(0,i.jsx)("span",{className:"wifi-icon"}),(0,i.jsx)("span",{children:me}),(0,i.jsx)("img",{src:Te+"Profile.png",alt:"Account"})]',
  'className:"status","aria-label":"Control Center",onClick:()=>H(!z),children:[(0,i.jsx)("span",{className:"wifi-icon"}),(0,i.jsx)("span",{children:me})]');
// Show advanced tools together in Settings > Apps. Keep the standard icon/name editor.
hook("$c=[{id:\"taskmanager\",name:\"Task Manager\",file:\"tma.png\"},{id:\"aiservices\",name:\"AI Services\",file:\"AI Services (Hidden App).png\"},{id:\"aosdevice\",name:\"A-OS Device\",file:\"This PC.png\"},{id:\"system\",name:\"System\",file:\"OS Logo.png\"},{id:\"systemservices\",name:\"System Services\",file:\"Settings.png\"},{id:\"languages\",name:\"Languages\",file:\"Text Editor.png\"},{id:\"languagecontrol\",name:\"LanguageControl\",file:\"Text Editor.png\"},{id:\"fileviewsource\",name:\"FileViewSource\",file:\"Code.png\"},{id:\"osegg\",name:\"OSegg\",file:\"Bug.png\"},{id:\"deviceoverpowered\",name:\"Device-OverPowered\",file:\"PC.png\"}]",
  "$c=[{id:\"deviceoverpowered\",name:\"Device-OverPowered\",file:\"PC.png\"},{id:\"simulator\",name:\"A-OS Simulator\",file:\"OS Logo.png\"},{id:\"taskmanager\",name:\"Task Manager\",file:\"tma.png\"},{id:\"osegg\",name:\"OSegg\",file:\"Bug.png\"}]");
hook("c===\"Apps\"?(0,i.jsxs)(\"div\",{className:\"taskbar-editor\",children:[",
  "c===\"Apps\"?(0,i.jsxs)(\"div\",{className:\"taskbar-editor\",children:[window.AOS_CENTER?.hiddenApps(x,$c,n,Xx),");
hook("toggle:n.toggleApp},h.id)})]}),(0,i.jsxs)(\"section\",{className:\"app-management hidden-services\",children:[(0,i.jsx)(\"h2\",{children:\"Hidden system apps\"}),(0,i.jsx)(\"p\",{children:\"These apps support A-OS and appear only here.\"}),(0,i.jsxs)(\"button\",{className:\"open-overpowered\",onClick:()=>n.open(\"deviceoverpowered\"),children:[(0,i.jsx)(\"img\",{src:Te+\"PC.png\",alt:\"\"}),(0,i.jsxs)(\"span\",{children:[(0,i.jsx)(\"b\",{children:\"Open Device-OverPowered\"}),(0,i.jsx)(\"small\",{children:\"Advanced current-device controls\"})]}),\"↗\"]}),$c.map(h=>{var g;return(0,i.jsx)(Xx,{item:h,override:(g=n.appOverrides)==null?void 0:g[h.id],disabled:!1,manage:n.manageApp,toggle:null},h.id)})]})]})",
  "toggle:n.toggleApp},h.id)})]})]})");
hook("(0,i.jsxs)(\"button\",{className:\"setting-row overpowered-setting\",onClick:()=>n.open(\"deviceoverpowered\"),children:[(0,i.jsxs)(\"span\",{children:[(0,i.jsx)(\"b\",{children:\"OverPowered\"}),(0,i.jsx)(\"small\",{children:\"Account security, administrator reset and advanced controls\"})]}),(0,i.jsx)(\"img\",{src:Te+\"Arrow Right.png\",alt:\"\"})]}),(0,i.jsxs)(\"button\",{className:\"setting-row\",children:[",
  "/* Advanced tools live in Hidden apps */(0,i.jsxs)(\"button\",{className:\"setting-row\",children:[");
hook("function Xx({item:n,override:c,disabled:d,manage:u,toggle:m})",
  "function Xx({item:n,override:c,disabled:d,manage:u,toggle:m,open:openHidden})");
hook("className:\"app-manager-row\",draggable:n.id!==\"deviceoverpowered\"",
  "className:\"app-manager-row\",draggable:!openHidden");
hook("m?(0,i.jsx)(\"button\",{onClick:()=>m(n.id),children:d?\"Reinstall\":\"Uninstall\"})",
  "openHidden?(0,i.jsx)(\"button\",{onClick:openHidden,\"aria-label\":\"Open \"+n.name,children:\"Open\"}):m?(0,i.jsx)(\"button\",{onClick:()=>m(n.id),children:d?\"Reinstall\":\"Uninstall\"})");
hook("!isRetiredDesktopApp($e));fs(",
  "!isRetiredDesktopApp($e)&&![\"deviceoverpowered\",\"simulator\"].includes($e));fs(");
hook("function isRetiredDesktopApp(id){return [\"devicesource\",\"versions\",\"oscenter\",\"os\"].includes(id)}",
  "function isRetiredDesktopApp(id){return [\"devicesource\",\"versions\",\"oscenter\",\"os\"].includes(id)||window.AOS_SYSTEM_FILES?.retiredApp(id)}");
// Use the same isolated desktop as Guest, with a lifetime tied to this window.
hook("function m2(n){return(0,i.jsxs)(\"div\",{className:\"os-simulator\",children:[(0,i.jsxs)(\"header\",{children:[(0,i.jsx)(\"b\",{children:\"A-OS device simulator\"}),(0,i.jsx)(\"span\",{children:\"Responsive touch preview\"})]}),(0,i.jsx)(\"iframe\",{src:\"/?simulator=1\",sandbox:\"allow-scripts allow-forms allow-modals allow-same-origin\",title:\"A-OS simulator\"})]})}",
  "function m2(){const host=x.useRef(null);x.useEffect(()=>window.AOS_SIMULATOR?.mount(host.current),[]);return (0,i.jsx)(\"div\",{className:\"aos-simulator-host\",ref:host})}");
writeFileSync(entry,code);
