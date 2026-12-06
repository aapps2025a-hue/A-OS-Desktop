(function () {
  "use strict";

  var DOWNLOAD_URL = "https://github.com/aapps2025a-hue/A-OS-Desktop/raw/refs/heads/main/public/downloads/A-OS-for-Windows-Setup.exe";
  var APP_ICON = "./assets/icons/This PC.png";
  var TASKBAR_ID = "aos-windows-apps-taskbar";
  var LAUNCHER_CLASS = "aos-windows-apps-launcher";
  var hostMode = new URLSearchParams(window.location.search).get("aosWindowsHost") === "1";
  var connected = false;
  var hostVersion = "";
  var altCount = 0;
  var lastAltAt = 0;
  var requests = new Map();
  var requestNumber = 0;

  function trustedHostOrigin(origin) {
    return /^http:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?$/.test(String(origin || ""));
  }

  function notify(message) {
    window.dispatchEvent(new CustomEvent("aos-notification", {detail: {message: message}}));
  }

  function closePanel() {
    var panel = document.querySelector(".aos-windows-companion-layer");
    if (panel) panel.remove();
  }

  function requestHost(action) {
    if (!hostMode || window.parent === window) return Promise.reject(new Error("Install and open A-OS for Windows first."));
    requestNumber += 1;
    var requestId = "aos-win-" + Date.now() + "-" + requestNumber;
    return new Promise(function (resolve, reject) {
      var timeout = window.setTimeout(function () {
        requests.delete(requestId);
        reject(new Error("The Windows companion did not answer."));
      }, 190000);
      requests.set(requestId, {resolve: resolve, reject: reject, timeout: timeout});
      window.parent.postMessage({type: "aos-windows:request", action: action, requestId: requestId}, "*");
    });
  }

  function launchWindowsApp(button, status) {
    button.disabled = true;
    status.textContent = "Waiting for the Windows app picker...";
    requestHost("launch").then(function (result) {
      status.textContent = result.launched ? result.launched + " is opening in Windows." : "Windows app opened.";
      notify(status.textContent);
    }).catch(function (error) {
      status.textContent = error.message || String(error);
    }).finally(function () {
      button.disabled = false;
    });
  }

  function showPanel() {
    closePanel();
    var layer = document.createElement("div");
    layer.className = "aos-windows-companion-layer";
    var panel = document.createElement("section");
    panel.className = "aos-windows-companion-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", "A-OS for Windows");

    var header = document.createElement("header");
    header.innerHTML = '<img src="./assets/icons/OS Logo.png" alt=""><span><b>A-OS for Windows</b><small>' + (connected ? "Windows companion connected" : "Native Windows companion") + '</small></span>';
    var close = document.createElement("button");
    close.type = "button";
    close.title = "Close";
    close.setAttribute("aria-label", "Close A-OS for Windows");
    close.innerHTML = '<img src="./assets/icons/Cross.png" alt="">';
    header.appendChild(close);

    var main = document.createElement("main");
    var title = document.createElement("h2");
    title.textContent = connected ? "Run your Windows apps from A-OS" : "Install A-OS as a Windows app";
    var description = document.createElement("p");
    description.textContent = connected
      ? "Choose an installed Windows program. Windows will show its exact name and ask before it opens."
      : "The companion opens A-OS in its own Windows app window and adds a guarded picker for real Windows programs.";
    var features = document.createElement("ul");
    features.innerHTML = "<li>Desktop and Start menu shortcut</li><li>Native .exe and .lnk picker</li><li>Confirmation before every launch</li>";
    var status = document.createElement("p");
    status.className = "aos-windows-companion-status";
    status.textContent = connected ? "Connected" + (hostVersion ? " - host " + hostVersion : "") : "Windows 10 or 11 required";
    main.append(title, description, features, status);

    var footer = document.createElement("footer");
    var cancel = document.createElement("button");
    cancel.type = "button";
    cancel.textContent = "Not now";
    cancel.addEventListener("click", closePanel);
    footer.appendChild(cancel);
    if (connected) {
      var launch = document.createElement("button");
      launch.type = "button";
      launch.dataset.primary = "true";
      launch.textContent = "Choose Windows app";
      launch.addEventListener("click", function () { launchWindowsApp(launch, status); });
      footer.appendChild(launch);
    } else {
      var download = document.createElement("a");
      download.href = DOWNLOAD_URL;
      download.download = "A-OS-for-Windows-Setup.exe";
      download.dataset.primary = "true";
      download.textContent = "Download installer";
      footer.appendChild(download);
    }
    panel.append(header, main, footer);
    layer.appendChild(panel);
    document.body.appendChild(layer);
    close.addEventListener("click", closePanel);
    layer.addEventListener("click", function (event) { if (event.target === layer) closePanel(); });
    (connected ? footer.querySelector('[data-primary="true"]') : close).focus();
  }

  function installTaskbarEntry() {
    var shelf = document.querySelector(".shelf");
    if (!shelf || document.getElementById(TASKBAR_ID)) return;
    var button = document.createElement("button");
    button.id = TASKBAR_ID;
    button.type = "button";
    button.className = "shelf-icon aos-windows-apps-taskbar";
    button.title = "Open Windows apps";
    button.setAttribute("aria-label", "Windows Apps");
    button.innerHTML = '<img src="' + APP_ICON + '" alt="">';
    button.addEventListener("click", showPanel);
    shelf.appendChild(button);
  }

  function installLauncherEntries() {
    document.querySelectorAll(".launcher").forEach(function (launcher) {
      if (launcher.querySelector("." + LAUNCHER_CLASS)) return;
      var grids = Array.from(launcher.children).filter(function (child) {
        return child.tagName === "DIV" && child.querySelector("button");
      });
      var grid = grids[0];
      if (!grid) return;
      var button = document.createElement("button");
      button.type = "button";
      button.className = LAUNCHER_CLASS;
      button.title = "Open an installed Windows program";
      button.setAttribute("aria-label", "Windows Apps");
      button.innerHTML = '<span><img src="' + APP_ICON + '" alt=""></span>Windows Apps';
      button.addEventListener("click", showPanel);
      grid.appendChild(button);
    });
  }

  function installLaunchers() {
    installTaskbarEntry();
    installLauncherEntries();
  }

  window.addEventListener("message", function (event) {
    if (event.source !== window.parent || !trustedHostOrigin(event.origin) || !event.data || typeof event.data !== "object") return;
    if (event.data.type === "aos-windows:host-ready") {
      connected = true;
      hostVersion = String(event.data.version || "");
      return;
    }
    if (event.data.type !== "aos-windows:response") return;
    var pending = requests.get(event.data.requestId);
    if (!pending) return;
    requests.delete(event.data.requestId);
    window.clearTimeout(pending.timeout);
    var result = event.data.result || {};
    if (result.ok) pending.resolve(result);
    else pending.reject(new Error(result.error || "The Windows action was cancelled."));
  });

  window.addEventListener("keydown", function (event) {
    if (event.key !== "Alt" || event.repeat) return;
    var now = Date.now();
    if (now - lastAltAt > 2600) altCount = 0;
    lastAltAt = now;
    altCount += 1;
    event.preventDefault();
    event.stopPropagation();
    if (altCount >= 7) {
      altCount = 0;
      showPanel();
    }
  }, true);

  window.addEventListener("keyup", function (event) {
    if (event.key === "Alt") {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);

  if (hostMode && window.parent !== window) {
    window.parent.postMessage({type: "aos-windows:request", action: "status", requestId: "aos-win-startup"}, "*");
  }

  window.AOS_WINDOWS_COMPANION = {
    show: showPanel,
    launch: function () { return requestHost("launch"); },
    get connected() { return connected; }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", installLaunchers, {once: true});
  else installLaunchers();
  if (typeof MutationObserver === "function") {
    new MutationObserver(installLaunchers).observe(document.documentElement || document.body, {childList: true, subtree: true});
  }
})();
