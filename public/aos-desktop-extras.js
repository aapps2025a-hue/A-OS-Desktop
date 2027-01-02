(() => {
  "use strict";
  const profile = () => localStorage.getItem("aos-profile") || "Person";
  const storageKey = () => "aos-center-" + encodeURIComponent(profile());
  let key, state;
  function read() {
    if (key === storageKey()) return state;
    key = storageKey();
    state = { items: [], seen: [], compact: false };
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(saved?.items) && Array.isArray(saved.seen)) state = saved;
    } catch {}
    document.documentElement.classList.toggle("aos-compact-status", !!state.compact);
    return state;
  }
  const subscribers = new Set();
  function subscribe(fn) {
    subscribers.add(fn);
    return () => subscribers.delete(fn);
  }
  function change(patch) {
    state = {...read(), ...patch};
    document.documentElement.classList.toggle("aos-compact-status", !!state.compact);
    try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
    subscribers.forEach(fn => fn());
  }
  function push(app, message, id) {
    if (typeof message !== "string" || !message.trim()) return;
    const {items, seen} = read();
    if (id && seen.includes(id)) return;
    const source = typeof app === "string" && app.trim() ? app.slice(0, 80) : "A-OS";
    const text = message.trim().slice(0, 400);
    const time = Date.now();
    if (items[0]?.source === source && items[0]?.text === text && time - items[0].time < 800) return;
    change({
      items: [{source, text, time, id: id || time + "-" + Math.random()}, ...items].slice(0, 50),
      seen: id ? [id, ...seen].slice(0, 100) : seen
    });
  }
  read();
  window.addEventListener("storage", event => {
    if (event.key !== key && event.key !== "aos-profile") return;
    key = null;
    read();
    subscribers.forEach(fn => fn());
  });
  window.addEventListener("aos-notification", ({detail}) => push(detail?.app, detail?.message));
  function Notifications({React}) {
    const h = React.createElement;
    const {items} = React.useSyncExternalStore(subscribe, read);
    return h("div", {className:"aos-alerts"},
      h("div", {className:"aos-alerts-heading"},
        h("strong", null, "Notifications"),
        items.length ? h("button", {onClick:()=>change({items:[]})}, "Clear all") : h("span", null, "All caught up")),
      items.length > 0 && h("div", {className:"aos-alert-list", role:"log", "aria-label":"Notifications"},
        items.map(item => h("div", {className:"aos-alert-item", key:item.id},
          h("div", null, h("strong", null, item.source),
            h("time", {title:new Date(item.time).toLocaleString()}, new Date(item.time).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})),
            h("p", null, item.text)),
          h("button", {"aria-label":"Dismiss " + item.source + " notification",
            onClick:()=>change({items:read().items.filter(i=>i.id!==item.id)})}, "×")))));
  }
  async function appRestore() {
    const owner = profile();
    const modal = document.createElement("dialog");
    modal.className = "aos-restore";
    modal.setAttribute("aria-label","Restore apps");
    modal.innerHTML = '<div class="aos-restore-head"><h2>Restore apps</h2><button aria-label="Close">×</button></div>' +
      '<p>Choose the previous A-Store version. Save your work first. Open apps will reopen with the older version.</p>' +
      '<div class="aos-restore-list"></div><p role="status">Looking for saved versions…</p>';
    modal.querySelector("button").onclick = () => modal.close();
    modal.onclose = () => modal.remove();
    document.body.append(modal);
    modal.showModal();
    const status = modal.querySelector("[role=status]");
    try {
      const apps = await window.AOS_MARKET.restoreOptions();
      if (owner !== profile()) return modal.close();
      status.textContent = apps.length ? "Automatic updates will skip the version you undo." : "No previous versions yet. A-Store saves a copy when it updates an app.";
      for (const app of apps) {
        const row = document.createElement("div");
        row.className = "aos-restore-row";
        row.innerHTML = '<img alt=""><div><strong></strong><small></small></div><button>Restore</button>';
        row.querySelector("img").src = app.logo;
        row.querySelector("strong").textContent = app.name;
        row.querySelector("small").textContent = app.version + " → " + app.previous;
        const btn = row.querySelector("button");
        btn.setAttribute("aria-label", "Restore " + app.name);
        btn.onclick = async () => {
          if (owner !== profile()) return modal.close();
          if (!confirm("Restore " + app.name + " to " + app.previous + "? Any unsaved changes in this app will be lost.")) return;
          btn.disabled = true;
          try {
            if (await window.AOS_MARKET.restore(app)) {
              row.remove();
              status.textContent = app.name + " restored to " + app.previous + ".";
              push(app.name, status.textContent);
            }
          } catch (e) { status.textContent = e.message; }
          finally { btn.disabled = false; }
        };
        modal.querySelector(".aos-restore-list").append(row);
      }
    } catch (e) { status.textContent = "Could not load saved apps. " + e.message; }
  }
  function CompactStatus({React}) {
    const h = React.createElement;
    const {compact} = React.useSyncExternalStore(subscribe, read);
    return h("label", {className:"aos-option-row"},
      h("span", null, h("strong", null, "Compact Control Center"), h("small", null, "Hide battery and date on the taskbar")),
      h("input", {type:"checkbox", role:"switch", checked:!!compact, onChange:e=>change({compact:e.target.checked})}));
  }
  window.AOS_CENTER = {
    dismiss(id) {
      const {items} = read();
      if (items.some(i => i.id === id)) change({items:items.filter(i => i.id !== id)});
    },
    source: win => Array.from(document.querySelectorAll("iframe")).find(f=>f.contentWindow===win)?.title,
    push,
    panel: React => React.createElement(Notifications, {React}),
    hiddenApps(React, apps, settings, Row) {
      const h = React.createElement;
      const tools = ["deviceoverpowered", "simulator"];
      return h("details", {className:"aos-hidden-apps"},
        h("summary", null, "Hidden apps"),
        h("div", {className:"app-management hidden-services"},
          apps.map(item => h(Row, {
            key:item.id, item, override:settings.appOverrides?.[item.id], manage:settings.manageApp,
            open:tools.includes(item.id) ? () => settings.open(item.id) : null
          }))));
    },
    settings(React, tab) {
      const h = React.createElement;
      if (tab === "Device") return window.AOS_HISTORY?.button(React);
      if (tab === "Apps") return h(React.Fragment, null,
        h("button", {className:"aos-option-row", onClick:appRestore, "aria-label":"Restore"},
          h("span", null, h("strong", null, "Restore"), h("small", null, "Go back to the previous version of an A-Store app")),
          h("span", {"aria-hidden":true}, "→")), h(CompactStatus, {React}));
      if (tab === "Appearance") return h(CompactStatus, {React});
      return null;
    }
  };
})();
