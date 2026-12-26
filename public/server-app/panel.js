const online=location.port!=='8787'
let cloud,desktopUrl
const $=id=>document.getElementById(id)
let data,selected,notice,previous='',device,editor,app,shell
function tell(text){
 const o=document.querySelector('output');o.textContent=text;o.hidden=false
 clearTimeout(notice);notice=setTimeout(()=>o.hidden=true,4500)
}
window.onunhandledrejection=e=>tell(e.reason.message)
function add(parent,tag,text,fn){
 const node=document.createElement(tag);node.textContent=text;parent.append(node)
 if(fn)node.onclick=fn
 return node
}
const pages={
 site:['Server','Build a local website and preview it as you type.'],
 devices:['A-OS Control','Manage each paired desktop separately. The owner approves every change.'],
 network:['Server Hotspot','Choose what to share over your Wi-Fi network or hotspot.'],
 radio:['Bluetooth','Connect and control compatible accessories from this computer.']
}
if(online){
 pages.site[1]='Build a website and share it online from this browser.'
 pages.network=['Website access','Share a link across Wi-Fi networks. Change access to invalidate previous links.']
 document.querySelector('[data-page=network]').textContent='◎　Website access'
 $('network').querySelector('article').hidden=true
 $('mode').querySelector('[value=local]').remove()
 $('devices').querySelector('p').textContent='On the other PC, open normal A-OS and enable Server Control in Settings → Apps. Open A-OS Control and enter the key within five minutes. Each key works once.'
 const copy=add($('key').parentElement,'button','Copy key',async()=>{
  await navigator.clipboard.writeText(data.invite);tell('Key copied')
 })
 copy.id='copyKey';copy.hidden=true
 $('invite').disabled=true
 $('status').textContent='Connecting…'
}
function openPage(id){
 for(const k in pages)$(k).hidden=k!==id
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===id))
 document.querySelector('h1').textContent=pages[id][0];$('subtitle').textContent=pages[id][1]
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>openPage(b.dataset.page))
$('sharing').onclick=()=>openPage('network')
openPage('site')
function edit(parent,source,full=false){
 let key='html',timer
 const div=add(parent,'div','');div.className='editor'
 const left=add(div,'div',''),tabs=add(left,'div',''),input=add(left,'textarea','')
 tabs.className='tabs';input.spellcheck=false;input.value=source.html
 for(const k of ['html','css','js']){
  const b=add(tabs,'button',k.toUpperCase(),()=>{
   key=k;input.value=source[k];tabs.querySelector('.active').className='';b.className='active'
  });if(k===key)b.className='active'
 }
 if(full){div.style.gridTemplateColumns='1fr';add(tabs,'span','a-os.html + custom styles and scripts')}
 else{
  const right=add(div,'div','');add(right,'div','Live preview').className='tabs'
  const f=add(right,'iframe','');f.setAttribute('sandbox','allow-scripts')
  function preview(){f.srcdoc=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: https:"><style>${source.css}</style>${source.html}<script>${source.js}</script>`}
  preview();input.oninput=()=>{source[key]=input.value;clearTimeout(timer);timer=setTimeout(preview,350)}
 }
 if(full)input.oninput=()=>source[key]=input.value
 return source
}
const sample={html:'<main>\n  <small>A-OS SERVER</small>\n  <h1>Hello, world.</h1>\n  <p>My first local website</p>\n  <button>Say hello</button>\n</main>',css:`body{margin:0;display:grid;place-items:center;min-height:100vh;background:linear-gradient(135deg,#d9f9ff,#e6e5ff);font:16px system-ui;color:#172e62}
main{padding:24px}small{letter-spacing:3px;font-weight:700}h1{font-size:clamp(28px,9vw,66px);margin:10px 0;letter-spacing:-.05em}
button{border:none;background:#2558de;color:white;border-radius:22px;padding:12px 21px;cursor:pointer}`,js:"document.querySelector('button').onclick = () => {\n  document.querySelector('p').textContent = 'Hello from A-OS!'\n}"}
function links(id,addresses,path,port){
 const div=$(id);div.replaceChildren()
 for(const a of addresses){
  const url='http://'+a+':'+port+path
  const link=add(div,'a',url);link.href=url;link.target='_blank';link.rel='noopener'
 }
}
let baseShell
function selectPC(p){
 if(selected!==p.id){
  if(selected)saveDraft()
  const draft=JSON.parse(localStorage.getItem('draft-'+p.id)||'null')
  $('app').replaceChildren();$('shell').replaceChildren()
  $('name').value=draft?.name||'Hello'
  app=edit($('app'),draft?.app||{...sample,html:sample.html.replace('My first local website','My first app')})
  shell=edit($('shell'),draft?.shell||{...baseShell},true)
 }
 selected=p.id;$('changes').hidden=false;$('target').textContent='Edit '+p.name
 for(const k of ['pack','layout','style'])if(p.settings?.[k])$(k).value=p.settings[k]
 $('changes').scrollIntoView({behavior:'smooth'})
}
function render(){
 const {addresses,mode,pcs,lan,path}=data
 if(online){
  $('badge').textContent='Online edition'
  $('status').textContent='●  Server online'
  $('copyKey').hidden=!data.invite
  $('key').textContent=data.invite
  $('addresses').replaceChildren()
  const a=add($('addresses'),'a','Open normal A-OS ↗');a.href=desktopUrl;a.target='_blank';a.rel='noopener'
 }else{
 $('badge').textContent=lan?'LAN enabled':'Local only'
 $('status').textContent='●  Server running'
 $('lan').textContent=lan?'Turn off LAN':'Enable LAN'
 $('key').textContent=data.invite?'Key  '+data.invite:''
 links('addresses',addresses,'/a-os.html',8788)
 links('networkList',addresses,'/a-os.html',8788)
 }
 for(const id of ['links','urls']){
  if(online&&path){
   $(id).replaceChildren();const a=add($(id),'a','Open website ↗');a.href=path;a.target='_blank';a.rel='noopener'
   add($(id),'button','Copy website link',async()=>{await navigator.clipboard.writeText(path);tell('Link copied')});continue
  }
  if(path)links(id,mode==='local'?addresses.slice(0,1):addresses,path,8790)
  else $(id).textContent=mode==='off'?'Offline • Save your work, then choose who can visit.':'Individual links appear in A-OS Control on allowed PCs.'
 }
 $('people').replaceChildren();$('machines').replaceChildren()
 if(!pcs.some(p=>p.id===selected)){selected=null;$('changes').hidden=true}
 for(const p of pcs){
  const row=add($('machines'),'article','');row.className='row'
  add(row,'strong',online?p.name:p.name+' · '+p.id.slice(-4));add(row,'span',online?p.result:(p.online?'Online':'Offline')+' · '+p.result)
  add(row,'button','Edit PC',()=>selectPC(p))
  add(row,'button','Unpair',()=>api('remove',{id:p.id}))
  if(mode==='selected'){
   const access=add($('people'),'div','');access.className='row'
   add(access,'strong',online?p.name:p.name+' · '+p.id.slice(-4))
   add(access,'button',p.allow?'Revoke access':'Allow website',()=>api('allow',{id:p.id,allow:!p.allow}))
  }
 }
 if(!pcs.length&&mode==='selected')add($('people'),'p','Pair a PC in A-OS Control to grant access.')
}
async function api(action,body={}){
 if(online){
  if(!cloud)throw Error('The online service is unavailable. Check your connection and reopen Server.')
  data=await cloud(action,body)
 }else{
 const r=await fetch('/api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 if(!r.ok)throw Error(await r.text())
 data=await r.json()
 }
 if(body.init){
  if(!editor)editor=edit($('siteEditor'),data.site||{...sample})
  baseShell={html:online?(await(await fetch('../a-os.html')).text()).replace(/<script[^>]+(?:aos-control|https:)[^>]*><\/script>/gi,''):await(await fetch('shell.txt')).text(),css:'/* Custom desktop styles */\n',js:"window.addEventListener('load', () => {\n  document.title = 'My A-OS'\n})"}
  $('mode').value=data.mode
 }
 const next=JSON.stringify(data)
 if(next!==previous){render();previous=next}
}
$('invite').onclick=async()=>{try{$('invite').disabled=true;await api('invite')}finally{$('invite').disabled=false}}
$('lan').onclick=async()=>{await api('lan',{on:!data.lan});$('mode').value=data.mode}
$('apply').onclick=async()=>{await api('share',{mode:$('mode').value});tell('Website access updated')}
$('save').onclick=async()=>{await api('save',{site:editor});tell('Website saved. '+(data.mode==='off'?'Choose access to publish.':'Visitors can reload now.'))}
$('type').onchange=()=>{
 const type=$('type').value
 for(const k of ['app','shell','settings'])$(k).hidden=k!==type
 $('appName').hidden=type!=='app'
 $('hint').textContent=type==='shell'?'Edit the desktop HTML and add CSS or JavaScript. The approved version opens separately as My A-OS.':type==='app'?'Install or replace an app by name on the selected PC.':'The PC reloads after approval.'
}
$('type').onchange()
$('cancel').onclick=()=>api('cancel',{id:selected})
$('send').onclick=async()=>{
 const type=$('type').value
 const change=type==='settings'?{type,pack:$('pack').value,style:$('style').value,layout:$('layout').value}:type==='app'?{...app,type,name:$('name').value.trim()}:{...shell,type,name:'My A-OS'}
 if(change.name==='')return tell('Name your app first')
 saveDraft()
 await api('send',{id:selected,change});tell('Sent for approval')
}
function radio(){
 const a=$('actions');a.replaceChildren()
 if(!device)return
 const d=device,connected=d.gatt.connected
 $('ble').textContent=(d.name||'Accessory')+(connected?' • Connected':' • Disconnected')
 if(connected){
  add(a,'button','Read battery',async()=>{
   const s=await d.gatt.getPrimaryService('battery_service')
   const v=await(await s.getCharacteristic('battery_level')).readValue()
   tell('Battery '+v.getUint8(0)+'%')
  })
  for(const [label,n] of [['Find • mild alert',1],['Stop alert',0]])add(a,'button',label,async()=>{
   const s=await d.gatt.getPrimaryService(0x1802),c=await s.getCharacteristic(0x2a06)
   await c.writeValueWithoutResponse(Uint8Array.of(n));tell('Command sent')
  })
  add(a,'button','Disconnect',()=>d.gatt.disconnect())
 }else add(a,'button','Reconnect',async()=>{await d.gatt.connect();radio()})
 add(a,'button','Forget',async()=>{d.gatt.disconnect();if(d.forget)await d.forget();device=null;a.replaceChildren();$('ble').textContent='Device removed from this session.'})
}
$('choose').onclick=async()=>{
 if(!navigator.bluetooth)return tell('Web Bluetooth is unavailable. Try Chrome or Edge on a supported device.')
 const d=await navigator.bluetooth.requestDevice({acceptAllDevices:true,optionalServices:['battery_service',0x1802]})
 device?.gatt.disconnect();device=d;d.ongattserverdisconnected=radio;radio();await d.gatt.connect();radio()
}
if(online){
 editor=edit($('siteEditor'),JSON.parse(localStorage.getItem('server-website')||'null')||{...sample})
 import('../aos-online.js?v=cloud1').then(async m=>{
  desktopUrl=m.desktopUrl
  cloud=m.manager(next=>{data=next;render()},e=>tell(e.message))
  await api('state',{init:true})
  $('invite').disabled=false
 }).catch(e=>{$('status').textContent='Connection failed';tell(e.message)})
}else api('state',{init:true}).then(()=>setInterval(()=>api('state').catch(()=>{$('status').textContent='Server unreachable';previous=''}),2500))
function saveDraft(){
 if(selected)localStorage.setItem('draft-'+selected,JSON.stringify({name:$('name').value,app,shell}))
}
window.addEventListener('pagehide',saveDraft)
$('export').onclick=()=>{
 const page=`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${editor.css}</style>${editor.html}<script>${editor.js}</script>`
 const a=document.createElement('a')
 a.download='index.html';a.href=URL.createObjectURL(new Blob([page],{type:'text/html'}));a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
