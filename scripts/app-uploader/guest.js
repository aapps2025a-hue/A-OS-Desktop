// Guest mode runs the same web desktop in an opaque-origin iframe. No host
// storage, account, uploaded app or native bridge is passed into the frame.
function guestBootstrap(simulator) {
  class MemoryStorage {
    #data=new Map();
    get length(){return this.#data.size;}
    key(n){return [...this.#data.keys()][n]??null;}
    getItem(key){return this.#data.get(String(key))??null;}
    setItem(key,value){this.#data.set(String(key),String(value));}
    removeItem(key){this.#data.delete(String(key));}
    clear(){this.#data.clear();}
  }
  Object.defineProperties(window,{
    Storage:{value:MemoryStorage},
    localStorage:{value:new MemoryStorage()},
    sessionStorage:{value:new MemoryStorage()}
  });
  // Cross-tab features are unavailable to an opaque-origin guest.
  delete window.BroadcastChannel;
  const prefs={
    "aos-configured":"true","aos-no-locking":"true","aos-profile":"Guest",
    "aos-profile-password-Guest":"","aos-username":"Guest",
    "aos-last-seen-release":"4.1","aos-install-release":"4.1"
  };
  // Leave room for launching apps on simulated narrow screens.
  if(simulator) prefs["aos-desktop-widgets"]="[]";
  for(const [key,value] of Object.entries(prefs)) localStorage.setItem(key,value);
  const channel=new MessageChannel();
  window.AOS_GUEST={
    simulator,
    packages:new Map(),
    leave:()=>channel.port1.postMessage("leave")
  };
  const ready=new MutationObserver(()=>{
    if(!document.querySelector("main.desktop") || !window.AOS_CMD_RUNNER) return;
    ready.disconnect();
    channel.port1.onmessage=event=>{
      const {command,file}=event.data;
      window.AOS_CMD_RUNNER.open(command,file);
    };
    parent.postMessage("aos-guest-ready","*",[channel.port2]);
  });
  ready.observe(document.documentElement,{childList:true,subtree:true});
}

function guestDocument(simulator=false) {
  const assets=[
    "user-profiles","default-sounds","classic-artwork","device-style","setup",
    "browser-compat","security-service","desktop-extras","web-uploader","filedrop","sys-search",
    "taskbar-studio","window-experience","widget-studio","motion","desktop-hub",
    "astore-runtime","store-platform","pet","screenshot-studio","3-runtime","tv-screen","responsiveness-guard"
  ];
  const styles=[...document.querySelectorAll('link[rel="stylesheet"]')].filter(link=>{
    const url=new URL(link.href);
    return url.origin===location.origin && url.pathname.endsWith(".css");
  }).map(link=>{
    const sheet=document.createElement("link");
    sheet.rel="stylesheet";
    sheet.href=link.href;
    return sheet.outerHTML;
  }).join("");
  const scripts=assets.flatMap(name=>{
    const file=name==="astore-runtime"?name:"aos-"+name;
    const script=document.querySelector('script[src^="./'+file+'.js"]');
    return script?['<script defer src="'+script.src+'"></script>']:[];
  }).join("");
  return '<!doctype html><html lang="en" data-aos-surface="desktop"><head><meta charset="utf-8">'+
    '<title>A-OS Guest</title><script>('+guestBootstrap.toString()+')('+simulator+')</script>'+styles+scripts+
    '<script defer src="./assets/index-D5wdOlTt-managed9.js?v=sim1"></script>'+
    '</head><body><div id="root"></div></body></html>';
}

// A simulated device is a new guest, never a navigation to the site root.
// A separate frame per boot also discards the previous in-memory guest files.
function mountSimulator(host) {
  if(window.AOS_GUEST?.simulator) {
    host.textContent="A simulator is already running. Use the device controls above this desktop.";
    return;
  }
  host.innerHTML='<div class="sim-tools">'+
    '<select aria-label="Device size"><option value="desktop">Desktop</option><option value="tablet">Tablet</option><option value="phone">Phone</option></select>'+
    '<span class="sim-size"></span>'+
    '<button type="button" data-rotate title="Rotate device"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2" transform="rotate(-45 12 12)"/><path d="M3 9V3h6M21 15v6h-6"/></svg>Rotate</button>'+
    '<button type="button" data-restart title="Start a new temporary session"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a8 8 0 1 1 2 6M4 4v7h7"/></svg>Restart</button></div>'+
    '<div class="sim-stage"><span role="status"></span></div>'+
    '<div class="sim-caption">Temporary desktop · Files clear on restart or close</div>';
  const devices={desktop:[1280,800],tablet:[820,1080],phone:[390,844]};
  const select=host.querySelector("select"),stage=host.querySelector(".sim-stage");
  const status=stage.querySelector("span"),size=host.querySelector(".sim-size");
  let rotated=false,frame,port,timer;
  function fit(){
    let [width,height]=devices[select.value];
    if(rotated) [width,height]=[height,width];
    size.textContent=width+" × "+height;
    if(!frame || !stage.clientWidth || !stage.clientHeight) return;
    const scale=Math.max(0.01,Math.min((stage.clientWidth-24)/width,(stage.clientHeight-24)/height,1));
    Object.assign(frame.style,{width:width+"px",height:height+"px",transform:"translate(-50%,-50%) scale("+scale+")"});
  }
  function stop(){
    clearTimeout(timer);
    port?.close();
    frame?.remove();
    frame=port=null;
  }
  function message(event){
    if(!frame || event.source!==frame.contentWindow || event.origin!=="null" ||
       event.data!=="aos-guest-ready" || !event.ports[0]) return;
    clearTimeout(timer);
    port=event.ports[0];
    port.onmessage=e=>{if(e.data==="leave") boot();};
    status.hidden=true;
    frame.style.visibility="visible";
  }
  function boot(){
    stop();
    status.hidden=false;
    status.textContent="Starting A-OS…";
    frame=document.createElement("iframe");
    frame.title="A-OS simulator";
    frame.sandbox="allow-scripts allow-forms allow-modals";
    frame.style.visibility="hidden";
    frame.srcdoc=guestDocument(true);
    stage.append(frame);
    fit();
    timer=setTimeout(()=>{
      stop();
      status.textContent="A-OS couldn’t start. Check your connection and select Restart.";
    },18000);
  }
  select.onchange=()=>{rotated=false;fit();};
  host.querySelector("[data-rotate]").onclick=()=>{rotated=!rotated;fit();};
  host.querySelector("[data-restart]").onclick=boot;
  const observer=new ResizeObserver(fit);
  observer.observe(stage);
  window.addEventListener("message",message);
  boot();
  return ()=>{
    window.removeEventListener("message",message);
    observer.disconnect();
    stop();
    host.replaceChildren();
  };
}
window.AOS_SIMULATOR={mount:mountSimulator};

export function startGuest(command,file) {
  const box=document.createElement("dialog");
  box.className="cmd-guest";
  box.setAttribute("aria-label","Guest desktop");
  box.innerHTML='<header><b>Guest</b><span>Files disappear when you leave.</span><button type="button">Leave guest</button></header>'+
    '<p role="status">Opening guest desktop…</p>'+
    '<iframe title="Guest desktop" sandbox="allow-scripts allow-forms allow-downloads allow-modals"></iframe>';
  const frame=box.querySelector("iframe"),status=box.querySelector("p");
  let port;
  function connected(event) {
    if(event.source!==frame.contentWindow || event.origin!=="null" || event.data!=="aos-guest-ready" || !event.ports[0]) return;
    window.removeEventListener("message",connected);
    clearTimeout(timer);
    status.remove();
    port=event.ports[0];
    port.onmessage=event=>{if(event.data==="leave") box.close();};
    frame.focus();
    if(command!=="desktop") port.postMessage({command,file});
  }
  const timer=setTimeout(()=>{status.textContent="Guest desktop could not start. Leave guest and try again.";},18000);
  box.querySelector("button").onclick=()=>box.close();
  box.oncancel=event=>event.preventDefault();
  box.onclose=()=>{
    window.removeEventListener("message",connected);
    clearTimeout(timer);
    port?.close();
    box.remove();
  };
  window.addEventListener("message",connected);
  frame.srcdoc=guestDocument();
  document.body.append(box);
  box.showModal();
}
