(()=>{
const server=!!document.documentElement.dataset.aosServer
const local=location.port==='8788'
const enabled=()=>!server&&localStorage.getItem('aos-server-control')==='true'
const address=location.hostname
const host=document.createElement('div'),root=host.attachShadow({mode:'open'})
host.id='aos-server-tools'
root.innerHTML=`<style>
:host{font:14px system-ui;color:#17233c}
aside button{position:fixed;z-index:4;width:88px;touch-action:none;user-select:none;font-size:12px}
aside button:hover{background:#ffffff24}
dialog{position:fixed;inset:auto;left:15vw;top:12vh;margin:0;max-height:82vh;overflow:auto;resize:both;z-index:230;box-sizing:border-box}
dialog.server{width:min(1120px,94vw);height:80vh;padding:0;overflow:hidden}
dialog.server iframe{height:calc(100% - 46px);display:block}
header{display:flex;align-items:center;gap:5px;height:46px;cursor:move;touch-action:none;user-select:none}
.server header{padding:0 12px}
header h2{flex:1;margin:0;font-size:16px}
header button{padding:6px 11px}
section:not(:empty){margin-top:12px}
dialog.big{left:1vw!important;top:1vh!important;width:98vw!important;height:88vh!important;max-height:88vh}

button,input{font:inherit;border:0;padding:10px 14px;border-radius:10px;background:#e6edf9;color:#152541;cursor:pointer}
button:hover{filter:brightness(.94)}aside button{background:transparent;color:white;font-weight:600;text-shadow:0 1px 5px #000;padding:2px;overflow-wrap:anywhere}
aside b{display:grid;place-items:center;margin:0 auto 5px;width:46px;height:46px;border-radius:14px;background:linear-gradient(140deg,#41dce5,#324cf3 75%);box-shadow:0 4px 12px #11265044;font-size:24px}
dialog{border:none;border-radius:20px;padding:24px;width:min(470px,84vw);color:inherit;box-shadow:0 15px 70px #11224444}
dialog::backdrop{background:#09183866}h2{margin:0 0 18px}form,section{display:grid;gap:12px}
input{cursor:text}pre{max-height:34vh;overflow:auto;white-space:pre-wrap;background:#f1f5fa;padding:12px}
.primary{background:#2153da;color:white}iframe{width:100%;height:62vh;border:0}output{color:#ac322a}small{line-height:1.55}
</style><aside></aside><dialog><header><h2></h2><button title="Minimize">−</button><button title="Maximize">□</button><button title="Close">×</button></header><section></section><output></output></dialog>`
const $=s=>root.querySelector(s),box=$('dialog'),area=$('section'),bar=$('aside')
$('[title=Close]').onclick=()=>{box.hidden=false;box.close()}
$('[title=Minimize]').onclick=()=>{box.style.display='none'}
$('[title=Maximize]').onclick=()=>box.classList.toggle('big')
function movable(node,handle,key,x,y){
 let dragged=false,start
 function place(left,top){
  node.style.left=Math.max(0,Math.min(innerWidth-node.offsetWidth,left))+'px'
  node.style.top=Math.max(0,Math.min(innerHeight-65-(node===box?0:node.offsetHeight),top))+'px'
 }
 const saved=JSON.parse(localStorage.getItem(key)||'null')
 place(saved?.x??x,saved?.y??y)
 handle.onpointerdown=e=>{
  if(e.button!==0||handle!==node&&e.target.closest('button')||node.classList.contains('big'))return
  dragged=false;start=[e.clientX,e.clientY,node.offsetLeft,node.offsetTop]
  handle.setPointerCapture(e.pointerId)
 }
 handle.onpointermove=e=>{
  if(!start)return
  const dx=e.clientX-start[0],dy=e.clientY-start[1]
  if(Math.abs(dx)+Math.abs(dy)>4)dragged=true
  if(dragged)place(start[2]+dx,start[3]+dy)
 }
 handle.onlostpointercapture=()=>{
  if(dragged)localStorage.setItem(key,JSON.stringify({x:node.offsetLeft,y:node.offsetTop}))
  start=null
 }
 handle.addEventListener('click',e=>{if(dragged&&e.detail){e.stopImmediatePropagation();dragged=false}},true)
}
movable(box,$('header'),'aos-window-'+(server?'server':'control'),innerWidth*.12,innerHeight*.09)

let auth=JSON.parse(sessionStorage.getItem('control-auth')||'null'),state={},pendingWindow
const projects=()=>JSON.parse(localStorage.getItem('control-projects')||'[]')
function message(t){$('output').textContent=t}
function el(tag,t,parent=area){const e=document.createElement(tag);e.textContent=t;parent.append(e);return e}
function button(t,fn,parent=area,icon){
 const b=el('button',t,parent);b.onclick=async()=>{try{await fn()}catch(e){message(e.message)}}
 if(icon){const i=document.createElement('b');i.textContent=icon;b.prepend(i)}
 return b
}
async function request(action,data={}){
 if(auth?.online||!local||action==='pair'&&data.key.replace(/[\s-]/g,'').length===20){
  const cloud=await import('./aos-online.js?v=cloud1')
  return cloud.client(action,auth,{settings:settings(),...data})
 }
 const r=await fetch('http://'+address+':8788/api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...auth,...data})})
 if(!r.ok)throw Error(await r.text())
 return r.json()
}
function show(title){area.replaceChildren();message('');$('h2').textContent=title;box.style.display='';if(!box.open)box.show()
 box.style.left=Math.max(0,Math.min(box.offsetLeft,innerWidth-box.offsetWidth))+'px'
 box.style.top=Math.max(0,Math.min(box.offsetTop,innerHeight-box.offsetHeight-65))+'px'}
function launch(c){
 if(c.type==='shell'&&c.online){
  show(c.name);box.classList.add('big')
  const frame=el('iframe','')
  frame.setAttribute('sandbox','allow-scripts')
  frame.style.height='calc(88vh - 112px)'
  // A customised desktop runs in an opaque frame without the default profile or pairing keys.
  const init=`<base href="${new URL('./',location.href).href}"><style>${c.css}</style><script>
    for(const key of ['localStorage','sessionStorage']){
     const items=new Map()
     Object.defineProperty(window,key,{value:{getItem:k=>items.get(k)??null,setItem:(k,v)=>items.set(k,String(v)),removeItem:k=>items.delete(k),clear:()=>items.clear(),key:i=>[...items.keys()][i],get length(){return items.size}}})
    }
    document.addEventListener('DOMContentLoaded',()=>{const extra=document.createElement('script');extra.textContent=${JSON.stringify(c.js).replaceAll('<','\\u003c')};document.body.append(extra)})
   </script>`
  frame.srcdoc=c.html.replace(/<head[^>]*>/i,t=>t+init)
  return
 }
 if(c.type==='shell'){
  pendingWindow={win:window.open('http://'+address+':8789/'+(local?'':'#online'),'_blank'),c}
  if(!pendingWindow.win)message('Allow pop-ups to open this desktop.')
  return
 }
 show(c.name);box.style.width='min(850px,85vw)'
 const frame=el('iframe','');frame.setAttribute('sandbox','allow-scripts')
 frame.srcdoc=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: https:"><style>${c.css}</style>${c.html}<script>${c.js}</script>`
}
box.onclose=()=>{area.replaceChildren();box.style.cssText='left:'+box.style.left+';top:'+box.style.top;box.classList.remove('big')}
addEventListener('message',e=>{
 if(e.origin==='http://'+address+':8789'&&e.source===pendingWindow?.win&&e.data==='ready'){
  e.source.postMessage(pendingWindow.c,e.origin);pendingWindow=null
 }
})
function openServer(){
 box.classList.add('server')
 if(box.open){box.style.display='';return}
 show('Server')
 const frame=el('iframe','',box)
 frame.title='Server'
 frame.allow='bluetooth'
 frame.src=local&&location.hostname==='127.0.0.1'?'http://127.0.0.1:8787/index.html':'./server-app/index.html?v=cloud1'
 box.addEventListener('close',()=>frame.remove(),{once:true})
}
function shortcuts(){
 bar.replaceChildren()
 function icon(name,fn,symbol,id){
  const b=button(name,fn,bar,symbol)
  b.setAttribute('aria-label',name)
  movable(b,b,'aos-icon-'+id,108+(bar.children.length-1)*94,205)
 }
 if(server)icon('Server',openServer,'▤','server')
 if(!enabled())return
 icon(state.pending?'A-OS Control •':'A-OS Control',()=>{if(box.open&&box.style.display==='none')box.style.display='';else control()},'⌘','control')
 for(const c of projects().slice(0,3))icon(c.name,()=>launch(c),'◇',c.rev)
}
window.addEventListener('resize',()=>{shortcuts();if(box.open){box.style.left=Math.max(0,Math.min(box.offsetLeft,innerWidth-box.offsetWidth))+'px';box.style.top=Math.max(0,Math.min(box.offsetTop,innerHeight-100))+'px'}})
function settings(){return {layout:localStorage.getItem('aos-taskbar-layout')||'wide-classic',pack:document.documentElement.dataset.aosPack||'GradientIcon',style:localStorage.getItem('aos-shelf-style')||'Clear'}}
async function poll(){
 if(!enabled()||!auth||!host.isConnected||host.hidden)return
 const before=state.pending?.rev,oldPath=state.path
 try{state=await request('poll',{settings:settings()})}
 catch(e){if(e.message!=='Disconnected')return;disconnect()}
 if(!auth||before!==state.pending?.rev||oldPath!==state.path){shortcuts();if(box.open&&$('h2').textContent==='A-OS Control')control()}
}
function disconnect(){auth=null;state={};sessionStorage.removeItem('control-auth');shortcuts()}
async function respond(c,accept){
 await request('respond',{rev:c.rev,accept})
 if(accept){
  if(c.type==='shell')c.online=!!auth.online
  if(c.type==='settings'){
   localStorage.setItem('aos-taskbar-layout',c.layout)
   localStorage.setItem('aos-shelf-style',c.style)
   window.AOSDeviceIcons.applyProfile(c.pack)
   dispatchEvent(new CustomEvent('aos-icon-pack-change',{detail:c.pack}))
   location.reload();return
  }
  localStorage.setItem('control-projects',JSON.stringify([c,...projects().filter(x=>x.type!==c.type||x.name!==c.name)]))
 }
 state.pending=null;shortcuts();control()
}
function control(){
 show('A-OS Control')
 if(!auth){
  el('small','Enter the one-time key from your A-OS Server. Only pair with a server you trust. You review each change.')
  const form=el('form',''),key=el('input','',form)
  key.placeholder='Pairing key';key.required=true;key.autocomplete='off';key.spellcheck=false
  key.setAttribute('aria-label','Pairing key')
  const submit=el('button','Pair this PC',form);submit.className='primary'
  form.onsubmit=async e=>{e.preventDefault();try{
   submit.disabled=true;submit.textContent='Pairing…';message('')
   if(!enabled())return
   const paired=await request('pair',{key:key.value.trim().toUpperCase(),name:'PC'})
   auth=paired
   if(!enabled()){request('leave').catch(()=>{});disconnect();return}
   sessionStorage.setItem('control-auth',JSON.stringify(auth));await poll();control()
  }catch(err){submit.disabled=false;submit.textContent='Pair this PC';message(err.message)}}
 }else{
  el('strong',auth.online?'Paired online • PC '+auth.key.slice(-4).toUpperCase():'Paired with '+address+' • This tab')
  const c=state.pending
  if(c){
   el('strong',c.type==='settings'?'Appearance update • Reloads desktop':c.name+' • '+c.type)
   el('pre',c.type==='settings'?[c.layout,c.pack,c.style].join(' · '):[c.html,c.css,c.js].join('\n\n'))
   el('small','Review the full code. Only install trusted projects. A matching name replaces the previous version.')
   button(c.type==='settings'?'Apply and reload':'Install on this PC',()=>respond(c,true)).className='primary'
   button('Decline',()=>respond(c,false))
  }else el('small','Waiting for changes. This PC shares its icon pack and taskbar preferences with the server.')
  if(state.path&&(!auth.online||state.path.startsWith(new URL('aos-site.html#',location.href).href)))button('Open shared website',()=>window.open(auth.online?state.path:'http://'+address+':8790'+state.path,'_blank','noopener'))
  button('Disconnect',async()=>{try{await request('leave')}finally{disconnect();control()}})
 }
 for(const c of projects()){
  button('Open '+c.name,()=>launch(c))
  button('Remove '+c.name,()=>{localStorage.setItem('control-projects',JSON.stringify(projects().filter(x=>x.rev!==c.rev)));shortcuts();control()})
 }
}
function visibility(){
 const desktop=document.querySelector('.desktop')
 if(desktop&&host.parentElement!==desktop){desktop.append(host);shortcuts()}
 host.hidden=!desktop||!!document.querySelector('.login-modern,.aos-lock-power-screen,.shutting-down-screen')
 if(host.hidden&&box.open)box.close()
 if(server)return
 const apps=document.querySelector('.taskbar-editor:has(.taskbar-app-list)')
 if(apps&&!apps.querySelector('[data-control-setting]')){
  const row=document.createElement('label')
  row.dataset.controlSetting='true'
  row.style.cssText='background:#edf5ff;color:#152541;display:flex;align-items:center;gap:12px;padding:15px;margin-bottom:12px;border:1px solid #879bb64d;border-radius:14px;cursor:pointer;font-weight:600'
  const toggle=document.createElement('input')
  toggle.type='checkbox';toggle.checked=enabled();toggle.style.cssText='width:20px;height:20px;accent-color:#2960dc'
  row.append(toggle,'Turn on A-OS Server Control')
  apps.prepend(row)
  toggle.onchange=()=>{
   localStorage.setItem('aos-server-control',String(toggle.checked))
   if(!enabled()){
    if(auth)request('leave').catch(()=>{})
    disconnect();box.close()
   }
   shortcuts()
  }
 }
}
window.addEventListener('storage',e=>{if(e.key==='aos-server-control'){
 if(!enabled()){disconnect();box.close()}
 document.querySelectorAll('[data-control-setting] input').forEach(t=>t.checked=enabled())
 shortcuts()
}})
visibility();setInterval(visibility,350);setInterval(poll,2500);poll()
})()
