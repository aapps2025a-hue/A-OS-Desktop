(function () {
  "use strict";

  if (window.AOS_LINUX_APPS) return;

  var TERMINAL_ICON = "./assets/icons/Advanced%20Terminal.png";
  var LINUX_ICON = "./assets/icons/System.png";
  var FALLBACK_ICON = "./assets/icons/Unnamed%20app.png";
  var advancedHistory = [];
  var advancedHistoryIndex = 0;
  var zIndex = 2147481800;

  function nativeRequest(path, body) {
    if (!window.AOS_NATIVE_BRIDGE) return Promise.reject(new Error("Install or boot A-OS to use native Linux applications."));
    return body ? window.AOS_NATIVE_BRIDGE.post(path, body) : window.AOS_NATIVE_BRIDGE.request(path);
  }

  function notify(message) {
    window.dispatchEvent(new CustomEvent("aos-notification", {detail: {message: String(message)}}));
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[character];
    });
  }

  function focusWindow(windowElement) {
    zIndex += 1;
    windowElement.style.zIndex = String(zIndex);
  }

  function makeDraggable(windowElement) {
    var header = windowElement.querySelector(":scope > header");
    if (!header) return;
    var drag = null;
    header.addEventListener("pointerdown", function (event) {
      if (event.button !== 0 || event.target.closest("button") || windowElement.classList.contains("aos-window-fullscreen")) return;
      var bounds = windowElement.getBoundingClientRect();
      drag = {x: event.clientX - bounds.left, y: event.clientY - bounds.top};
      windowElement.style.left = bounds.left + "px";
      windowElement.style.top = bounds.top + "px";
      windowElement.style.transform = "none";
      focusWindow(windowElement);
      header.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    header.addEventListener("pointermove", function (event) {
      if (!drag) return;
      var maxLeft = Math.max(0, window.innerWidth - windowElement.offsetWidth);
      var maxTop = Math.max(0, window.innerHeight - 52);
      windowElement.style.left = Math.max(0, Math.min(maxLeft, event.clientX - drag.x)) + "px";
      windowElement.style.top = Math.max(0, Math.min(maxTop, event.clientY - drag.y)) + "px";
    });
    function stop(event) {
      if (!drag) return;
      drag = null;
      try { header.releasePointerCapture(event.pointerId); } catch (_) {}
    }
    header.addEventListener("pointerup", stop);
    header.addEventListener("pointercancel", stop);
    windowElement.addEventListener("pointerdown", function () { focusWindow(windowElement); });
  }

  function createWindow(id, title, subtitle, icon, className) {
    var existing = document.getElementById(id);
    if (existing) {
      existing.hidden = false;
      focusWindow(existing);
      return {windowElement: existing, created: false};
    }
    var windowElement = document.createElement("section");
    windowElement.id = id;
    windowElement.className = "system-window aos-linux-window " + className;
    windowElement.setAttribute("role", "dialog");
    windowElement.setAttribute("aria-label", title);
    windowElement.innerHTML = '<header><div class="aos-linux-window-title"><img src="' + icon + '" alt=""><span><b>' + escapeHtml(title) + '</b><small>' + escapeHtml(subtitle) + '</small></span></div><div class="window-controls-center"><button type="button" aria-label="Close" title="Close">x</button></div></header>';
    var close = windowElement.querySelector('[aria-label="Close"]');
    close.addEventListener("click", function () { windowElement.remove(); });
    document.body.appendChild(windowElement);
    makeDraggable(windowElement);
    focusWindow(windowElement);
    if (window.AOS_WINDOW_EXPERIENCE && window.AOS_WINDOW_EXPERIENCE.refresh) window.AOS_WINDOW_EXPERIENCE.refresh();
    return {windowElement: windowElement, created: true};
  }

  function appCard(app, launch) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "aos-linux-app-card";
    button.setAttribute("aria-label", "Open " + app.name);
    var icon = document.createElement("img");
    icon.src = app.icon || FALLBACK_ICON;
    icon.alt = "";
    icon.addEventListener("error", function () { if (!icon.src.endsWith("Unnamed%20app.png")) icon.src = FALLBACK_ICON; });
    var copy = document.createElement("span");
    var name = document.createElement("b");
    name.textContent = app.name;
    var comment = document.createElement("small");
    comment.textContent = app.comment || "Linux application";
    copy.append(name, comment);
    button.append(icon, copy);
    button.addEventListener("click", function () { launch(app, button); });
    return button;
  }

  function openLinuxApps() {
    var shell = createWindow("aos-linux-apps-window", "Linux Apps", "Installed applications", LINUX_ICON, "aos-linux-apps-window");
    if (!shell.created) {
      var search = shell.windowElement.querySelector("[data-linux-search]");
      if (search) search.focus();
      return;
    }
    var main = document.createElement("main");
    main.className = "aos-linux-apps-main";
    main.innerHTML = '<div class="aos-linux-apps-toolbar"><label class="aos-linux-apps-search"><input type="search" data-linux-search autocomplete="off" placeholder="Search installed Linux apps"></label><button type="button" data-linux-refresh>Refresh</button></div><div class="aos-linux-app-grid" data-linux-grid></div><div class="aos-linux-apps-status" data-linux-status>Checking installed applications...</div>';
    shell.windowElement.appendChild(main);
    var grid = main.querySelector("[data-linux-grid]");
    var status = main.querySelector("[data-linux-status]");
    var search = main.querySelector("[data-linux-search]");
    var apps = [];

    function render() {
      var needle = search.value.trim().toLowerCase();
      var matches = apps.filter(function (app) {
        return !needle || (app.name + " " + (app.comment || "") + " " + app.id).toLowerCase().indexOf(needle) >= 0;
      });
      grid.replaceChildren();
      if (!matches.length) {
        var empty = document.createElement("p");
        empty.className = "aos-linux-apps-empty";
        empty.textContent = apps.length ? "No installed applications match this search." : "No Linux applications are available.";
        grid.appendChild(empty);
        return;
      }
      matches.forEach(function (app) {
        grid.appendChild(appCard(app, function (selected, button) {
          button.disabled = true;
          status.textContent = "Opening " + selected.name + "...";
          nativeRequest("/__aos/linux/launch", {id: selected.id}).then(function (result) {
            status.textContent = result.message || "Opened " + selected.name + ".";
            notify(status.textContent);
          }).catch(function (error) {
            status.textContent = error.message || String(error);
          }).finally(function () { button.disabled = false; });
        }));
      });
    }

    function load() {
      status.textContent = "Checking installed applications...";
      nativeRequest("/__aos/linux/apps").then(function (result) {
        apps = Array.isArray(result.apps) ? result.apps : [];
        status.textContent = apps.length + " Linux application" + (apps.length === 1 ? "" : "s") + " found.";
        render();
      }).catch(function (error) {
        apps = [];
        status.textContent = error.message || String(error);
        grid.innerHTML = '<p class="aos-linux-apps-empty">Linux applications and their native icons appear here on an installed or live A-OS system.</p>';
      });
    }

    search.addEventListener("input", render);
    main.querySelector("[data-linux-refresh]").addEventListener("click", load);
    load();
    search.focus();
  }

  function appendTerminal(output, text) {
    var value = String(text == null ? "" : text);
    output.textContent += (output.textContent ? "\n" : "") + value;
    output.scrollTop = output.scrollHeight;
  }

  function openAdvancedTerminal() {
    var shell = createWindow("aos-advanced-terminal-window", "Advanced Terminal", "Debian shell and Python tools", TERMINAL_ICON, "aos-advanced-terminal-window");
    if (!shell.created) {
      var currentInput = shell.windowElement.querySelector("[data-advanced-terminal-input]");
      if (currentInput) currentInput.focus();
      return;
    }
    var toolbar = document.createElement("div");
    toolbar.className = "aos-linux-terminal-toolbar";
    toolbar.innerHTML = '<span>Real commands run as the unprivileged A-OS user.</span><button type="button" data-native-terminal>Open full native mode</button>';
    var output = document.createElement("pre");
    output.className = "aos-advanced-terminal-output";
    output.textContent = "A-OS Advanced Terminal 4.0\nDebian shell and Python 3\n" + (window.AOS_NATIVE_BRIDGE ? "Type a command to begin." : "Install or boot A-OS to run native commands.");
    var form = document.createElement("form");
    form.className = "aos-advanced-terminal-form";
    form.innerHTML = '<label for="aos-advanced-terminal-input">aos$</label><input id="aos-advanced-terminal-input" data-advanced-terminal-input autocomplete="off" spellcheck="false" placeholder="python3, ls, pwd, grep..."><button type="submit">Run</button>';
    shell.windowElement.append(toolbar, output, form);
    var input = form.querySelector("input");
    var nativeButton = toolbar.querySelector("[data-native-terminal]");
    nativeButton.disabled = !window.AOS_NATIVE_BRIDGE;
    nativeButton.addEventListener("click", function () {
      nativeButton.disabled = true;
      nativeRequest("/__aos/linux/launch", {id: "aos-advanced-terminal"}).then(function (result) {
        appendTerminal(output, result.message || "Opened full native mode.");
      }).catch(function (error) {
        appendTerminal(output, "Error: " + (error.message || error));
      }).finally(function () { nativeButton.disabled = false; });
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var command = input.value.trim();
      if (!command) return;
      input.value = "";
      advancedHistory.push(command);
      advancedHistoryIndex = advancedHistory.length;
      appendTerminal(output, "aos$ " + command);
      if (command === "clear") {
        output.textContent = "";
        return;
      }
      var cwd = localStorage.getItem("aos-advanced-terminal-cwd") || "/home/aos";
      nativeRequest("/__aos/terminal", {command: command, cwd: cwd}).then(function (result) {
        if (result.cwd) localStorage.setItem("aos-advanced-terminal-cwd", result.cwd);
        if (result.output) appendTerminal(output, result.output);
        if (result.error) appendTerminal(output, result.error);
        if (!result.output && !result.error) appendTerminal(output, result.exitCode === 0 ? "Command completed." : "Command exited with code " + result.exitCode + ".");
      }).catch(function (error) {
        appendTerminal(output, "Error: " + (error.message || error));
      });
    });
    input.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      event.preventDefault();
      if (event.key === "ArrowUp") advancedHistoryIndex = Math.max(0, advancedHistoryIndex - 1);
      else advancedHistoryIndex = Math.min(advancedHistory.length, advancedHistoryIndex + 1);
      input.value = advancedHistory[advancedHistoryIndex] || "";
    });
    input.focus();
  }

  function launcherButton(launcher, key, label, icon, action) {
    if (launcher.querySelector('[data-aos-linux-launcher="' + key + '"]')) return;
    var sample = launcher.querySelector("button");
    if (!sample) return;
    var button = document.createElement("button");
    button.type = "button";
    button.className = sample.className;
    button.dataset.aosLinuxLauncher = key;
    button.title = label;
    button.setAttribute("aria-label", label);
    button.innerHTML = '<img src="' + icon + '" alt=""><span>' + escapeHtml(label) + '</span>';
    button.addEventListener("click", action);
    launcher.appendChild(button);
  }

  function shelfButton(shelf, key, label, icon, action) {
    if (shelf.querySelector('[data-aos-linux-shelf="' + key + '"]')) return;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "shelf-icon aos-linux-shelf-button";
    button.dataset.aosLinuxShelf = key;
    button.title = label;
    button.setAttribute("aria-label", label);
    button.innerHTML = '<img src="' + icon + '" alt="">';
    button.addEventListener("click", action);
    var resizeHandle = shelf.querySelector(":scope > .aos-taskbar-resize-handle");
    shelf.insertBefore(button, resizeHandle || null);
  }

  function installLaunchers() {
    document.querySelectorAll(".launcher").forEach(function (launcher) {
      launcherButton(launcher, "apps", "Linux Apps", LINUX_ICON, openLinuxApps);
      launcherButton(launcher, "terminal", "Advanced Terminal", TERMINAL_ICON, openAdvancedTerminal);
    });
    document.querySelectorAll(".shelf").forEach(function (shelf) {
      shelfButton(shelf, "apps", "Linux Apps", LINUX_ICON, openLinuxApps);
      shelfButton(shelf, "terminal", "Advanced Terminal", TERMINAL_ICON, openAdvancedTerminal);
    });
  }

  function start() {
    installLaunchers();
    new MutationObserver(installLaunchers).observe(document.body, {childList: true, subtree: true});
  }

  window.AOS_LINUX_APPS = {
    open: openLinuxApps,
    openTerminal: openAdvancedTerminal,
    refresh: installLaunchers
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once: true});
  else start();
})();

