(function () {
  "use strict";

  if (window.AOS_FONT_SETTINGS) return;

  var STORAGE_KEY = "aos-ui-font-family";
  var DEFAULT_FONT = "poppins";
  var scanQueued = false;
  var fontOptions = [
    {id: "poppins", label: "Poppins", family: '"Poppins", "Segoe UI", Arial, sans-serif'},
    {id: "classic", label: "Classic A-OS", family: '"TT Norms Pro", "TT Norms", Inter, "Segoe UI", Arial, sans-serif'},
    {id: "nunito", label: "Nunito", family: '"Nunito", "Segoe UI", Arial, sans-serif'},
    {id: "raleway", label: "Raleway", family: '"Raleway", "Segoe UI", Arial, sans-serif'},
    {id: "jost", label: "Jost", family: '"Jost", "Segoe UI", Arial, sans-serif'},
    {id: "playwrite", label: "Playwrite England Joined", family: '"Playwrite GB J", cursive'},
    {id: "google-sans", label: "Google Sans", family: '"Google Sans Flex", "Google Sans", "Segoe UI", Arial, sans-serif'},
    {id: "ibm-plex-mono", label: "IBM Plex Mono", family: '"IBM Plex Mono", "Cascadia Mono", Consolas, monospace'},
    {id: "old-times-roman", label: "Old Times Roman", family: '"Times New Roman", Times, serif'}
  ];

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }

  function optionById(id) {
    return fontOptions.find(function (option) { return option.id === id; });
  }

  function queryFont() {
    var value = String(new URLSearchParams(window.location.search).get("font") || "").toLowerCase();
    return optionById(value) ? value : "";
  }

  function selectedFontId() {
    var preview = queryFont();
    if (preview) return preview;
    var saved = safeGet(STORAGE_KEY);
    return optionById(saved) ? saved : DEFAULT_FONT;
  }

  function loadFonts() {
    if (document.getElementById("aos-font-library")) return;
    var preconnect = document.createElement("link");
    preconnect.rel = "preconnect";
    preconnect.href = "https://fonts.gstatic.com";
    preconnect.crossOrigin = "anonymous";
    document.head.appendChild(preconnect);

    var font = document.createElement("link");
    font.id = "aos-font-library";
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Google+Sans+Flex&family=IBM+Plex+Mono:wght@400;500;600;700&family=Jost:wght@400;500;600;700;800&family=Nunito:wght@400;500;600;700;800&family=Playwrite+GB+J:wght@100..400&family=Poppins:wght@400;500;600;700;800&family=Raleway:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(font);
  }

  function applyFont(id, persist) {
    var option = optionById(id) || optionById(DEFAULT_FONT);
    document.documentElement.dataset.aosFont = option.id;
    document.documentElement.style.setProperty("--aos-selected-font", option.family);
    document.documentElement.classList.remove("aos-font-poppins-preview", "aos-font-nunito-preview");
    if (persist) safeSet(STORAGE_KEY, option.id);
    document.querySelectorAll("[data-aos-font-setting]").forEach(function (select) {
      select.value = option.id;
    });
    document.querySelectorAll("[data-aos-font-sample]").forEach(function (sample) {
      sample.style.fontFamily = option.family;
      sample.textContent = option.label + " - A-OS 4.1";
    });
    window.dispatchEvent(new CustomEvent("aos-font-changed", {detail: {id: option.id, label: option.label}}));
    return option;
  }

  function clearFontQuery() {
    var url = new URL(window.location.href);
    if (!url.searchParams.has("font")) return;
    url.searchParams.delete("font");
    history.replaceState(history.state, "", url.pathname + url.search + url.hash);
  }

  function makeSettingsControl(main) {
    if (main.querySelector(".aos-font-setting")) return;
    var section = document.createElement("section");
    section.className = "aos-font-setting";

    var copy = document.createElement("div");
    copy.className = "aos-font-setting-copy";
    copy.innerHTML = '<span class="aos-font-setting-icon" aria-hidden="true">Aa</span><span><strong>Main font</strong><small>Choose the typeface used across A-OS</small></span>';

    var controls = document.createElement("div");
    controls.className = "aos-font-setting-controls";
    var select = document.createElement("select");
    select.dataset.aosFontSetting = "true";
    select.setAttribute("aria-label", "A-OS main font");
    fontOptions.forEach(function (option) {
      var item = document.createElement("option");
      item.value = option.id;
      item.textContent = option.label + (option.id === DEFAULT_FONT ? " (Default)" : "");
      select.appendChild(item);
    });
    select.value = selectedFontId();
    select.addEventListener("change", function () {
      clearFontQuery();
      var option = applyFont(select.value, true);
      window.dispatchEvent(new CustomEvent("aos-show-toast", {detail: {text: option.label + " is now the A-OS font"}}));
    });
    var sample = document.createElement("span");
    sample.className = "aos-font-setting-sample";
    sample.dataset.aosFontSample = "true";
    controls.append(select, sample);
    section.append(copy, controls);

    var widgetSetting = main.querySelector(".aos-widgets-hub-setting");
    var appearanceActions = main.querySelector(".appearance-actions");
    if (widgetSetting) widgetSetting.insertAdjacentElement("afterend", section);
    else if (appearanceActions) appearanceActions.insertAdjacentElement("afterend", section);
    else main.appendChild(section);
    applyFont(selectedFontId(), false);
  }

  function enhanceSettings() {
    document.querySelectorAll(".system-window").forEach(function (windowElement) {
      var heading = Array.from(windowElement.querySelectorAll("h1")).find(function (candidate) {
        return candidate.textContent.trim() === "Appearance";
      });
      if (heading && heading.parentElement) makeSettingsControl(heading.parentElement);
    });
  }

  function scan() {
    scanQueued = false;
    enhanceSettings();
  }

  function scheduleScan() {
    if (scanQueued) return;
    scanQueued = true;
    window.requestAnimationFrame(scan);
  }

  loadFonts();
  applyFont(selectedFontId(), false);
  new MutationObserver(scheduleScan).observe(document.documentElement, {childList: true, subtree: true});
  document.addEventListener("click", scheduleScan, true);
  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY) applyFont(selectedFontId(), false);
  });
  scheduleScan();

  window.AOS_FONT_SETTINGS = {
    defaultFont: DEFAULT_FONT,
    options: fontOptions.slice(),
    get: selectedFontId,
    set: function (id) {
      clearFontQuery();
      return applyFont(id, true);
    },
    refresh: scan
  };
})();
