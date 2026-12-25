import http from 'node:http'
import {networkInterfaces} from 'node:os'
import {randomBytes} from 'node:crypto'
import {readFileSync,writeFileSync,renameSync,existsSync,createReadStream,statSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const token=()=>randomBytes(24).toString('hex')
const addresses=()=>['127.0.0.1',...Object.values(networkInterfaces()).flat().filter(a=>a.family==='IPv4'&&/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.address)).map(a=>a.address)]
const desktopRoot=existsSync('desktop')?'desktop':'../public'
const admin='127.0.0.1:8787', pcs=new Map()
let invite='',expires=0,mode='off',link=token(),lan=false
let site=existsSync('site.json')?JSON.parse(readFileSync('site.json')):null
const check=(ok,msg='Access denied')=>{if(!ok)throw Error(msg)}
const code=x=>x&&['html','css','js'].every(k=>typeof x[k]==='string')
const mime={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',svg:'image/svg+xml',gif:'image/gif',webp:'image/webp',wav:'audio/wav',mp3:'audio/mpeg',woff2:'font/woff2',ico:'image/x-icon',txt:'text/plain',wasm:'application/wasm'}
function file(res,root,path){
 check(!path.includes('..')&&!path.includes('\\')&&!path.includes('\0'))
 const f=root+path
 check(existsSync(f)&&statSync(f).isFile(),'Missing file')
 res.setHeader('Content-Type',mime[f.split('.').pop()]||'application/octet-stream')
 createReadStream(f).on('error',()=>res.destroy()).pipe(res)
}
function manage(action,b){
 if(action==='invite'){invite=randomBytes(5).toString('hex').toUpperCase();expires=Date.now()+300000}
 else if(action==='lan'){lan=b.on===true;if(!lan){pcs.clear();invite='';mode='off';link=token()}}
 else if(action==='save'){
  check(code(b.site));writeFileSync('site.tmp',JSON.stringify(b.site));renameSync('site.tmp','site.json');site=b.site
 }else if(action==='share'){
  check(['off','local','link','selected'].includes(b.mode)&&site,'Save your site first')
  mode=b.mode;link=token();for(const p of pcs.values())p.link=token()
 }else if(action!=='state'){
  const p=pcs.get(b.id);check(p,'PC disconnected')
  if(action==='remove')pcs.delete(p.id)
  else if(action==='allow'){p.allow=b.allow===true;p.link=token()}
  else if(action==='send'){
   check(!p.pending,'Waiting for the previous review')
   const c=b.change
   check(c&&(['app','shell'].includes(c.type)&&code(c)&&typeof c.name==='string'||c.type==='settings'&&['wide-classic','floating-segmented','floating-unified','wide-centered','wide-segmented'].includes(c.layout)&&['Default','GradientIcon','OldShadow','A-Emoji 3D'].includes(c.pack)&&['Solid','Glass','Clear'].includes(c.style)))
   p.pending={...c,rev:token()};p.result='Awaiting review'
  }else if(action==='cancel'){p.pending=null;p.result='Cancelled'}
  else check(false)
 }
 return {lan,addresses:lan?addresses():['127.0.0.1'],mode,path:mode==='link'?'/'+link:mode==='local'?'/':'',site:action==='state'&&b.init?site:undefined,invite:Date.now()<expires?invite:'',expires,pcs:[...pcs.values()].map(({id,name,allow,last,result,settings})=>({id,name,allow,online:Date.now()-last<12000,result,settings}))}
}
function client(action,b){
 if(action==='pair'){
  check(invite&&Date.now()<expires&&b.key===invite,'Invalid or expired key')
  invite='';const secret=token(),id=token()
  pcs.set(id,{id,secret,name:String(b.name||'PC').slice(0,40),last:Date.now(),allow:false,link:token(),result:'Connected'})
  return {id,secret}
 }
 const p=pcs.get(b.id);check(p&&p.secret===b.secret,'Disconnected')
 p.last=Date.now()
 if(action==='leave'){pcs.delete(p.id);return {}}
 if(action==='respond'){
  check(p.pending&&b.rev===p.pending.rev,'Request withdrawn')
  p.pending=null;p.result=b.accept?'Accepted':'Declined'
 }
 if(b.settings)p.settings=b.settings
 return {pending:p.pending,path:mode==='selected'&&p.allow?'/'+p.link:mode==='link'?'/'+link:''}
}
function serve(port){
 http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('X-Frame-Options','SAMEORIGIN')
  try{
   const host=req.headers.host,local=req.socket.remoteAddress==='127.0.0.1'&&host==='127.0.0.1:'+port
   check(local||lan&&addresses().slice(1).some(a=>host===a+':'+port))
   const path=decodeURIComponent(req.url.split('?')[0])
   if(port===8790){
    check(site&&(mode==='local'&&local&&path==='/'||mode==='link'&&path==='/'+link||mode==='selected'&&[...pcs.values()].some(p=>p.allow&&path==='/'+p.link)),'Website unavailable')
    res.setHeader('Content-Type','text/html;charset=utf-8')
    res.setHeader('Content-Security-Policy',"sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: https:; base-uri 'none'; form-action 'none'")
    return res.end('<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><style>'+site.css+'</style>'+site.html+'<script>'+site.js+'</script>')
   }
   if(path.startsWith('/api/')){
    const online=port===8788&&req.headers.origin==='https://aapps2025a-hue.github.io'
    if(online){
     res.setHeader('Access-Control-Allow-Origin',req.headers.origin)
     res.setHeader('Access-Control-Allow-Methods','POST')
     res.setHeader('Access-Control-Allow-Headers','Content-Type')
     res.setHeader('Access-Control-Allow-Private-Network','true')
     if(req.method==='OPTIONS'){res.writeHead(204);return res.end()}
    }
    check(port!==8789&&req.method==='POST'&&(online||req.headers.origin==='http://'+host)&&req.headers['content-type']==='application/json')
    let data='';req.setEncoding('utf8');for await(const chunk of req){data+=chunk;check(data.length<1500000,'Project too large')}
    const result=(port===8787?manage:client)(path.slice(5),JSON.parse(data))
    res.setHeader('Content-Type','application/json');return res.end(JSON.stringify(result))
   }
   if(port===8787){
    if(path==='/'){res.writeHead(302,{Location:'http://127.0.0.1:8788/server.html'});return res.end()}
    res.removeHeader('X-Frame-Options')
    res.setHeader('Content-Security-Policy',"frame-ancestors http://127.0.0.1:8788")
    return file(res,path==='/shell.txt'?'console':desktopRoot+'/server-app',path)
   }
   if(port===8789&&path==='/')return file(res,'console','/custom.html')
   return file(res,desktopRoot,path==='/'?'/a-os.html':path)
  }catch(e){res.writeHead(403,{'Content-Type':'text/plain'});res.end(e.message)}
 }).listen(port,port===8787?'127.0.0.1':'0.0.0.0')
}
for(const port of [8787,8788,8789,8790])serve(port)
console.log('A-OS Server   http://'+admin+'   •   Press Ctrl+C to stop')
