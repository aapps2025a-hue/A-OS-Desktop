(function () {
  "use strict";

  var TASK_LIMIT = 40;
  var UNRESPONSIVE_LIMIT = 10;
  var SYSTEM_STALL_MS = 15000;
  var BOOT_GRACE_MS = 30000;
  var RESTART_DELAY_SECONDS = 10;
  var RESTART_COOLDOWN_MS = 45000;
  var GUARD_SCRIPT_URL = document.currentScript && document.currentScript.src
    ? document.currentScript.src
    : window.location.href;
  var ERROR_SOUND_URL = new URL(
    "./assets/sounds/aos-error-screen.wav?v=20261228-error1",
    GUARD_SCRIPT_URL
  ).href;
  var errorSound = new Audio(ERROR_SOUND_URL);
  errorSound.preload = "auto";
  errorSound.setAttribute("data-aos-error-sound", "");
  var TASK_SELECTOR = [
    ".system-window",
    ".aos-ai-chat-window",
    ".aos-ai-file-workspace",
    ".aos-linux-app-window",
    ".aos-linux-window",
    ".aos-windows-companion-window",
    ".astore-app-window",
    ".astore-dev-window",
    ".aos-filedrop-window",
    ".aos-screenshot-window"
  ].join(",");
  var UNRESPONSIVE_SELECTOR = [
    ".not-responding",
    ".unresponsive",
    ".app-crashed",
    "[data-aos-responsive='false']",
    "[data-aos-app-state='unresponsive']",
    "[aria-label*='not responding' i]"
  ].join(",");
  var CORE_IDS = new Set([
    "system",
    "systemservices",
    "system-services",
    "taskmanager",
    "task-manager",
    "aosdevice",
    "aos-device",
    "languagecontrol",
    "languages",
    "fileviewsource",
    "deviceoverpowered",
    "repair-mode",
    "recovery"
  ]);

  var reportedUnresponsive = new Set();
  var elementKeys = new WeakMap();
  var nextElementKey = 1;
  var fatalActive = false;
  var scanTimer = 0;
  var rootWasReady = false;
  var rootMissingSince = 0;
  var lastSnapshot = { tasks: 0, unresponsive: 0 };
  var bootedAt = Date.now();
  var lastRestartAt = Number(sessionStorage.getItem("aos-guard-restart-cooldown") || 0);

  function primeErrorSound() {
    if (errorSound.dataset.aosPrimed === "true") return;
    errorSound.volume = 0;
    var priming = errorSound.play();
    if (!priming || typeof priming.then !== "function") {
      errorSound.pause();
      errorSound.currentTime = 0;
      errorSound.volume = 1;
      errorSound.dataset.aosPrimed = "true";
      return;
    }
    priming.then(function () {
      errorSound.pause();
      errorSound.currentTime = 0;
      errorSound.volume = 1;
      errorSound.dataset.aosPrimed = "true";
      window.removeEventListener("pointerdown", primeErrorSound, true);
      window.removeEventListener("keydown", primeErrorSound, true);
    }).catch(function () {
      errorSound.volume = 1;
    });
  }

  window.addEventListener("pointerdown", primeErrorSound, true);
  window.addEventListener("keydown", primeErrorSound, true);

  function normalize(value) {
    return String(value || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
  }

  function elementKey(element) {
    if (!element) return "unknown-app";
    var known = element.dataset && (
      element.dataset.appId ||
      element.dataset.windowId ||
      element.dataset.taskId ||
      element.dataset.id
    );
    if (known) return normalize(known);
    if (element.id) return normalize(element.id);
    if (!elementKeys.has(element)) {
      elementKeys.set(element, "aos-window-" + nextElementKey++);
    }
    return elementKeys.get(element);
  }

  function isNestedTask(element) {
    var parent = element.parentElement && element.parentElement.closest(TASK_SELECTOR);
    return Boolean(parent);
  }

  function isCoreTask(element) {
    if (!element) return true;
    if (element.dataset && (
      element.dataset.aosCore === "true" ||
      element.dataset.systemTask === "true" ||
      element.dataset.aosTaskIgnore === "true"
    )) return true;

    var ids = [
      element.id,
      element.getAttribute("data-app-id"),
      element.getAttribute("data-window-id"),
      element.getAttribute("data-task-id")
    ].map(normalize).filter(Boolean);
    if (ids.some(function (id) { return CORE_IDS.has(id); })) return true;

    var titleNode = element.querySelector(
      ".titlebar-title, .window-title, [data-window-title], [role='heading']"
    );
    var title = normalize(
      element.getAttribute("aria-label") ||
      element.getAttribute("data-title") ||
      (titleNode && titleNode.textContent)
    );
    return CORE_IDS.has(title);
  }

  function getUserTasks() {
    return Array.from(document.querySelectorAll(TASK_SELECTOR)).filter(function (element) {
      if (!element.isConnected || isNestedTask(element) || isCoreTask(element)) return false;
      if (element.closest("template") || element.dataset.aosClosed === "true") return false;
      return true;
    });
  }

  function getDomUnresponsiveKeys(tasks) {
    var keys = new Set();
    tasks.forEach(function (task) {
      if (task.matches(UNRESPONSIVE_SELECTOR) || task.querySelector(UNRESPONSIVE_SELECTOR)) {
        keys.add(elementKey(task));
        return;
      }
      var label = [
        task.getAttribute("aria-label"),
        task.getAttribute("data-title"),
        task.textContent && task.textContent.slice(0, 180)
      ].filter(Boolean).join(" ");
      if (/\bnot responding\b/i.test(label)) keys.add(elementKey(task));
    });
    return keys;
  }

  function withinRestartCooldown() {
    return Date.now() - lastRestartAt < RESTART_COOLDOWN_MS;
  }

  function recordFailure(code) {
    var record = {
      code: code,
      time: new Date().toISOString(),
      tasks: lastSnapshot.tasks,
      unresponsiveApps: lastSnapshot.unresponsive,
      scope: "a-os-shell"
    };
    try {
      localStorage.setItem("aos-last-system-error", JSON.stringify(record));
      sessionStorage.setItem("aos-last-system-error", JSON.stringify(record));
    } catch (error) {
      // The error screen must still work if storage is unavailable.
    }
    return record;
  }

  function closeControlFor(task) {
    return Array.from(task.querySelectorAll(
      ".aos-unified-window-close, .astore-close, button[aria-label], button[title]"
    )).find(function (button) {
      var label = [button.getAttribute("aria-label"), button.title, button.textContent]
        .filter(Boolean).join(" ").toLowerCase();
      return button.classList.contains("aos-unified-window-close") ||
        button.classList.contains("astore-close") || /\b(close|dismiss)\b/.test(label);
    }) || null;
  }

  function closeAllUserTasks(code) {
    var tasks = getUserTasks();
    try {
      localStorage.removeItem("aos-hibernate-restore-pending");
    } catch (error) {
      // Closing windows must not depend on storage access.
    }

    window.dispatchEvent(new CustomEvent("aos-close-all-windows", {
      detail: { reason: "fatal-recovery", code: code, taskCount: tasks.length }
    }));

    tasks.forEach(function (task) {
      task.dataset.aosClosed = "true";
      var close = closeControlFor(task);
      if (close) close.click();
    });

    window.setTimeout(function () {
      tasks.forEach(function (task) {
        if (!task.isConnected) return;
        task.hidden = true;
        task.remove();
      });
      window.dispatchEvent(new CustomEvent("aos-fatal-windows-closed", {
        detail: { code: code, taskCount: tasks.length }
      }));
    }, 450);

    return tasks.length;
  }

  function showFatalError(code) {
    if (fatalActive) return;
    fatalActive = true;
    var record = recordFailure(code);
    var screen = document.createElement("section");
    screen.id = "aos-fatal-error-screen";
    screen.setAttribute("role", "alert");
    screen.setAttribute("aria-live", "assertive");
    screen.innerHTML = [
      "<main aria-labelledby='aos-fatal-error-title'>",
      "<div class='aos-fatal-error-mark' aria-hidden='true'>A-OS Error Screen</div>",
      "<h1 id='aos-fatal-error-title'>A-OS ran into a problem, restart to continiue.</h1>",
      "<p class='aos-fatal-error-progress'>Restarting A-OS automatically in <strong data-aos-restart-countdown>" + RESTART_DELAY_SECONDS + "</strong> seconds.</p>",
      "<div class='aos-fatal-error-details'>",
      "<p>Error code is: <code>" + code + "</code></p>",
      "<p>Go to <a href='https://ka-a.oneapp.dev/erroraos' target='_blank' rel='noreferrer'>https://ka-a.oneapp.dev/erroraos</a></p>",
      "</div>",
      "</main>"
    ].join("");
    document.documentElement.classList.add("aos-fatal-error-active");
    document.body.appendChild(screen);
    errorSound.currentTime = 0;
    errorSound.volume = 1;
    errorSound.autoplay = true;
    screen.appendChild(errorSound);
    var playback = errorSound.play();
    if (playback && typeof playback.catch === "function") {
      playback.catch(function () {
        // Browser autoplay rules must never prevent the recovery restart.
      });
    }
    screen.focus({ preventScroll: true });
    window.dispatchEvent(new CustomEvent("aos-fatal-error", { detail: record }));
    window.requestAnimationFrame(function () { closeAllUserTasks(code); });

    var localTestHold = /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname) &&
      new URLSearchParams(window.location.search).get("aosGuardHold") === "1";
    if (localTestHold) return;

    var remaining = RESTART_DELAY_SECONDS;
    var countdown = screen.querySelector("[data-aos-restart-countdown]");
    var interval = window.setInterval(function () {
      remaining -= 1;
      if (countdown) countdown.textContent = String(Math.max(remaining, 0));
      if (remaining <= 0) {
        window.clearInterval(interval);
        try {
          sessionStorage.setItem("aos-guard-restart-cooldown", String(Date.now()));
        } catch (error) {
          // Reloading the web shell does not depend on storage.
        }
        window.location.reload();
      }
    }, 1000);
  }

  function trigger(code) {
    if (fatalActive || withinRestartCooldown()) return false;
    showFatalError(code);
    return true;
  }

  function checkDesktopRoot() {
    var root = document.getElementById("root");
    if (!root) return;
    if (root.childElementCount > 0) {
      rootWasReady = true;
      rootMissingSince = 0;
      return;
    }
    if (!rootWasReady || document.hidden) return;
    if (!rootMissingSince) rootMissingSince = Date.now();
    if (Date.now() - rootMissingSince >= SYSTEM_STALL_MS) trigger("SYS_STOP_TALK");
  }

  function scan() {
    if (fatalActive) return lastSnapshot;
    var tasks = getUserTasks();
    var unresponsive = getDomUnresponsiveKeys(tasks);
    reportedUnresponsive.forEach(function (key) { unresponsive.add(key); });
    lastSnapshot = { tasks: tasks.length, unresponsive: unresponsive.size };
    checkDesktopRoot();
    if (tasks.length > TASK_LIMIT) {
      trigger("FIVEZERO_SYS_TIRED");
    } else if (unresponsive.size > UNRESPONSIVE_LIMIT) {
      trigger("SYS_THINK_PROBLEM");
    }
    return lastSnapshot;
  }

  function scheduleScan() {
    window.clearTimeout(scanTimer);
    scanTimer = window.setTimeout(scan, 250);
  }

  function eventKey(event) {
    var detail = event.detail || {};
    if (detail.element instanceof Element) return elementKey(detail.element.closest(TASK_SELECTOR) || detail.element);
    return normalize(detail.id || detail.appId || detail.windowId || detail.title || "reported-app");
  }

  function reportUnresponsive(value) {
    var key = typeof value === "string" ? normalize(value) : elementKey(value);
    reportedUnresponsive.add(key || "reported-app");
    scheduleScan();
  }

  function reportResponsive(value) {
    var key = typeof value === "string" ? normalize(value) : elementKey(value);
    reportedUnresponsive.delete(key || "reported-app");
    scheduleScan();
  }

  ["aos-app-unresponsive", "aos:app-unresponsive"].forEach(function (name) {
    window.addEventListener(name, function (event) { reportUnresponsive(eventKey(event)); });
  });
  ["aos-app-responsive", "aos:app-responsive"].forEach(function (name) {
    window.addEventListener(name, function (event) { reportResponsive(eventKey(event)); });
  });
  ["aos-system-unresponsive", "aos:system-unresponsive"].forEach(function (name) {
    window.addEventListener(name, function () { trigger("SYS_STOP_TALK"); });
  });

  function startHeartbeatWatchdog() {
    if (typeof Worker === "function" && typeof Blob === "function") {
      var source = [
        "let hidden=false,lastAck=Date.now(),reported=false,pulse=0;",
        "self.onmessage=(event)=>{",
        " const data=event.data||{};",
        " if(data.type==='ack'){lastAck=Date.now();reported=false;}",
        " if(data.type==='visibility'){hidden=Boolean(data.hidden);lastAck=Date.now();reported=false;}",
        "};",
        "setInterval(()=>{",
        " const now=Date.now();",
        " self.postMessage({type:'pulse',id:++pulse});",
        " if(!hidden&&!reported&&now-lastAck>" + SYSTEM_STALL_MS + "){reported=true;self.postMessage({type:'unresponsive'});}",
        "},2000);"
      ].join("");
      var workerUrl = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
      var worker = new Worker(workerUrl);
      URL.revokeObjectURL(workerUrl);
      worker.onmessage = function (event) {
        var data = event.data || {};
        if (data.type === "pulse") worker.postMessage({ type: "ack", id: data.id });
        if (data.type === "unresponsive") trigger("SYS_STOP_TALK");
      };
      function syncVisibility() {
        worker.postMessage({ type: "visibility", hidden: document.hidden });
      }
      document.addEventListener("visibilitychange", syncVisibility);
      syncVisibility();
      return;
    }

    var lastTick = Date.now();
    window.setInterval(function () {
      var now = Date.now();
      if (!document.hidden && now - lastTick > SYSTEM_STALL_MS) trigger("SYS_STOP_TALK");
      lastTick = now;
    }, 2000);
  }

  var observer = new MutationObserver(scheduleScan);
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class", "style", "hidden", "aria-hidden", "aria-label", "data-aos-responsive", "data-aos-app-state"]
  });
  window.setInterval(scan, 2000);
  window.setTimeout(startHeartbeatWatchdog, BOOT_GRACE_MS);
  window.addEventListener("load", scheduleScan, { once: true });

  window.AOS_RESPONSIVENESS_GUARD = Object.freeze({
    scan: scan,
    trigger: trigger,
    reportUnresponsive: reportUnresponsive,
    reportResponsive: reportResponsive,
    closeAllUserTasks: closeAllUserTasks,
    getState: function () {
      return {
        tasks: lastSnapshot.tasks,
        taskLimit: TASK_LIMIT,
        unresponsiveApps: lastSnapshot.unresponsive,
        fatalActive: fatalActive,
        bootedAt: bootedAt,
        shellOnly: true
      };
    }
  });

  var localTestParams = new URLSearchParams(window.location.search);
  var localTestHost = /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
  var localTestCode = localTestParams.get("aosGuardTest");
  var localTaskTest = Number(localTestParams.get("aosGuardTaskTest") || 0);
  if (localTestHost && localTestParams.get("aosGuardHold") === "1" && [
    "SYS_STOP_TALK",
    "FIVEZERO_SYS_TIRED",
    "SYS_THINK_PROBLEM"
  ].indexOf(localTestCode) !== -1) {
    window.setTimeout(function () { showFatalError(localTestCode); }, 800);
  }
  if (localTestHost && localTestParams.get("aosGuardHold") === "1" && localTaskTest > 0) {
    window.setTimeout(function () {
      var existingTasks = getUserTasks().length;
      var tasksToCreate = Math.max(0, localTaskTest - existingTasks);
      for (var index = 0; index < tasksToCreate; index += 1) {
        var testWindow = document.createElement("section");
        testWindow.className = "system-window";
        testWindow.dataset.appId = "guard-test-app-" + index;
        testWindow.innerHTML = "<header><span>Guard test app</span><button type='button' aria-label='Close'>Close</button></header>";
        testWindow.querySelector("button").addEventListener("click", function (event) {
          event.currentTarget.closest(".system-window").remove();
        });
        document.body.appendChild(testWindow);
      }
      scan();
    }, 800);
  }
})();
