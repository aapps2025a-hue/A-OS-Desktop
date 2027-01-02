// Guest mode runs the same web desktop in an opaque-origin iframe. No host
// storage, account, uploaded app or native bridge is passed into the frame.
function guestBootstrap() {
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
  for(const [key,value] of Object.entries(prefs)) localStorage.setItem(key,value);
  const channel=new MessageChannel();
  window.AOS_GUEST={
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

function guestDocument() {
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
    '<title>A-OS Guest</title><script>('+guestBootstrap.toString()+')()</script>'+styles+scripts+
    '<script defer src="./assets/index-D5wdOlTt-managed9.js?v=updates1"></script>'+
    '</head><body><div id="root"></div></body></html>';
}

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
