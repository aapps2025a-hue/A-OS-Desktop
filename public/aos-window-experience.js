(function () {
  "use strict";

  if (window.AOS_WINDOW_EXPERIENCE) return;

  var WINDOW_SELECTOR = [
    ".system-window",
    ".astore-app-window",
    ".astore-dev-window",
    ".aos-filedrop-window",
    ".aos-screenshot-window",
    ".aos-ai-chat-window",
    ".aos-ai-file-workspace"
  ].join(",");
  var HEADER_SELECTOR = ":scope > header, :scope > .astore-window-head";
  var CONTROL_SELECTOR = ".window-controls-center,.astore-window-controls,.aos-filedrop-controls,.aos-screenshot-controls,.aos-unified-window-controls";
  var FULLSCREEN_SELECTOR = WINDOW_SELECTOR.split(",").map(function (selector) { return selector + ".aos-window-fullscreen"; }).join(",");
  var replaying = new WeakSet();
  var visibility = new WeakMap();
  var scanQueued = false;
  var lastShortcutAt = 0;

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function visible(element) {
    return Boolean(element && element.isConnected && !element.hidden && element.getClientRects().length && getComputedStyle(element).display !== "none");
  }

  function labelFor(button) {
    var value = (button.getAttribute("aria-label") || button.title || button.textContent || "").toLowerCase();
    if (/close|dismiss/.test(value) || button.classList.contains("astore-close")) return "close";
    if (/minimi[sz]e/.test(value) || value.trim() === "-") return "minimize";
    if (/maximi[sz]e|fullscreen|full screen|restore/.test(value) || value.trim() === "□") return "fullscreen";
    return "";
  }

  function buttonFor(kind) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "aos-unified-window-button aos-unified-window-" + kind;
    button.dataset.aosUnifiedControl = kind;
    button.setAttribute("aria-label", kind === "fullscreen" ? "Fullscreen" : "Minimize");
    button.title = kind === "fullscreen" ? "Fullscreen" : "Minimize";
    button.textContent = kind === "fullscreen" ? "□" : "−";
    return button;
  }

  function animateOpen(windowElement) {
    if (!visible(windowElement) || reducedMotion()) return;
    windowElement.classList.remove("aos-window-opening");
    void windowElement.offsetWidth;
    windowElement.classList.add("aos-window-opening");
    window.setTimeout(function () { windowElement.classList.remove("aos-window-opening"); }, 300);
  }

  function controlContainer(windowElement, header) {
    var controls = header.querySelector(CONTROL_SELECTOR);
    if (controls) return controls;
    controls = document.createElement("nav");
    controls.className = "aos-unified-window-controls";
    controls.setAttribute("aria-label", "Window controls");
    var directClose = Array.from(header.children).find(function (child) {
      return child instanceof HTMLButtonElement && labelFor(child) === "close";
    });
    if (directClose) controls.appendChild(directClose);
    header.appendChild(controls);
    return controls;
  }

  function enhanceWindow(windowElement, initial) {
    if (!(windowElement instanceof Element)) return;
    var header = windowElement.querySelector(HEADER_SELECTOR);
    if (!header) return;
    header.classList.add("aos-unified-titlebar");
    var controls = controlContainer(windowElement, header);
    controls.classList.add("aos-unified-window-controls");
    var buttons = Array.from(controls.querySelectorAll("button"));
    var minimize = buttons.find(function (button) { return labelFor(button) === "minimize"; });
    var fullscreen = buttons.find(function (button) { return labelFor(button) === "fullscreen"; });
    var close = buttons.find(function (button) { return labelFor(button) === "close"; });
    if (!minimize) {
      minimize = buttonFor("minimize");
      controls.insertBefore(minimize, controls.firstChild);
    }
    if (!fullscreen) {
      fullscreen = buttonFor("fullscreen");
      controls.insertBefore(fullscreen, close || null);
    }
    if (close) close.classList.add("aos-unified-window-close");
    minimize.classList.add("aos-unified-window-minimize");
    fullscreen.classList.add("aos-unified-window-fullscreen");
    windowElement.dataset.aosWindowExperience = "true";
    var now = visible(windowElement);
    var before = visibility.get(windowElement);
    visibility.set(windowElement, now);
    if (now && !initial && before !== true) animateOpen(windowElement);
  }

  function scan(initial) {
    scanQueued = false;
    document.querySelectorAll(WINDOW_SELECTOR).forEach(function (windowElement) { enhanceWindow(windowElement, initial); });
  }

  function queueScan() {
    if (scanQueued) return;
    scanQueued = true;
    requestAnimationFrame(function () { scan(false); });
  }

  function windowForControl(button) {
    return button && button.closest(WINDOW_SELECTOR);
  }

  function toggleFullscreen(windowElement, button) {
    var entering = !windowElement.classList.contains("aos-window-fullscreen");
    windowElement.classList.toggle("aos-window-fullscreen", entering);
    button.setAttribute("aria-label", entering ? "Restore window" : "Fullscreen");
    button.title = entering ? "Restore window" : "Fullscreen";
    if (button.dataset.aosUnifiedControl) button.textContent = entering ? "❐" : "□";
    windowElement.classList.add("aos-window-mode-shift");
    window.setTimeout(function () { windowElement.classList.remove("aos-window-mode-shift"); }, 260);
  }

  function delayedNativeAction(event, button, windowElement, className, delay) {
    if (replaying.has(button) || reducedMotion()) {
      replaying.delete(button);
      return false;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    windowElement.classList.add(className);
    window.setTimeout(function () {
      replaying.add(button);
      button.click();
      window.setTimeout(function () { windowElement.classList.remove(className); }, 30);
    }, delay);
    return true;
  }

  function handleControl(event) {
    var button = event.target && event.target.closest && event.target.closest("button");
    if (!button || !button.closest(CONTROL_SELECTOR)) return;
    var windowElement = windowForControl(button);
    if (!windowElement) return;
    var kind = button.dataset.aosUnifiedControl || labelFor(button);
    if (kind === "fullscreen") {
      event.preventDefault();
      event.stopImmediatePropagation();
      toggleFullscreen(windowElement, button);
      return;
    }
    if (kind === "minimize" && button.dataset.aosUnifiedControl) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (reducedMotion()) windowElement.hidden = true;
      else {
        windowElement.classList.add("aos-window-minimizing");
        window.setTimeout(function () {
          windowElement.hidden = true;
          windowElement.classList.remove("aos-window-minimizing");
        }, 170);
      }
      return;
    }
    if (kind === "close") {
      delayedNativeAction(event, button, windowElement, "aos-window-closing", 175);
      return;
    }
    if (kind === "minimize") {
      delayedNativeAction(event, button, windowElement, "aos-window-minimizing", 150);
      return;
    }
  }

  function closeAllWindows() {
    var remaining = Array.from(document.querySelectorAll(WINDOW_SELECTOR));
    window.dispatchEvent(new CustomEvent("aos-close-all-windows"));
    window.setTimeout(function () {
      remaining.forEach(function (windowElement) {
        if (!windowElement.isConnected) return;
        var close = Array.from(windowElement.querySelectorAll("button")).find(function (button) {
          return labelFor(button) === "close";
        });
        if (close) close.click();
      });
    }, 0);
  }

  function openTaskManager() {
    if (window.AOS_CMD_RUNNER?.taskManager()) return;
    var shelfButton = document.querySelector('.shelf button[aria-label="Task Manager"]');
    if (shelfButton) {
      shelfButton.click();
      return;
    }
    var launcherButton = document.querySelector(".launcher-button");
    if (!document.querySelector(".launcher") && launcherButton) launcherButton.click();
    var attempts = 0;
    var selectTaskManager = function () {
      var launcher = document.querySelector(".launcher");
      var target = launcher && Array.from(launcher.querySelectorAll("button")).find(function (button) {
        return button.textContent.trim() === "Task Manager";
      });
      if (target) {
        target.click();
        return;
      }
      attempts += 1;
      if (attempts < 20) requestAnimationFrame(selectTaskManager);
    };
    requestAnimationFrame(selectTaskManager);
  }

  function handleShortcut(event) {
    if (!event.ctrlKey || !event.shiftKey || event.altKey || event.repeat) return;
    var taskManager = event.code === "KeyT" || String(event.key).toLowerCase() === "t";
    var windowsKey = event.metaKey || event.key === "Meta" || event.code === "MetaLeft" || event.code === "MetaRight";
    if (!taskManager && !windowsKey) return;
    var now = Date.now();
    if (now - lastShortcutAt < 350) return;
    lastShortcutAt = now;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (taskManager) openTaskManager();
    else closeAllWindows();
  }

  function start() {
    scan(true);
    document.addEventListener("click", handleControl, true);
    window.addEventListener("keydown", handleShortcut, true);
    window.addEventListener("keyup", handleShortcut, true);
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      var fullscreen = Array.from(document.querySelectorAll(FULLSCREEN_SELECTOR)).pop();
      if (!fullscreen) return;
      var button = Array.from(fullscreen.querySelectorAll(".aos-unified-window-controls button")).find(function (item) { return labelFor(item) === "fullscreen"; });
      if (button) toggleFullscreen(fullscreen, button);
      else fullscreen.classList.remove("aos-window-fullscreen");
    });
    new MutationObserver(queueScan).observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden", "style"]
    });
  }

  window.AOS_WINDOW_EXPERIENCE = {
    refresh: queueScan,
    toggleFullscreen: function (windowElement) {
      var button = windowElement && windowElement.querySelector("[data-aos-unified-control='fullscreen']");
      if (button) toggleFullscreen(windowElement, button);
    }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once: true});
  else start();
})();
