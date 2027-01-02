(function () {
  "use strict";

  if (window.AOS_DESKTOP_HUB) return;

  var HUB_SETTING_KEY = "aos-show-widgets-hub";
  var scanQueued = false;

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }

  function hubEnabled() {
    return safeGet(HUB_SETTING_KEY) !== "false";
  }

  function visible(element) {
    if (!(element instanceof HTMLElement) || element.hidden) return false;
    var style = getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return false;
    var bounds = element.getBoundingClientRect();
    return bounds.width > 2 && bounds.height > 2;
  }

  function widgets() {
    try {
      var list = JSON.parse(safeGet("aos-desktop-widgets") || "[]");
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }

  function desktopIsClear() {
    var desktop = document.querySelector(".desktop");
    if (!visible(desktop)) return false;
    var blockers = document.querySelectorAll([
      ".system-window",
      ".launcher",
      ".quick",
      ".sparkle-embed",
      ".aos-sys-search",
      ".aos-widget-hub-overlay"
    ].join(","));
    return !Array.from(blockers).some(function (element) {
      return !element.closest("#aos-desktop-widgets-layer") && visible(element);
    });
  }

  function applyDesktopState() {
    var active = desktopIsClear();
    document.body.classList.toggle("aos-desktop-surface-active", active);
    document.querySelectorAll(".desktop").forEach(function (desktop) {
      desktop.classList.toggle("aos-desktop-surface-active", active);
    });
  }

  function applyHubSetting() {
    var enabled = hubEnabled();
    document.body.classList.toggle("aos-widget-hub-disabled", !enabled);
    document.querySelectorAll(".aos-widget-launcher, .aos-concept-widget-rail").forEach(function (control) {
      control.hidden = !enabled;
      if (!enabled && control.matches(".aos-concept-widget-rail")) control.dataset.open = "false";
    });
    document.querySelectorAll("[data-aos-widgets-hub-setting]").forEach(function (input) {
      input.checked = enabled;
    });
  }

  function makeSettingsControl(main) {
    if (main.querySelector(".aos-widgets-hub-setting")) return;
    var section = document.createElement("section");
    section.className = "aos-widgets-hub-setting";
    section.innerHTML = [
      "<div>",
      "  <span class=\"aos-widgets-setting-icon\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i></span>",
      "  <span><strong>Desktop Widgets Hub</strong><small>Show its compact button only on the desktop</small></span>",
      "</div>",
      "<label class=\"aos-settings-switch\">",
      "  <input type=\"checkbox\" data-aos-widgets-hub-setting aria-label=\"Show Desktop Widgets Hub button\">",
      "  <span aria-hidden=\"true\"></span>",
      "</label>"
    ].join("");
    var input = section.querySelector("input");
    input.checked = hubEnabled();
    input.addEventListener("change", function () {
      safeSet(HUB_SETTING_KEY, String(input.checked));
      applyHubSetting();
      window.dispatchEvent(new CustomEvent("aos-show-toast", {detail: {
        text: input.checked ? "Desktop Widgets Hub button is visible" : "Desktop Widgets Hub button is hidden"
      }}));
    });
    var appearanceActions = main.querySelector(".appearance-actions");
    if (appearanceActions) appearanceActions.insertAdjacentElement("afterend", section);
    else main.appendChild(section);
  }

  function enhanceSettings() {
    document.querySelectorAll(".system-window").forEach(function (windowElement) {
      var heading = Array.from(windowElement.querySelectorAll("h1")).find(function (candidate) {
        return candidate.textContent.trim() === "Appearance";
      });
      if (heading && heading.parentElement) makeSettingsControl(heading.parentElement);
    });
  }

  function enhanceWidgetHub() {
    Array.from(document.querySelectorAll("h2")).forEach(function (heading) {
      if (heading.textContent.trim() !== "Desktop Widgets Hub") return;
      var header = heading.parentElement && heading.parentElement.parentElement;
      var card = header && header.parentElement;
      var overlay = card && card.parentElement;
      if (!card || !overlay) return;
      overlay.classList.add("aos-widget-hub-overlay");
      card.classList.add("aos-widget-hub-card");
      var search = card.querySelector('input[placeholder="Search widgets..."]');
      if (search) search.setAttribute("aria-label", "Search desktop widgets");
      var summary = card.querySelector(".aos-widget-hub-summary");
      if (!summary) {
        summary = document.createElement("div");
        summary.className = "aos-widget-hub-summary";
        summary.innerHTML = "<strong></strong><span>Widgets stay out of the way while an app is open.</span>";
        header.insertAdjacentElement("afterend", summary);
      }
      var count = widgets().length;
      if (summary.dataset.widgetCount !== String(count)) {
        summary.dataset.widgetCount = String(count);
        summary.querySelector("strong").textContent = count + " on desktop";
      }
    });
  }

  function openSystemSearch(launcher) {
    var close = launcher.querySelector("header button");
    if (close) close.click();
    window.setTimeout(function () {
      var searchButton = document.querySelector(".search-pill");
      if (searchButton) searchButton.click();
      else document.dispatchEvent(new KeyboardEvent("keydown", {key: " ", code: "Space", ctrlKey: true, bubbles: true}));
    }, 0);
  }

  function appButtons(launcher) {
    return Array.from(launcher.querySelectorAll(":scope > h3 + div > button"));
  }

  var packageRevision = 0;
  function refreshPackages() {
    packageRevision++;
    requestAnimationFrame(enhanceAppCenters);
  }
  ["aos-files-change","aos-runner-installed","astore-installed-change"].forEach(function (name) {
    window.addEventListener(name, refreshPackages);
  });
  function syncPackages(launcher, grid) {
    if (!window.AOS_CMD_RUNNER?.appEntries || grid.packageRevision === packageRevision) return;
    grid.packageRevision = packageRevision;
    grid.querySelectorAll("[data-aos-package]").forEach(function (el) { el.remove(); });
    var byName = new Map(appButtons(launcher).map(function (btn) {
      return [btn.textContent.trim().toLowerCase(), btn];
    }));
    window.AOS_CMD_RUNNER.appEntries().forEach(function (entry) {
      var key = entry.name.trim().toLowerCase();
      if (entry.detail === "A-OS app" && (entry.aliases.includes("pet") || entry.aliases.includes("family"))) return;
      var button = byName.get(key);
      if (!button || ["Uploaded app", "App folder", "A-OS Files"].includes(entry.detail)) {
        button = document.createElement("button");
        button.type = "button";
        button.dataset.aosPackage = "true";
        var image = document.createElement("img");
        image.alt = "";
        image.src = entry.icon;
        var wrap = document.createElement("span");
        wrap.appendChild(image);
        button.append(wrap, entry.name);
        button.onclick = function () {
          launcher.querySelector("header button")?.click();
          entry.action();
        };
        grid.appendChild(button);
        byName.set(key, button);
      }
      button.dataset.searchAliases = [entry.name + ".app"].concat(entry.aliases).join(" ");
    });
  }

  function filterApps(launcher) {
    var input = launcher.querySelector('input[placeholder="Search apps"]');
    if (!input) return;
    var query = input.value.trim().toLocaleLowerCase();
    var matches = 0;
    appButtons(launcher).forEach(function (button) {
      var haystack = (button.textContent.trim() + ".app " + (button.dataset.searchAliases || "")).toLocaleLowerCase();
      var show = !query || haystack.indexOf(query) !== -1;
      if (button.hidden === show) button.hidden = !show;
      if (show) matches += 1;
    });
    var empty = launcher.querySelector(".aos-app-center-empty");
    if (empty) {
      if (empty.hidden !== (matches !== 0)) empty.hidden = matches !== 0;
      var message = query ? 'No apps match "' + input.value.trim() + '".' : "No apps are available.";
      if (empty.textContent !== message) empty.textContent = message;
    }
    var count = launcher.querySelector("[data-app-center-count]");
    var label = matches + (matches === 1 ? " app" : " apps");
    if (count && count.textContent !== label) count.textContent = label;
  }

  function enhanceAppCenter(launcher) {
    if (!(launcher instanceof HTMLElement)) return;
    launcher.classList.add("aos-app-center");
    var input = launcher.querySelector('input[placeholder="Search apps"]');
    var heading = launcher.querySelector(":scope > h3");
    var grid = launcher.querySelector(":scope > h3 + div");
    if (!input || !heading || !grid) return;

    input.setAttribute("aria-label", "Search apps");
    if (!heading.querySelector("[data-app-center-count]")) {
      var count = document.createElement("span");
      count.dataset.appCenterCount = "true";
      heading.appendChild(count);
    }
    if (!grid.querySelector("[data-aos-system-search-app]")) {
      var searchApp = document.createElement("button");
      searchApp.type = "button";
      searchApp.draggable = true;
      searchApp.dataset.aosSystemSearchApp = "true";
      searchApp.dataset.searchAliases = "sys search find files wikipedia local search";
      searchApp.innerHTML = '<span data-symbol="SY"><img src="./assets/icons/Search.svg" alt=""></span>System Search';
      searchApp.addEventListener("click", function () { openSystemSearch(launcher); });
      grid.prepend(searchApp);
    }
    if (!launcher.querySelector(".aos-app-center-empty")) {
      var empty = document.createElement("p");
      empty.className = "aos-app-center-empty";
      empty.hidden = true;
      grid.insertAdjacentElement("afterend", empty);
    }
    if (input.dataset.aosAppSearchReady !== "true") {
      input.dataset.aosAppSearchReady = "true";
      input.addEventListener("input", function () { filterApps(launcher); });
      input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          var first = appButtons(launcher).find(function (button) { return !button.hidden; });
          if (first) {
            event.preventDefault();
            first.click();
          }
        } else if (event.key === "Escape" && input.value) {
          event.preventDefault();
          input.value = "";
          input.dispatchEvent(new Event("input", {bubbles: true}));
        }
      });
    }
    syncPackages(launcher, grid);
    filterApps(launcher);
  }

  function enhanceAppCenters() {
    document.querySelectorAll(".launcher").forEach(enhanceAppCenter);
  }

  function scan() {
    scanQueued = false;
    enhanceSettings();
    enhanceWidgetHub();
    enhanceAppCenters();
    applyHubSetting();
    applyDesktopState();
  }

  function scheduleScan() {
    if (scanQueued) return;
    scanQueued = true;
    window.requestAnimationFrame(scan);
  }

  new MutationObserver(scheduleScan).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class", "hidden", "style"]
  });
  window.addEventListener("aos-widgets-changed", scheduleScan);
  window.addEventListener("storage", function (event) {
    if (event.key === HUB_SETTING_KEY) scheduleScan();
  });
  document.addEventListener("click", scheduleScan, true);
  window.addEventListener("resize", scheduleScan);
  scheduleScan();

  window.AOS_DESKTOP_HUB = {
    settingKey: HUB_SETTING_KEY,
    refresh: scan,
    setVisible: function (enabled) {
      safeSet(HUB_SETTING_KEY, String(Boolean(enabled)));
      scan();
    }
  };
})();
