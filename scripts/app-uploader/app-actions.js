import {chooseMedia} from "./media-picker.js";

// Serialized into the sandbox before any app code. Keep this self-contained.
export function installActions(send) {
  const notify=message=>send({action:"notify",message:String(message??"").slice(0,400)});
  const sound=(name="")=>send({action:"sound",name:String(name).slice(0,100)});
  let canOpen=false;
  for(const type of ["pointerdown","keydown","click","auxclick"]) {
    window.addEventListener(type,event=>{
      if(event.isTrusted && !event.repeat) canOpen=true;
    },true);
  }
  function open(url) {
    if(canOpen && navigator.userActivation?.isActive && url) {
      canOpen=false;
      send({action:"link",url:String(url).trim()});
    }
    return null;
  }
  function pickMedia() {
    return new Promise((resolve,reject)=>{
      if(!navigator.userActivation?.isActive) return reject(Error("Click to choose media from A-OS Files."));
      const {port1,port2}=new MessageChannel();
      port1.onmessage=({data})=>{
        port1.close();
        if(data.error) reject(Error(data.error));
        else resolve(data.files);
      };
      send({action:"pickMedia",reply:port2},[port2]);
    });
  }
  // Existing apps may already define a function called notify or sound.
  Object.assign(window,{notify,sound,open,pickMedia});
  const follow=event=>{
    const link=event.target.closest?.("a[href]");
    if(!link || event.defaultPrevented || link.hasAttribute("download")) return;
    if(event.type==="auxclick" ? event.button!==1 :
      !(link.getAttribute("target")?.toLowerCase()==="_blank" || event.ctrlKey || event.metaKey || event.shiftKey)) return;
    event.preventDefault();
    open(link.getAttribute("href"));
  };
  document.addEventListener("click",follow);
  document.addEventListener("auxclick",follow);
  return {notify,sound,pickMedia};
}

const shortName=s=>s.toLowerCase().trim().replace(/\.(wav|mp3|ogg|m4a|aac|flac)$/,"");
const media=["CoolTone","startupsound-modern",
  ...["Azure Bell","Comet","Echo Pulse","Metro","Moonline","Signal","Skylight","Waveform","Zenith"].map(n=>"Ringtone - "+n),
  ...["Aurora","Blue Horizon","Crystal Rise","Daybreak","Digital Bloom","Orbit Wake","Soft Glass","Starlight","Welcome Home"].map(n=>"Startup - "+n)];
const files=new Map();
for(const name of media) {
  const src="./assets/media/"+name+".wav";
  files.set(shortName(name),src);
  files.set(shortName(name.split(" - ").at(-1)),src);
}
for(const [id,aliases] of [
  ["notification",["","notification","notify","a-os 4 notification"]],
  ["ringtone",["ringtone","ring","a-os 4 ringtone"]],
  ["error-screen",["error","error screen"]]
]) {
  const name=id==="error-screen"?"aos-error-screen":"aos-4-"+id;
  for(const alias of [name,...aliases]) files.set(alias,"./assets/sounds/"+name+".wav");
}
files.set("startup",files.get("startupsound-modern"));
files.set("alarm",files.get("aurora"));

export function webAddress(value,base) {
  if(typeof value!=="string" || value.length>2048 || !value || /[\x00-\x1f\\]/.test(value)) return;
  try {
    const url=new URL(value,base);
    if(/^https?:$/.test(url.protocol) && !url.username && !url.password) return url;
  } catch {}
}

// The host resolves sound names, never a URL or arbitrary file supplied by an app.
export function createActions(preview) {
  let desktop,stop,stopTimer;
  const last=new WeakMap();
  function play(name) {
    if(typeof name!=="string" || name.length>100) return;
    const key=shortName(name);
    let level=65,alarm;
    try {
      if(localStorage.getItem("aos-notification-sounds")==="false") return;
      level=Number(localStorage.getItem("aos-notification-volume")??65);
      alarm=localStorage.getItem("aos-alarm-tone");
    } catch {} // Standalone preview in an opaque guest.
    if(!Number.isFinite(level) || level<=0) return;
    let tone=desktop?.tones.find(s=>shortName(s)===key);
    if(["","notification","notify"].includes(key)) tone=desktop?.notification;
    if(["ringtone","ring"].includes(key)) tone=desktop?.ringtone;
    if(key==="alarm" && desktop) tone=alarm || "Aurora";
    const src=files.get(key);
    if(!tone && !src) return;
    stop?.();
    clearTimeout(stopTimer);
    if(tone) stop=desktop.play(tone);
    else {
      const audio=new Audio(src);
      audio.volume=Math.min(level/100,1);
      audio.play().catch(()=>{});
      stop=()=>audio.pause();
    }
    stopTimer=setTimeout(()=>{stop?.();stop=null;},30000);
  }
  function handle(frame,msg,localPage) {
    if(frame?.isConnected && msg?.action==="pickMedia" && msg.reply instanceof MessagePort) {
      const reply=msg.reply;
      if(document.hidden || !frame.getClientRects().length || !navigator.userActivation?.isActive) {
        reply.postMessage({error:"Click to choose media from A-OS Files."});
        reply.close();
      } else {
        (preview?.chooseMedia || chooseMedia)().then(files=>{
          if(frame.isConnected) reply.postMessage({files});
        }).catch(error=>reply.postMessage({error:error.message})).finally(()=>reply.close());
      }
      return true;
    }
    if(!frame?.isConnected || !["notify","sound","link"].includes(msg?.action)) return false;
    const action=msg.action,now=Date.now(),times=last.get(frame)||{};
    if(now-(times[action]||0)<(action==="sound"?180:650)) return true;
    times[action]=now;
    last.set(frame,times);
    if(action==="notify") {
      if(typeof msg.message==="string" && msg.message.trim()) {
        const notify=preview?.notice || desktop?.notify || window.AOS_STORE_PLATFORM?.notify;
        notify?.(msg.message.trim().slice(0,400),frame.title);
      }
    } else if(action==="sound") {
      if(!document.hidden) (preview?.play||play)(msg.name);
    } else if(navigator.userActivation?.isActive && frame.getClientRects().length && !document.hidden) {
      const target=msg.url;
      if(typeof target!=="string" || !target || target.length>2048 || /[\x00-\x1f\\]/.test(target)) return true;
      const url=webAddress(target.startsWith("//")?"https:"+target:target);
      if(url) {
        if(preview) preview.link(url);
        else window.AOS_STORE_PLATFORM?.openLink(url);
      } else if(!/^[a-z][a-z0-9+.-]*:/i.test(target)) localPage?.(target);
    }
    return true;
  }
  return {handle,play,chooseMedia,bind:controls=>{desktop=controls;},webAddress,
    script:"window.__aosLinks=true;("+installActions.toString()+")((data,ports)=>parent.postMessage({type:'aos-app-action',data},'*',ports));"};
}
