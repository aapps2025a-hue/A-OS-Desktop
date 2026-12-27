(function () {
  "use strict";

  var VERSION = "4.1";
  var RELEASE_KEY = "aos-last-seen-release";
  var INSTALL_KEY = "aos-install-release";
  var TOUR_FORCE = new URLSearchParams(window.location.search).get("aos41tour") === "1";
  var SLIDES = [
    {
      image: "./assets/aos-41-tour/page-1.webp",
      hotspots: [{label: "Next slide", action: "next", left: 44, top: 69, width: 13, height: 12}]
    },
    {
      image: "./assets/aos-41-tour/page-2.webp",
      hotspots: [{label: "Next slide", action: "next", left: 78, top: 76, width: 13, height: 13}]
    },
    {
      image: "./assets/aos-41-tour/page-3.webp",
      hotspots: [
        {label: "Previous slide", action: "back", left: 74, top: 88, width: 13, height: 12},
        {label: "Next slide", action: "next", left: 87, top: 88, width: 13, height: 12}
      ]
    },
    {
      image: "./assets/aos-41-tour/page-4.webp",
      hotspots: [
        {label: "Previous slide", action: "back", left: 35, top: 87, width: 13, height: 12},
        {label: "Next slide", action: "next", left: 52, top: 87, width: 13, height: 12}
      ]
    },
    {
      image: "./assets/aos-41-tour/page-5.webp",
      hotspots: [
        {label: "Edit backgrounds", action: "backgrounds", left: 41.5, top: 35, width: 26, height: 11},
        {label: "Edit taskbar", action: "taskbar", left: 41.5, top: 46.7, width: 26, height: 11},
        {label: "Done", action: "done", left: 50.2, top: 69.3, width: 10.5, height: 11},
        {label: "Previous slide", action: "back", left: 86, top: 86.5, width: 13, height: 12}
      ]
    }
  ];

  window.AOS_VERSION = VERSION;
  document.documentElement.dataset.aosVersion = VERSION;
  document.title = "A-OS Desktop " + VERSION;

  function visible(element) {
    if (!element || !(element instanceof HTMLElement)) return false;
    var style = window.getComputedStyle(element);
    var bounds = element.getBoundingClientRect();
    return style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity || 1) > 0 && bounds.width > 1 && bounds.height > 1;
  }

  function textOf(element) {
    return String(element && (element.getAttribute("aria-label") || element.title || element.textContent) || "").replace(/\s+/g, " ").trim();
  }

  function stampVersionLabels(root) {
    var scope = root && root.nodeType === Node.ELEMENT_NODE ? root : document.body;
    if (!scope) return;
    var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent || /^(SCRIPT|STYLE|TEXTAREA)$/i.test(parent.tagName)) continue;
      var next = node.nodeValue
        .replace(/A-OS Desktop 4\.0/g, "A-OS Desktop 4.1")
        .replace(/A-OS v1\.2\.1/g, "A-OS 4.1");
      if (next !== node.nodeValue) node.nodeValue = next;
    }
  }

  function installVersionStamp() {
    stampVersionLabels(document.body);
    new MutationObserver(function (records) {
      records.forEach(function (record) {
        Array.from(record.addedNodes || []).forEach(function (node) {
          if (node.nodeType === Node.TEXT_NODE && node.parentElement) stampVersionLabels(node.parentElement);
          else if (node.nodeType === Node.ELEMENT_NODE) stampVersionLabels(node);
        });
      });
    }).observe(document.documentElement, {childList: true, subtree: true});
  }

  function hasExistingInstall() {
    return localStorage.getItem("aos-configured") === "true" || Boolean(
      localStorage.getItem("aos-profile") ||
      localStorage.getItem("aos-profiles") ||
      localStorage.getItem("aos-files") ||
      localStorage.getItem("aos-taskbar-layout")
    );
  }

  function desktopReady() {
    var desktop = Array.from(document.querySelectorAll(".desktop, .desktop-modern")).find(visible);
    var locked = Array.from(document.querySelectorAll("input[placeholder='Enter password'], .login-modern")).some(visible);
    return Boolean(desktop && document.querySelector(".shelf") && !locked);
  }

  function exactButton(label, scope) {
    return Array.from((scope || document).querySelectorAll("button, [role='button']")).find(function (button) {
      return textOf(button).toLowerCase() === label.toLowerCase();
    }) || null;
  }

  function settingsWindow() {
    return Array.from(document.querySelectorAll(".system-window")).find(function (windowElement) {
      var heading = windowElement.querySelector(":scope > header .window-title, :scope > header b, :scope > header strong");
      return visible(windowElement) && textOf(heading).toLowerCase() === "settings";
    }) || null;
  }

  function spotlightSettings(target) {
    var attempts = 0;
    var timer = window.setInterval(function () {
      attempts += 1;
      var windowElement = settingsWindow();
      if (!windowElement && attempts === 1) {
        var settingsButton = exactButton("Settings");
        if (settingsButton) settingsButton.click();
        else {
          var account = Array.from(document.querySelectorAll("button")).find(function (button) {
            return /account$/i.test(textOf(button)) && visible(button);
          });
          if (account) account.click();
        }
        return;
      }
      if (!windowElement && attempts < 45) {
        var openSettings = exactButton("Open settings");
        if (openSettings && visible(openSettings)) openSettings.click();
        return;
      }
      if (!windowElement) {
        window.clearInterval(timer);
        return;
      }

      var appearance = exactButton("Appearance", windowElement);
      if (appearance && appearance.getAttribute("aria-current") !== "page") appearance.click();
      var destination = target === "taskbar"
        ? windowElement.querySelector(".aos-taskbar-layout-setting")
        : Array.from(windowElement.querySelectorAll("h2, h3, b")).find(function (element) { return textOf(element) === "Wallpaper"; });
      if (!destination && attempts < 45) return;
      window.clearInterval(timer);
      if (!destination) return;
      destination.scrollIntoView({behavior: "smooth", block: "center"});
      destination.classList.remove("aos-41-settings-focus");
      window.requestAnimationFrame(function () { destination.classList.add("aos-41-settings-focus"); });
      window.setTimeout(function () { destination.classList.remove("aos-41-settings-focus"); }, 2600);
    }, 120);
  }

  function createTour() {
    if (document.querySelector(".aos-41-tour")) return;
    var current = 0;
    var overlay = document.createElement("section");
    overlay.className = "aos-41-tour";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "What is new in A-OS 4.1");
    overlay.innerHTML = '<div class="aos-41-tour-stage"><img alt=""><div class="aos-41-tour-hotspots"></div></div>' +
      '<div class="aos-41-tour-topbar"><span class="aos-41-tour-badge">A-OS 4.1 update</span><button type="button" class="aos-41-tour-skip">Skip</button></div>' +
      '<button type="button" class="aos-41-tour-arrow" data-direction="back" aria-label="Previous slide">&larr;</button>' +
      '<button type="button" class="aos-41-tour-arrow" data-direction="next" aria-label="Next slide">&rarr;</button>' +
      '<div class="aos-41-tour-progress" aria-label="Slide progress"></div>';
    document.body.appendChild(overlay);

    var image = overlay.querySelector("img");
    var hotspots = overlay.querySelector(".aos-41-tour-hotspots");
    var progress = overlay.querySelector(".aos-41-tour-progress");
    var back = overlay.querySelector('[data-direction="back"]');
    var next = overlay.querySelector('[data-direction="next"]');
    var previousFocus = document.activeElement;

    SLIDES.forEach(function (slide) {
      var preload = new Image();
      preload.src = slide.image;
    });

    function finish(target) {
      localStorage.setItem(RELEASE_KEY, VERSION);
      localStorage.setItem(INSTALL_KEY, localStorage.getItem(INSTALL_KEY) || VERSION);
      overlay.remove();
      document.removeEventListener("keydown", onKeyDown, true);
      if (previousFocus && previousFocus.focus) previousFocus.focus();
      if (target) window.setTimeout(function () { spotlightSettings(target); }, 80);
    }

    function act(action) {
      if (action === "next") show(Math.min(SLIDES.length - 1, current + 1), "forward");
      else if (action === "back") show(Math.max(0, current - 1), "back");
      else if (action === "backgrounds") finish("backgrounds");
      else if (action === "taskbar") finish("taskbar");
      else if (action === "done") finish();
    }

    function renderHotspots() {
      hotspots.replaceChildren();
      SLIDES[current].hotspots.forEach(function (item) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "aos-41-tour-hotspot";
        button.setAttribute("aria-label", item.label);
        button.title = item.label;
        button.style.left = item.left + "%";
        button.style.top = item.top + "%";
        button.style.width = item.width + "%";
        button.style.height = item.height + "%";
        button.addEventListener("click", function () { act(item.action); });
        hotspots.appendChild(button);
      });
    }

    function show(index, direction) {
      current = index;
      overlay.classList.remove("is-forward", "is-back");
      void overlay.offsetWidth;
      overlay.classList.add(direction === "back" ? "is-back" : "is-forward");
      image.src = SLIDES[current].image;
      image.alt = "A-OS 4.1 update presentation, slide " + (current + 1) + " of " + SLIDES.length;
      back.disabled = current === 0;
      next.disabled = current === SLIDES.length - 1;
      progress.innerHTML = SLIDES.map(function (_, index) {
        return '<i' + (index === current ? ' aria-current="step"' : "") + ' aria-label="Slide ' + (index + 1) + '"></i>';
      }).join("");
      renderHotspots();
    }

    function onKeyDown(event) {
      if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        act("next");
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        act("back");
      } else if (event.key === "Escape") {
        event.preventDefault();
        finish();
      } else if (event.key === "Home") {
        event.preventDefault();
        show(0, "back");
      } else if (event.key === "End") {
        event.preventDefault();
        show(SLIDES.length - 1, "forward");
      }
    }

    back.addEventListener("click", function () { act("back"); });
    next.addEventListener("click", function () { act("next"); });
    overlay.querySelector(".aos-41-tour-skip").addEventListener("click", function () { finish(); });
    document.addEventListener("keydown", onKeyDown, true);
    show(0, "forward");
    overlay.querySelector(".aos-41-tour-skip").focus();
  }

  function startTourWhenReady() {
    var attempts = 0;
    var timer = window.setInterval(function () {
      attempts += 1;
      if (desktopReady()) {
        window.clearInterval(timer);
        createTour();
      } else if (attempts > 600) {
        window.clearInterval(timer);
      }
    }, 200);
  }

  function init() {
    installVersionStamp();
    var existingInstall = hasExistingInstall();
    var seen = localStorage.getItem(RELEASE_KEY);
    if (!existingInstall && !seen && !TOUR_FORCE) {
      localStorage.setItem(INSTALL_KEY, VERSION);
      localStorage.setItem(RELEASE_KEY, VERSION);
      return;
    }
    if (TOUR_FORCE || seen !== VERSION) startTourWhenReady();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once: true});
  else init();
})();
