// Online pairing uses independent random capabilities for invites, PCs and sites.
import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js'
import {getFirestore,doc,Bytes,serverTimestamp,onSnapshot,runTransaction,writeBatch,deleteDoc,setDoc,getDocFromServer} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js'
const config={"projectId": "a-os-desktop", "apiKey": "AIzaSyBhJrXTkj2tWKZqm363q6sV2f9Me58Mu8I", "appId": "1:300777782911:web:0cfbcc07795354e860494a"}
const db=getFirestore(initializeApp(config,'aos-online'))
const enc=new TextEncoder(),dec=new TextDecoder()
const random=n=>crypto.getRandomValues(new Uint8Array(n))
const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')
const token=()=>hex(random(32))
const digest=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s)))
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const inviteKey=()=>Array.from(random(20),n=>alphabet[n%32]).join('')
const clean=k=>k.toUpperCase().replace(/[\s-]/g,'')
const format=k=>k.match(/.{4}/g).join('-')
const parse=(key,fallback)=>JSON.parse(localStorage.getItem(key)||'null')||fallback
const expiry=300000
// Only the issuing browser can unwrap the newly claimed session, even while the receipt is pending.
const wrapAlgorithm={name:'RSA-OAEP',hash:'SHA-256'}
async function wrap(publicKey,key){
 const recipient=await crypto.subtle.importKey('jwk',publicKey,wrapAlgorithm,false,['encrypt'])
 return btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.encrypt({name:'RSA-OAEP'},recipient,enc.encode(key)))))
}
async function unwrap(privateKey,receipt){
 const identity=await crypto.subtle.importKey('jwk',privateKey,wrapAlgorithm,false,['decrypt'])
 return dec.decode(await crypto.subtle.decrypt({name:'RSA-OAEP'},identity,Uint8Array.from(atob(receipt),c=>c.charCodeAt(0))))
}
const siteUrl=key=>new URL('aos-site.html#'+key,import.meta.url).href
export const desktopUrl=new URL('a-os.html',import.meta.url).href
async function channel(kind,key){
 const id=hex(await digest(kind+'/address/'+key))
 const ref=doc(db,'aos'+kind+'V1',id)
 const secret=await crypto.subtle.importKey('raw',await digest(kind+'/payload/'+key),'AES-GCM',false,['encrypt','decrypt'])
 async function seal(value,state){
  const iv=random(12),plain=enc.encode(JSON.stringify(value))
  if(plain.length>449950)throw Error('This project exceeds the 440 KB online limit.')
  const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},secret,plain)
  const out=new Uint8Array(12+encrypted.byteLength)
  out.set(iv);out.set(new Uint8Array(encrypted),12)
  return {state,time:serverTimestamp(),payload:Bytes.fromUint8Array(out)}
 }
 async function read(snapshot){
  if(!snapshot.exists())return null
  const bytes=snapshot.data().payload.toUint8Array()
  return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},secret,bytes.slice(12))))
 }
 function watch(callback,fail){
  let seq=0
  return onSnapshot(ref,{includeMetadataChanges:true},s=>{
   if(s.metadata.hasPendingWrites||s.metadata.fromCache)return
   const index=++seq
   read(s).then(v=>{if(index===seq)return callback(v,s)}).catch(fail)
  },fail)
 }
 async function change(edit){
  return runTransaction(db,async tx=>{
   const value=await read(await tx.get(ref))
   if(!value)throw Error('Disconnected')
   edit(value)
   tx.set(ref,await seal(value,'paired'))
   return value
  })
 }
 return {id,ref,read,seal,watch,change}
}
let active
function stop(){active?.off?.();active=null}
async function connect(key){
 if(active?.key===key)return active
 stop()
 const c=await channel('Pairs',key)
 const a={key,c,record:await c.read(await getDocFromServer(c.ref))}
 if(!a.record)throw Error('Disconnected')
 active=a
 a.off=c.watch(v=>a.record=v,e=>a.error=e)
 return a
}
export async function client(action,auth,body){
 if(action==='pair'){
  const k=clean(body.key)
  const invalid='Key invalid, expired or already used. Generate a new key.'
  if(k.length!==20||[...k].some(x=>!alphabet.includes(x)))throw Error(invalid)
  const invite=await channel('Invites',k),key=token(),pair=await channel('Pairs',key)
  const record={name:'PC '+key.slice(-4).toUpperCase(),settings:body.settings,result:'Paired',pending:null,path:''}
  const payload=await pair.seal(record,'paired')
  await runTransaction(db,async tx=>{
   const s=await tx.get(invite.ref)
   if(!s.exists()||s.data().state!=='open')throw Error(invalid)
   const offer=await invite.read(s)
   if(!offer||Date.now()>offer.expires)throw Error(invalid)
   tx.set(invite.ref,await invite.seal({receipt:await wrap(offer.publicKey,key)},'claimed'))
   tx.set(pair.ref,payload)
  })
  stop()
  return {online:true,key}
 }
 if(!auth?.online)throw Error('Disconnected')
 const a=await connect(auth.key)
 if(action==='leave'){stop();await deleteDoc(a.c.ref);return {}}
 if(a.error)throw a.error
 if(!a.record){stop();throw Error('Disconnected')}
 if(action==='respond'){
  a.record=await a.c.change(v=>{
   if(v.pending?.rev!==body.rev)throw Error('Request withdrawn')
   v.pending=null;v.result=body.accept?'Accepted':'Declined'
  })
 }else if(JSON.stringify(body.settings)!==JSON.stringify(a.record.settings)){
  a.record=await a.c.change(v=>{v.settings=body.settings})
 }
 return {pending:a.record.pending,path:a.record.path}
}
export async function showSite(frame,notice){
 const key=location.hash.slice(1)
 if(!/^[a-f0-9]{64}$/.test(key))throw Error('Invalid website link.')
 const c=await channel('Sites',key)
 c.watch(site=>{
  frame.hidden=!site;notice.hidden=!!site
  if(!site){frame.removeAttribute('srcdoc');notice.textContent='This site is offline.';return}
  frame.srcdoc='<meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: https:; form-action \'none\'"><style>'+site.css+'</style>'+site.html+'<script>'+site.js+'</script>'
 },()=>{notice.hidden=false;notice.textContent='Website unavailable.'})
}
export function manager(refresh,fail){
 const storage='aos-online-server-v1'
 const dbState=parse(storage,{keys:[],mode:'off',links:{},invite:null})
 const pairs=new Map()
 const save=()=>localStorage.setItem(storage,JSON.stringify(dbState))
 let offInvite,timer
 const website=()=>parse('server-website',null)
 const url=id=>dbState.links[id]?siteUrl(dbState.links[id].key):''
 function state(){
  const invite=dbState.invite
  return {online:true,addresses:[],mode:dbState.mode,lan:false,path:url('all'),site:website(),
   invite:invite&&invite.expires>Date.now()?format(invite.key):'',
   pcs:[...pairs.values()].filter(p=>p.value).map(p=>({...p.value,id:p.c.id,allow:!!url(p.c.id)}))}
 }
 async function publish(id,site){
  let link=dbState.links[id]
  if(!link&&!site)return
  link=link||{key:token(),owner:token()}
  const c=await channel('Sites',link.key),batch=writeBatch(db)
  batch.set(doc(db,'aosSiteOwnersV1',c.id),{secret:link.owner,time:serverTimestamp()})
  if(site)batch.set(c.ref,await c.seal(site,'site'))
  else batch.delete(c.ref)
  await batch.commit()
  if(site)dbState.links[id]=link
  else delete dbState.links[id]
  save()
 }
 async function remove(p,remote){
  p.off?.();pairs.delete(p.c.id)
  dbState.keys=dbState.keys.filter(k=>k!==p.key);save()
  if(!remote)await deleteDoc(p.c.ref)
  await publish(p.c.id,null);refresh(state())
 }
 async function attach(key){
  const c=await channel('Pairs',key)
  if(pairs.has(c.id))return
  const p={c,key}
  pairs.set(c.id,p)
  p.off=c.watch(async v=>{
   if(!v)return remove(p,true)
   p.value=v
   const path=url('all')||url(c.id)
   if((v.path||'')!==path)await c.change(r=>r.path=path)
   refresh(state())
  },fail)
 }
 async function clearInvite(){
  const prev=dbState.invite
  offInvite?.();clearTimeout(timer);dbState.invite=null;save();refresh(state())
  if(prev)await deleteDoc((await channel('Invites',prev.key)).ref)
 }
 async function listen(inv){
  const c=await channel('Invites',inv.key)
  offInvite=c.watch(async (value,s)=>{
   if(dbState.invite?.key!==inv.key)return
   if(!value)return clearInvite()
   if(s.data().state!=='claimed'){
    const remaining=inv.expires-Date.now()
    clearTimeout(timer)
    timer=setTimeout(()=>clearInvite().catch(fail),Math.max(0,remaining)+500)
    return
   }
   const key=await unwrap(inv.privateKey,value.receipt)
   if(!dbState.keys.includes(key))dbState.keys.push(key)
   save();await clearInvite();await attach(key)
  },fail)

 }
 async function action(type,b={}){
  if(type==='state'&&b.init){
   for(const k of dbState.keys)await attach(k)
   if(dbState.invite)await listen(dbState.invite)
  }else if(type==='invite'){
   await clearInvite()
   const keys=await crypto.subtle.generateKey({...wrapAlgorithm,modulusLength:2048,publicExponent:new Uint8Array([1,0,1])},true,['encrypt','decrypt'])
   const publicKey=await crypto.subtle.exportKey('jwk',keys.publicKey)
   const inv={key:inviteKey(),expires:Date.now()+expiry,privateKey:await crypto.subtle.exportKey('jwk',keys.privateKey)}
   const c=await channel('Invites',inv.key)
   await setDoc(c.ref,await c.seal({expires:inv.expires,publicKey},'open'))
   dbState.invite=inv;save();await listen(inv)
  }else if(type==='save'){
   localStorage.setItem('server-website',JSON.stringify(b.site))
   for(const id of Object.keys(dbState.links))await publish(id,b.site)
  }else if(type==='share'){
   if(b.mode!=='off'&&!website())throw Error('Save the website first.')
   for(const id of Object.keys(dbState.links))await publish(id,null)
   if(b.mode==='link')await publish('all',website())
   dbState.mode=b.mode;save()
   for(const p of pairs.values())await p.c.change(v=>v.path=url('all'))
  }else if(type!=='state'){
   const p=pairs.get(b.id)
   if(!p)throw Error('PC disconnected')
   if(type==='remove')await remove(p,false)
   else if(type==='allow'){
    await publish(b.id,b.allow?website():null)
    await p.c.change(v=>v.path=url(b.id))
   }else if(type==='cancel'||type==='send'){
    p.value=await p.c.change(v=>{
     if(type==='send'&&v.pending)throw Error('Waiting for review')
     v.pending=type==='send'?{...b.change,rev:token()}:null
     v.result=v.pending?'Awaiting review':'Withdrawn'
    })
   }
  }
  return state()
 }
 return action
}
