(() => {
  "use strict";
  if (new URLSearchParams(location.search).get("aosLiveIso") === "1" || window.AOS_NATIVE_BRIDGE) return;
  const current = document.currentScript.dataset.build || "latest";
  const latest = {id:"latest", title:"Latest version", date:"Current web edition"};
  const versions = [latest, ...(window.AOS_RELEASES || []).slice(0, 10)];
  const storageKey = "aos-selected-web-build";
  const url = id => new URL(id === "latest" ? "./a-os.html?current=1" : "./aos-builds/" + id + ".html", document.baseURI);
  // Only redirect the main desktop. A guest, embedded app or recovery page
  // should never change the selected build. ?current=1 is an escape hatch.
  if (self === top && current === "latest") {
    try {
      const saved = localStorage.getItem(storageKey);
      if (new URLSearchParams(location.search).get("current") === "1") {
        localStorage.removeItem(storageKey);
        const clean = new URL(location.href);
        clean.searchParams.delete("current");
        history.replaceState(null, "", clean);
      } else if (saved && saved !== current && versions.some(v=>v.id === saved)) {
        location.replace(url(saved));
        return;
      }
    } catch {}
  }
  function show() {
    if (document.querySelector(".aos-restore[open]")) return;
    const modal = document.createElement("dialog");
    modal.className = "aos-restore";
    modal.setAttribute("aria-label", "Update");
    modal.innerHTML = '<div class="aos-restore-head"><h2>Update</h2><button aria-label="Close">×</button></div>' +
      '<p>Choose an A-OS web build. Save your work before restarting. Older builds may lack features or have trouble opening newer apps and files.</p>' +
      '<div class="aos-restore-list"></div><p role="status"></p>' +
      '<div class="aos-restore-actions"><button>Cancel</button><button disabled>Restart &amp; restore</button></div>';
    const status = modal.querySelector("[role=status]");
    const submit = modal.querySelector(".aos-restore-actions button:last-child");
    let selected = null;
    modal.onclose = () => modal.remove();
    modal.querySelector(".aos-restore-head button").onclick = modal.querySelector(".aos-restore-actions button").onclick = () => modal.close();
    versions.forEach(v => {
      const row = document.createElement("label");
      row.className = "aos-restore-row";
      row.innerHTML = '<input type="radio" name="build"><div><strong></strong><small></small></div>';
      const radio = row.querySelector("input");
      radio.checked = current === v.id;
      radio.value = v.id;
      row.querySelector("strong").textContent = v.title + (radio.checked ? " · In use" : "");
      row.querySelector("small").textContent = v.id === "latest" ? v.date : v.date + " · Build " + v.id;
      radio.onchange = () => {
        selected = v;
        status.textContent = "";
        submit.disabled = current === v.id;
        submit.textContent = v.id === "latest" ? "Restart & update" : "Restart & restore";
      };
      modal.querySelector(".aos-restore-list").append(row);
    });
    submit.onclick = async () => {
      if (!selected || selected.id === current || self !== top) return;
      const target = url(selected.id);
      const lock = disabled => modal.querySelectorAll("input,.aos-restore-actions button:last-child").forEach(el => el.disabled = disabled);
      lock(true);
      status.textContent = "Checking the selected build…";
      try {
        if (location.protocol !== "file:") {
          const paths = [target];
          if (selected.bundle) paths.push(new URL("./aos-builds/files/" + selected.bundle, document.baseURI));
          await Promise.all(paths.map(async (path, index) => {
            const res = await fetch(path,{cache:"no-cache",signal:AbortSignal.timeout(12000)});
            if (!res.ok) throw Error();
            const source = await res.text();
            if (index ? !source.includes("AOS_HISTORY") : !source.includes("aos-history.js")) throw Error();
          }));
        }
        if (!modal.open) return;
        if (selected.id === "latest") localStorage.removeItem(storageKey);
        else localStorage.setItem(storageKey, selected.id);
        status.textContent = "Restarting A-OS…";
        location.replace(target);
      } catch {
        lock(false);
        status.textContent = "Couldn’t load this build. Check your connection and try again.";
      }
    };
    document.body.append(modal);
    modal.showModal();
  }
  window.AOS_HISTORY = {
    current,
    button(React) {
      if (self !== top || versions.length === 1) return null;
      const h = React.createElement;
      return h("button", {className:"aos-option-row","aria-label":"Update",onClick:show},
        h("span", null, h("strong", null, "Update"), h("small", null, current === "latest"
          ? "Restore a previous version of A-OS" : "Build " + current + " · Return to the latest version")),
        h("span", {"aria-hidden":true}, "→"));
    }
  };
  if (current !== "latest" && self === top) {
    document.addEventListener("DOMContentLoaded", () => {
      const button = document.createElement("button");
      button.className = "aos-restore-return";
      button.textContent = "Build " + current + " · Switch version";
      button.onclick = show;
      document.body.append(button);
    });
  }
})();
