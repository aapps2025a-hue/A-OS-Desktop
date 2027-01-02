// Desktop.app owns the wallpaper and launch surfaces. Window hosts, the
// recovery control and CMD Runner have independent lifetimes.
const task={
  id:"desktop",name:"Desktop.app",type:"app",status:"running",pid:120,
  cpu:0.5,memoryMb:48,icon:"This PC.png",isBackground:false,
  description:"Wallpaper, icons and taskbar · Run desktop in CMD Runner to restart"
};
const core=new Set(["system","systemservices","taskmanager","aosdevice","languagecontrol","languages","fileviewsource","deviceoverpowered","recovery"]);
export function skipDesktop(state,windows,random=Math.random) {
  const limit=state?.taskLimit || 40;
  return state?.tasks>=limit || state?.unresponsiveApps>=10 ||
    windows.filter(w=>!core.has(w.app)).length>=limit || random()<1/20;
}

export function installDesktop(system,open,show) {
  let screen,active=false;
  const listeners=new Set();
  const button=document.createElement("button");
  button.type="button";
  button.className="cmd-restart";
  button.hidden=true;
  button.innerHTML='<b>›_</b><span>CMD Runner<small></small></span>';
  button.onclick=()=>open();
  document.body.append(button);
  function render(running,reason="") {
    active=running;
    const stopped=screen==="desktop" && !running;
    document.documentElement.toggleAttribute("data-desktop-stopped",stopped);
    button.hidden=!stopped;
    button.querySelector("small").textContent=reason==="missing"?"Run refresh sys to repair Desktop.app":"Run desktop to start Desktop.app";
    for(const update of listeners) update();
  }
  function start() {
    if(screen!=="desktop") return false;
    if(!system.desktopReady()) {
      render(false,"missing");
      return false;
    }
    render(true);
    show();
    return true;
  }
  window.AOS_DESKTOP={
    screen(next,windows) {
      const unlock=screen==="login" && next==="desktop";
      screen=next;
      if(next!=="desktop") return render(false);
      if(!system.desktopReady()) return render(false,"missing");
      const guard=window.AOS_RESPONSIVENESS_GUARD?.getState();
      render(!unlock || window.AOS_GUEST?.simulator || !skipDesktop(guard,windows));
    },
    subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn);},
    current:()=>active?task:null,
    stop(){if(screen==="desktop") render(false);},
    start
  };
}
