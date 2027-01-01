(function integratePet() {
  "use strict";
  if (window.AOS_PET) return;
  const ENABLED = "aos-pet-enabled";
  const WIDGETS = "aos-desktop-widgets";
  const WIDGET_INIT = "aos-pet-control-initialized";
  const WIDGET_TYPE = "aos-pet-control";
  const host = document.createElement("div");
  host.id = "aos-pet-desktop";
  host.hidden = true;
  const root = host.attachShadow({mode: "open"});
  root.innerHTML = '<style>' + AOS_PET_STYLES + '</style><div class="pet-surface">' + AOS_PET_MARKUP + '</div>';
  document.body.appendChild(host);
  const style = document.createElement("style");
  style.textContent = AOS_PET_WIDGET_STYLES;
  document.head.appendChild(style);
  const surface = root.querySelector(".pet-surface");
  const disableButton = document.createElement("button");
  disableButton.type = "button";
  disableButton.id = "disable-pet-chat";
  disableButton.className = "icon-button";
  disableButton.title = "Disable pet";
  disableButton.setAttribute("aria-label", "Disable pet");
  disableButton.innerHTML = AOS_PET_DATA.icons.power;
  root.querySelector("#close-chat").before(disableButton);
  let enabled = false;
  let desired = false;
  try { desired = localStorage.getItem(ENABLED) === "true"; } catch (_) {}
  const pet = mountAOSPet(root, {desktop: true});

  function enable() {
    if (window.AOS_SYSTEM_FILES?.intercept("pet")) return;
    desired = true;
    enabled = true;
    surface.classList.add("enabled");
    try { localStorage.setItem(ENABLED, "true"); } catch (_) {}
    // Install once; deleting the widget must not reinstall it on the next launch.
    try { if (localStorage.getItem(WIDGET_INIT) !== "true") addWidget(); } catch (_) {}
    syncWidgets();
    refresh(); pet.open();
  }
  function disable() {
    desired = enabled = false;
    pet.disable();
    surface.classList.remove("enabled");
    try { localStorage.setItem(ENABLED, "false"); } catch (_) {}
    syncWidgets();
  }
  disableButton.addEventListener("click", disable);

  function widgets() {
    try { const list = JSON.parse(localStorage.getItem(WIDGETS) || "[]"); return Array.isArray(list) ? list : []; }
    catch (_) { return []; }
  }
  function addWidget() {
    const list = widgets();
    if (!list.some(widget => widget.type === WIDGET_TYPE)) {
      const layer = document.querySelector("#aos-desktop-widgets-layer");
      const shelf = document.querySelector(".shelf");
      const bottom = shown(shelf) ? shelf.getBoundingClientRect().top : innerHeight;
      list.push({id: "widget-aos-pet-control", type: WIDGET_TYPE, title: "A-OS Pet", width: 230, height: 106,
        x: Math.max(8, (layer?.clientWidth || innerWidth) - 246),
        y: Math.max(8, bottom - (layer?.getBoundingClientRect().top || 0) - 122)});
      try { localStorage.setItem(WIDGETS, JSON.stringify(list)); } catch (_) { return; }
      window.dispatchEvent(new Event("aos-widgets-changed"));
    }
    try { localStorage.setItem(WIDGET_INIT, "true"); } catch (_) {}
    setTimeout(() => {
      window.AOS_WIDGETS?.refresh();
      syncWidgets();
      window.AOS_TASKBAR_STUDIO?.resolveWidgets();
    }, 100);
  }
  function syncWidgets() {
    const records = widgets();
    document.querySelectorAll("#aos-desktop-widgets-layer > [data-aos-widget-id]").forEach(widget => {
      const record = records.find(item => item.id === widget.dataset.aosWidgetId);
      if (record?.type !== WIDGET_TYPE) return;
      const content = widget.querySelector(":scope > .text-xs");
      if (!content) return;
      if (!content.querySelector("[data-aos-pet-toggle]")) {
        content.classList.add("aos-pet-widget-content");
        const open = document.createElement("button");
        open.type = "button"; open.dataset.aosPetOpen = "true";
        open.title = "Open A-OS Pet"; open.setAttribute("aria-label", "Open A-OS Pet");
        open.innerHTML = AOS_PET_DATA.icons.paw;
        open.addEventListener("click", event => { event.stopPropagation(); enable(); });
        const toggle = document.createElement("button");
        toggle.type = "button"; toggle.dataset.aosPetToggle = "true";
        toggle.innerHTML = AOS_PET_DATA.icons.power + '<span></span>';
        toggle.addEventListener("click", event => { event.stopPropagation(); if (enabled) disable(); else enable(); });
        content.append(open, toggle);
      }
      const toggle = content.querySelector("[data-aos-pet-toggle]");
      const label = enabled ? "Disable pet" : "Enable pet";
      if (toggle.textContent !== label) {
        toggle.querySelector("span").textContent = label;
        toggle.title = label;
        toggle.setAttribute("aria-label", label);
      }
    });
    document.querySelectorAll(".aos-widget-hub-card").forEach(card => {
      const grid = card.querySelector(".grid.grid-cols-1");
      if (!grid) return;
      let entry = grid.querySelector("[data-aos-pet-widget-entry]");
      if (!entry) {
        entry = document.createElement("div");
        entry.dataset.aosPetWidgetEntry = "true";
        entry.className = "aos-pet-widget-entry";
        entry.innerHTML = '<strong>A-OS Pet</strong><button type="button" title="Add A-OS Pet widget" aria-label="Add A-OS Pet widget">' + AOS_PET_DATA.icons.plus + '<span>Add widget</span></button>';
        entry.querySelector("button").addEventListener("click", addWidget);
        grid.prepend(entry);
      }
      const query = (card.querySelector('input[placeholder="Search widgets..."]')?.value || "").trim().toLowerCase();
      entry.hidden = Boolean(query && !"a-os pet companion disable enable".includes(query));
      const exists = records.some(widget => widget.type === WIDGET_TYPE);
      const button = entry.querySelector("button");
      button.disabled = exists;
      const label = exists ? "Added" : "Add widget";
      if (button.textContent !== label) button.querySelector("span").textContent = label;
    });
  }
  // Keep desktop selection/drag handlers out of the pet's own controls.
  for (const name of ["pointerdown", "pointerup", "mousedown", "mouseup", "click", "dblclick", "contextmenu", "keydown"]) {
    host.addEventListener(name, event => event.stopPropagation());
  }
  function shown(element) {
    if (!element || element.hidden) return false;
    const bounds = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return bounds.width > 0 && bounds.height > 0 && style.display !== "none" && style.visibility !== "hidden" && style.opacity !== "0";
  }
  function launchers() {
    document.querySelectorAll(".launcher").forEach(launcher => {
      const grid = launcher.querySelector(":scope > h3 + div");
      if (!grid || grid.querySelector("[data-aos-pet-app]")) return;
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.aosPetApp = "true";
      button.dataset.searchAliases = "pet companion penguin a-os ai";
      const icon = document.createElement("span");
      const image = document.createElement("img");
      image.src = AOS_PET_DATA.pets[0].image; image.alt = ""; image.draggable = false;
      icon.appendChild(image); button.append(icon, "A-OS Pet");
      button.addEventListener("click", () => {
        launcher.querySelector("header button")?.click();
        enable();
      });
      grid.appendChild(button);
    });
  }
  function setSpace(name, value) {
    if (host.style.getPropertyValue(name) !== value) host.style.setProperty(name, value);
  }
  function refresh() {
    launchers();
    syncWidgets();
    const desktop = document.querySelector(".desktop");
    const clear = shown(desktop) && document.body.classList.contains("aos-desktop-surface-active");
    if (!clear) pet.setVisible(false);
    if (host.hidden === clear) host.hidden = !clear;
    if (clear) pet.setVisible(true);
    if (!clear) return;
    const shelf = document.querySelector(".shelf");
    const status = document.querySelector(".aos-system-statusbar");
    const bottom = shown(shelf) ? Math.max(16, innerHeight - shelf.getBoundingClientRect().top + 12) : 18;
    const top = shown(status) ? Math.max(12, status.getBoundingClientRect().bottom + 8) : 16;
    setSpace("--pet-bottom", Math.min(bottom, innerHeight * .4) + "px");
    setSpace("--pet-top", top + "px");
    if (desired && !enabled) enable();
  }
  window.AOS_PET = {open: enable, disable, refresh, addWidget, get enabled() { return enabled; }};
  window.addEventListener("aos-widgets-changed", () => setTimeout(syncWidgets, 50));
  window.addEventListener("resize", refresh);
  window.addEventListener("storage", event => {
    if (event.key === ENABLED) { if (event.newValue === "true") enable(); else disable(); }
  });
  window.setInterval(refresh, 400);
  refresh();
})();
