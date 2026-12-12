(function () {
  "use strict";

  if (window.AOS_AI_HOME_BRIDGE) return;
  var zIndex = 2147482100;
  var APP_WINDOW_SELECTOR = [
    ".system-window",
    ".astore-app-window",
    ".astore-dev-window",
    ".aos-filedrop-window",
    ".aos-screenshot-window",
    ".aos-ai-chat-window",
    ".aos-ai-file-workspace"
  ].join(",");
  var channel = null;
  try { channel = new BroadcastChannel("aos-ai-home"); } catch (_) {}

  function notify(message) {
    window.dispatchEvent(new CustomEvent("aos-notification", {detail: {message: message}}));
  }

  function appButton(names) {
    names = Array.isArray(names) ? names : [names];
    var buttons = Array.from(document.querySelectorAll("button"));
    return buttons.find(function (button) {
      var label = String(button.getAttribute("aria-label") || button.textContent || "").trim().toLowerCase();
      return names.some(function (name) {
        var wanted = String(name).toLowerCase();
        return label === wanted || label.indexOf(wanted) !== -1;
      });
    }) || null;
  }

  function visible(element) {
    return Boolean(element && element.isConnected && !element.hidden && element.getClientRects().length && getComputedStyle(element).display !== "none");
  }

  function appWindow(names, windowsBeforeOpen) {
    var wanted = (Array.isArray(names) ? names : [names]).map(function (name) { return String(name).toLowerCase(); });
    var windows = Array.from(document.querySelectorAll(APP_WINDOW_SELECTOR)).filter(visible);
    var matches = windows.filter(function (windowElement) {
      var header = windowElement.querySelector(":scope > header, :scope > .astore-window-head");
      var label = String(windowElement.getAttribute("aria-label") || (header && header.textContent) || "").trim().toLowerCase();
      return wanted.some(function (name) { return label.indexOf(name) !== -1; });
    });
    var newWindows = windows.filter(function (windowElement) { return !windowsBeforeOpen.has(windowElement); });
    var candidates = matches.length ? matches : newWindows;
    return candidates[candidates.length - 1] || null;
  }

  function fullscreen(windowElement) {
    if (!windowElement || windowElement.classList.contains("aos-window-fullscreen")) return Boolean(windowElement);
    if (window.AOS_WINDOW_EXPERIENCE && window.AOS_WINDOW_EXPERIENCE.refresh) window.AOS_WINDOW_EXPERIENCE.refresh();
    var controls = Array.from(windowElement.querySelectorAll("button"));
    var button = windowElement.querySelector(".aos-unified-window-fullscreen,[data-window-maximize],[data-fd-maximize]") || controls.find(function (control) {
      var label = String(control.getAttribute("aria-label") || control.title || control.textContent || "").toLowerCase();
      return /maximi[sz]e|fullscreen|full screen|restore/.test(label) || label.trim() === "□";
    });
    if (button) button.click();
    if (!windowElement.classList.contains("aos-window-fullscreen")) windowElement.classList.add("aos-window-fullscreen");
    windowElement.dataset.aosAiFullscreen = "true";
    return true;
  }

  function fullscreenOpenedApp(names, windowsBeforeOpen) {
    var attempts = 0;
    function attempt() {
      var windowElement = appWindow(names, windowsBeforeOpen);
      if (windowElement && fullscreen(windowElement)) return;
      attempts += 1;
      if (attempts < 12) window.setTimeout(attempt, 50);
    }
    window.requestAnimationFrame(attempt);
  }

  function openApp(names) {
    var button = appButton(names);
    if (!button) return false;
    var windowsBeforeOpen = new Set(document.querySelectorAll(APP_WINDOW_SELECTOR));
    button.click();
    fullscreenOpenedApp(names, windowsBeforeOpen);
    return true;
  }

  function run(command, detail) {
    detail = detail || {};
    var ok = false;
    if (command === "open-files") ok = openApp(["Files"]);
    else if (command === "open-settings") ok = openApp(["Settings"]);
    else if (command === "open-terminal") ok = openApp(["Terminal"]);
    else if (command === "open-browser") ok = openApp(["OSInternet", "Internet"]);
    else if (command === "open-store") ok = openApp(["A-Store"]);
    else if (command === "open-filedrop") ok = openApp(["FileDrop", "File Drop"]);
    else if (command === "open-linux-apps") ok = openApp(["Linux Apps"]);
    else if (command === "open-advanced-terminal") ok = openApp(["Advanced Terminal"]);
    else if (command === "web-search") {
      ok = openApp(["OSInternet", "Internet"]);
      window.setTimeout(function () {
        window.dispatchEvent(new CustomEvent("aos-browser-search", {detail: {query: String(detail.query || "")}}));
      }, 250);
    }
    if (ok) {
      var assistantWindow = document.querySelector(".aos-ai-home-window");
      if (assistantWindow) assistantWindow.dataset.minimized = "true";
    } else {
      notify("A-AI could not find that A-OS app.");
    }
    return ok;
  }

  function focus(windowElement) {
    zIndex += 1;
    windowElement.style.zIndex = String(zIndex);
    windowElement.dataset.minimized = "false";
  }

  function makeDraggable(windowElement, handle) {
    handle.addEventListener("pointerdown", function (event) {
      if (event.button !== 0 || event.target.closest("button") || windowElement.dataset.maximized === "true") return;
      var bounds = windowElement.getBoundingClientRect();
      var offsetX = event.clientX - bounds.left;
      var offsetY = event.clientY - bounds.top;
      handle.setPointerCapture(event.pointerId);
      focus(windowElement);
      function move(moveEvent) {
        var left = Math.max(0, Math.min(window.innerWidth - windowElement.offsetWidth, moveEvent.clientX - offsetX));
        var top = Math.max(28, Math.min(window.innerHeight - 120, moveEvent.clientY - offsetY));
        windowElement.style.inset = "auto";
        windowElement.style.left = left + "px";
        windowElement.style.top = top + "px";
        windowElement.style.width = bounds.width + "px";
        windowElement.style.height = bounds.height + "px";
      }
      function stop(stopEvent) {
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", stop);
        handle.removeEventListener("pointercancel", stop);
        try { handle.releasePointerCapture(stopEvent.pointerId); } catch (_) {}
      }
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", stop);
      handle.addEventListener("pointercancel", stop);
      event.preventDefault();
    });
  }

  function closeWindow(windowElement) {
    windowElement.dataset.closing = "true";
    window.setTimeout(function () { windowElement.remove(); }, 160);
  }

  function open() {
    var existing = document.querySelector(".aos-ai-home-window");
    if (existing) {
      focus(existing);
      return existing;
    }
    var desktop = document.querySelector(".desktop") || document.body;
    var section = document.createElement("section");
    section.className = "aos-ai-home-window";
    section.setAttribute("role", "dialog");
    section.setAttribute("aria-label", "A-AI Home assistant");
    var header = document.createElement("header");
    var identity = document.createElement("div");
    identity.innerHTML = '<img src="./assets/icons/AI Services (Hidden App).png" alt=""><span><b>A-AI Home</b><small>Voice assistant for A-OS</small></span>';
    var controls = document.createElement("div");
    var minimize = document.createElement("button");
    minimize.type = "button";
    minimize.title = "Minimize";
    minimize.setAttribute("aria-label", "Minimize A-AI Home");
    minimize.innerHTML = '<img src="./assets/icons/Less.png" alt="">';
    var maximize = document.createElement("button");
    maximize.type = "button";
    maximize.title = "Full screen";
    maximize.setAttribute("aria-label", "Toggle full screen A-AI Home");
    maximize.innerHTML = '<img src="./assets/icons/More.png" alt="">';
    var close = document.createElement("button");
    close.type = "button";
    close.title = "Close";
    close.setAttribute("aria-label", "Close A-AI Home");
    close.innerHTML = '<img src="./assets/icons/Cross.png" alt="">';
    controls.append(minimize, maximize, close);
    header.append(identity, controls);
    var frame = document.createElement("iframe");
    frame.src = "./a-os-ai.html?embed=1";
    frame.title = "A-AI Home";
    frame.allow = "microphone; clipboard-read; clipboard-write";
    section.append(header, frame);
    desktop.appendChild(section);
    makeDraggable(section, header);
    section.addEventListener("pointerdown", function () { focus(section); });
    minimize.addEventListener("click", function () { section.dataset.minimized = "true"; });
    maximize.addEventListener("click", function () {
      section.dataset.maximized = section.dataset.maximized === "true" ? "false" : "true";
      section.removeAttribute("style");
      focus(section);
    });
    close.addEventListener("click", function () { closeWindow(section); });
    focus(section);
    return section;
  }

  function interceptShortcut(event) {
    var target = event.target.closest && event.target.closest('[aria-label="AI shortcut"]');
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    if (typeof event.stopImmediatePropagation === "function") event.stopImmediatePropagation();
    open();
  }

  function handleMessage(message) {
    if (!message || message.source !== "aos-ai-home" || message.type !== "command") return;
    run(message.command, message.detail);
  }

  document.addEventListener("click", interceptShortcut, true);
  window.addEventListener("message", function (event) {
    if (event.origin !== window.location.origin) return;
    handleMessage(event.data);
  });
  window.addEventListener("storage", function (event) {
    if (event.key !== "aos-ai-home-command" || !event.newValue) return;
    try { handleMessage(JSON.parse(event.newValue)); } catch (_) {}
  });
  if (channel) channel.addEventListener("message", function (event) { handleMessage(event.data); });

  window.AOS_AI_HOME_BRIDGE = {open: open, run: run};
})();
