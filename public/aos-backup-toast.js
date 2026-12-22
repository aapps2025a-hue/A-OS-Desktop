(() => {
  "use strict";
  if (document.getElementById("backup-toast")) return;
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London", hourCycle: "h23", hour: "2-digit", minute: "2-digit"
  });
  const style = document.createElement("style");
  style.textContent = `
    #backup-toast {position:fixed;bottom:calc(var(--aos-taskbar-size,68px) + 24px);right:20px;
      width:min(340px,calc(100vw - 32px));box-sizing:border-box;background:#1e293b;color:#f8fafc;
      border-left:4px solid #f59e0b;border-radius:8px;padding:14px 16px;box-shadow:0 10px 25px #0005;
      font:14px/1.4 system-ui,sans-serif;align-items:flex-start;gap:12px;z-index:2147483100;
      cursor:grab;user-select:none;touch-action:none;display:flex}
    #backup-toast[hidden]{display:none}
    #backup-toast:active{cursor:grabbing}
    #backup-toast svg{flex:none;color:#f59e0b;margin-top:2px}
    #backup-toast strong{display:block;font-weight:600;color:white;margin-bottom:4px}
    #backup-toast p{font-size:12.5px;margin:0;color:#cbd5e1}
    #backup-toast button{background:transparent;border:0;color:#94a3b8;font:22px/1 system-ui;cursor:pointer;padding:2px}
    #backup-toast button:hover,#backup-toast button:focus-visible{color:white}
    body:has(.desktop.shelf-right) #backup-toast{right:min(96px,8vw)}
  `;
  document.head.append(style);
  const toast = document.createElement("aside");
  toast.id = "backup-toast";
  toast.hidden = true;
  toast.setAttribute("role","status");
  toast.innerHTML = `<svg width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="8" rx="2"/><rect x="3" y="12" width="18" height="8" rx="2"/>
    <path stroke-linecap="round" d="M17 8h.01M17 16h.01"/></svg>
    <div><strong>Nightly backup scheduled</strong><p>A-OS source code is scheduled for backup at 11 PM London time. You can keep working.</p></div>
    <button type="button" aria-label="Dismiss backup notice" title="Dismiss">×</button>`;
  document.body.append(toast);
  const key = "aos-backup-dismissed";
  let dismissed, drag;
  try { dismissed = sessionStorage.getItem(key); } catch {}
  const day = () => new Date().toISOString().slice(0,10);
  function check() {
    toast.hidden = time.format(new Date()) !== "23:00" || dismissed === day() ||
      !document.querySelector(".desktop") || !!document.querySelector(".aos-lock-power-screen,.login-modern");
  }
  toast.querySelector("button").onclick = () => {
    dismissed = day();
    try { sessionStorage.setItem(key,dismissed); } catch {}
    check();
  };
  function position(x,y) {
    Object.assign(toast.style, {
      right:"auto",bottom:"auto",
      left:Math.max(0,Math.min(x,innerWidth-toast.offsetWidth))+"px",
      top:Math.max(0,Math.min(y,innerHeight-toast.offsetHeight))+"px"
    });
  }
  toast.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0 || e.target.closest("button")) return;
    const rect = toast.getBoundingClientRect();
    drag = {id:e.pointerId,x:e.clientX-rect.left,y:e.clientY-rect.top};
    toast.setPointerCapture(e.pointerId);
  };
  toast.onpointermove = e => {
    if (drag?.id === e.pointerId) position(e.clientX-drag.x,e.clientY-drag.y);
  };
  toast.onlostpointercapture = () => {drag=null};
  window.addEventListener("resize",()=>{if (!toast.hidden && toast.style.left) position(toast.offsetLeft,toast.offsetTop)});
  document.addEventListener("visibilitychange",check);
  check();
  setInterval(check,1000);
})();
