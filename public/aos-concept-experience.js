(function () {
  "use strict";

  if (window.AOS_CONCEPT_EXPERIENCE) return;

  var WINDOW_SELECTOR = ".system-window, .aos-ai-chat-window, .aos-ai-file-workspace, .aos-linux-app-window, .aos-windows-companion-window";
  var DROPZONE_KEY = "aos-files-dropzone";
  var SNAP_CLASSES = ["aos-snap-left", "aos-snap-right", "aos-snap-center"];
  var snapbar = null;
  var snapPreview = null;
  var widgetRail = null;
  var taskbarMenu = null;
  var dragState = null;
  var scheduled = false;

  function readJson(key, fallback) {
    try {
      var value = JSON.parse(localStorage.getItem(key) || "null");
      return value == null ? fallback : value;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
  }

  function clamp(value, minimum, maximum) {
    return Math.min(maximum, Math.max(minimum, value));
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[character];
    });
  }

  function notify(message) {
    window.dispatchEvent(new CustomEvent("aos-notification", {detail: {message: message}}));
  }

  function visible(element) {
    if (!element || element.hidden) return false;
    var style = getComputedStyle(element);
    return style.display !== "none" && style.visibility !== "hidden";
  }

  function windowTitle(windowElement) {
    var title = windowElement && windowElement.querySelector(":scope > header b, :scope > header strong");
    return title ? title.textContent.trim() : "Window";
  }

  function createSnapUi() {
    if (snapbar) return;
    snapbar = document.createElement("div");
    snapbar.className = "aos-concept-snapbar";
    snapbar.setAttribute("role", "toolbar");
    snapbar.setAttribute("aria-label", "Window snap layouts");
    snapbar.setAttribute("aria-hidden", "true");
    snapbar.innerHTML = '<button type="button" data-snap="left">Left</button>' +
      '<button type="button" data-snap="center">Centre</button>' +
      '<button type="button" data-snap="full">Full screen</button>' +
      '<button type="button" data-snap="right">Right</button>';
    snapPreview = document.createElement("div");
    snapPreview.className = "aos-concept-snap-preview";
    snapPreview.setAttribute("aria-hidden", "true");
    document.body.appendChild(snapPreview);
    document.body.appendChild(snapbar);
  }

  function setSnapZone(zone) {
    if (!snapbar || !snapPreview) return;
    snapbar.querySelectorAll("[data-snap]").forEach(function (button) {
      button.dataset.active = String(button.dataset.snap === zone);
    });
    snapPreview.dataset.open = String(Boolean(zone));
    snapPreview.dataset.zone = zone || "";
    if (dragState) dragState.zone = zone || "";
  }

  function clearSnapUi() {
    if (!snapbar || !snapPreview) return;
    snapbar.dataset.open = "false";
    snapbar.setAttribute("aria-hidden", "true");
    snapPreview.dataset.open = "false";
    snapbar.querySelectorAll("[data-snap]").forEach(function (button) { button.dataset.active = "false"; });
  }

  function leaveFullscreen(windowElement) {
    if (!windowElement.classList.contains("aos-window-fullscreen")) return;
    if (window.AOS_WINDOW_EXPERIENCE && typeof window.AOS_WINDOW_EXPERIENCE.toggleFullscreen === "function") {
      window.AOS_WINDOW_EXPERIENCE.toggleFullscreen(windowElement);
    } else {
      windowElement.classList.remove("aos-window-fullscreen");
    }
  }

  function applySnap(windowElement, zone) {
    if (!windowElement || !zone) return;
    if (!windowElement.dataset.aosSnapOriginalStyle) {
      windowElement.dataset.aosSnapOriginalStyle = windowElement.getAttribute("style") || "";
    }
    SNAP_CLASSES.forEach(function (className) { windowElement.classList.remove(className); });
    if (zone === "full") {
      if (!windowElement.classList.contains("aos-window-fullscreen")) {
        if (window.AOS_WINDOW_EXPERIENCE && typeof window.AOS_WINDOW_EXPERIENCE.toggleFullscreen === "function") {
          window.AOS_WINDOW_EXPERIENCE.toggleFullscreen(windowElement);
        } else {
          windowElement.classList.add("aos-window-fullscreen");
        }
      }
    } else {
      leaveFullscreen(windowElement);
      windowElement.classList.add("aos-snap-" + zone);
    }
    windowElement.classList.remove("aos-concept-dragging");
    notify(windowTitle(windowElement) + " snapped " + (zone === "full" ? "to full screen" : zone));
  }

  function activeWindow() {
    return Array.from(document.querySelectorAll(WINDOW_SELECTOR)).filter(visible).pop() || null;
  }

  function zoneFromPointer(event) {
    var pointed = document.elementFromPoint(event.clientX, event.clientY);
    var button = pointed && pointed.closest && pointed.closest(".aos-concept-snapbar [data-snap]");
    if (button) return button.dataset.snap;
    if (event.clientY > 88) return "";
    var ratio = event.clientX / Math.max(1, window.innerWidth);
    if (ratio < .24) return "left";
    if (ratio > .76) return "right";
    if (ratio > .42 && ratio < .58) return "full";
    return "center";
  }

  function handleWindowPointerDown(event) {
    if (event.button !== 0) return;
    var header = event.target.closest && event.target.closest("header");
    var windowElement = header && header.parentElement && header.parentElement.matches(WINDOW_SELECTOR) ? header.parentElement : null;
    if (!windowElement || event.target.closest("button, input, select, textarea, a")) return;
    dragState = {
      windowElement: windowElement,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
      zone: ""
    };
  }

  function handleWindowPointerMove(event) {
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    if (!dragState.moved) {
      var distance = Math.hypot(event.clientX - dragState.startX, event.clientY - dragState.startY);
      if (distance < 8) return;
      dragState.moved = true;
      dragState.windowElement.classList.add("aos-concept-dragging");
      createSnapUi();
      snapbar.dataset.open = "true";
      snapbar.setAttribute("aria-hidden", "false");
    }
    setSnapZone(zoneFromPointer(event));
  }

  function handleWindowPointerUp(event) {
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    var state = dragState;
    dragState = null;
    state.windowElement.classList.remove("aos-concept-dragging");
    if (state.moved && state.zone) applySnap(state.windowElement, state.zone);
    clearSnapUi();
  }

  function restoreSnappedWindow(event) {
    var header = event.target.closest && event.target.closest("header");
    var windowElement = header && header.parentElement && header.parentElement.matches(WINDOW_SELECTOR) ? header.parentElement : null;
    if (!windowElement || event.target.closest("button, input, select, textarea, a")) return;
    var snapped = SNAP_CLASSES.some(function (className) { return windowElement.classList.contains(className); });
    if (!snapped) return;
    SNAP_CLASSES.forEach(function (className) { windowElement.classList.remove(className); });
    if (windowElement.dataset.aosSnapOriginalStyle != null) {
      var original = windowElement.dataset.aosSnapOriginalStyle;
      if (original) windowElement.setAttribute("style", original);
      else windowElement.removeAttribute("style");
      delete windowElement.dataset.aosSnapOriginalStyle;
    }
  }

  function handleSnapShortcut(event) {
    if (!(event.ctrlKey && event.altKey) || event.defaultPrevented) return;
    var zone = event.key === "ArrowLeft" ? "left" : event.key === "ArrowRight" ? "right" : event.key === "ArrowUp" ? "full" : event.key === "ArrowDown" ? "center" : "";
    if (!zone) return;
    var windowElement = activeWindow();
    if (!windowElement) return;
    event.preventDefault();
    applySnap(windowElement, zone);
  }

  function widgetName(widget, index) {
    var text = String(widget.textContent || "").replace(/\s+/g, " ").trim();
    if (/system monitor/i.test(text)) return "System Monitor";
    if (widget.querySelector("iframe") || /weather|°c|°f/i.test(text)) return "Weather";
    if (widget.querySelector("time") || /stopwatch|add alarm/i.test(text)) return "Clock";
    var region = widget.querySelector("[role='region'][aria-label], [aria-label$=' widget' i]");
    var label = region && region.getAttribute("aria-label");
    if (!label) {
      label = text.split(/(?=[A-Z][a-z]+\s)/)[0];
    }
    return (label || "Widget " + (index + 1)).replace(/ widget$/i, "").slice(0, 42);
  }

  function renderWidgetRail() {
    if (!widgetRail) return;
    var list = widgetRail.querySelector(".aos-concept-widget-list");
    var widgets = Array.from(document.querySelectorAll("#aos-desktop-widgets-layer > div"));
    var signature = widgets.map(function (widget, index) { return widgetName(widget, index); }).join("|");
    if (list.dataset.signature === signature) return;
    list.dataset.signature = signature;
    list.innerHTML = widgets.length ? widgets.map(function (widget, index) {
      var name = widgetName(widget, index);
      return '<button type="button" data-widget-index="' + index + '"><i>' + escapeHtml(name.charAt(0).toUpperCase()) + '</i><span><b>' + escapeHtml(name) + '</b><small>Show on desktop</small></span></button>';
    }).join("") : '<p>No widgets are on this desktop.</p>';
  }

  function createWidgetRail() {
    if (widgetRail) return;
    widgetRail = document.createElement("aside");
    widgetRail.className = "aos-concept-widget-rail";
    widgetRail.dataset.open = "false";
    widgetRail.innerHTML = '<div class="aos-concept-widget-panel"><header><b>Widgets</b><button type="button" data-widget-add>Add widgets</button></header><div class="aos-concept-widget-list"></div></div>' +
      '<button type="button" data-widget-toggle aria-label="Open widget bar"></button>';
    document.body.appendChild(widgetRail);
    widgetRail.addEventListener("click", function (event) {
      var toggle = event.target.closest("[data-widget-toggle]");
      var add = event.target.closest("[data-widget-add]");
      var item = event.target.closest("[data-widget-index]");
      if (toggle) {
        widgetRail.dataset.open = String(widgetRail.dataset.open !== "true");
        toggle.setAttribute("aria-label", widgetRail.dataset.open === "true" ? "Close widget bar" : "Open widget bar");
        renderWidgetRail();
      } else if (add) {
        var addButton = document.querySelector("[aria-label='Add widgets']");
        if (addButton) addButton.click();
        widgetRail.dataset.open = "false";
      } else if (item) {
        var widgets = Array.from(document.querySelectorAll("#aos-desktop-widgets-layer > div"));
        var widget = widgets[Number(item.dataset.widgetIndex)];
        if (!widget) return;
        widget.classList.remove("aos-concept-widget-focus");
        void widget.offsetWidth;
        widget.classList.add("aos-concept-widget-focus");
        widget.style.zIndex = "40";
        window.setTimeout(function () { widget.classList.remove("aos-concept-widget-focus"); }, 700);
        widgetRail.dataset.open = "false";
      }
    });
    renderWidgetRail();
  }

  function closeTaskbarMenu() {
    if (taskbarMenu) taskbarMenu.remove();
    taskbarMenu = null;
  }

  function showTaskbarMenu(event) {
    var shelf = event.target.closest && event.target.closest(".shelf");
    if (!shelf || event.target.closest("button")) return;
    event.preventDefault();
    closeTaskbarMenu();
    var selected = localStorage.getItem("aos-taskbar-layout") || "floating-segmented";
    taskbarMenu = document.createElement("div");
    taskbarMenu.className = "aos-concept-taskbar-menu";
    taskbarMenu.setAttribute("role", "menu");
    taskbarMenu.innerHTML = '<b>Taskbar mode</b>' + [
      ["floating-segmented", "Floating split"],
      ["floating-unified", "Floating dock"],
      ["wide-centered", "Full width"]
    ].map(function (layout) {
      return '<button type="button" role="menuitemradio" aria-checked="' + String(selected === layout[0]) + '" data-layout="' + layout[0] + '">' + layout[1] + '</button>';
    }).join("");
    document.body.appendChild(taskbarMenu);
    var bounds = taskbarMenu.getBoundingClientRect();
    taskbarMenu.style.left = clamp(event.clientX, 8, window.innerWidth - bounds.width - 8) + "px";
    taskbarMenu.style.top = clamp(event.clientY - bounds.height, 8, window.innerHeight - bounds.height - 8) + "px";
    taskbarMenu.addEventListener("click", function (clickEvent) {
      var choice = clickEvent.target.closest("[data-layout]");
      if (!choice) return;
      if (window.AOS_TASKBAR_STUDIO && typeof window.AOS_TASKBAR_STUDIO.setLayout === "function") {
        window.AOS_TASKBAR_STUDIO.setLayout(choice.dataset.layout);
      } else {
        localStorage.setItem("aos-taskbar-layout", choice.dataset.layout);
      }
      notify("Taskbar changed to " + choice.textContent.trim());
      closeTaskbarMenu();
    });
  }

  function storedFiles() {
    var files = readJson("aos-files", []);
    return Array.isArray(files) ? files.filter(function (file) { return file && !file.__deletedAt; }) : [];
  }

  function dropzoneIds() {
    var ids = readJson(DROPZONE_KEY, []);
    return Array.isArray(ids) ? ids : [];
  }

  function saveDropzoneIds(ids) {
    writeJson(DROPZONE_KEY, ids.slice(0, 12));
  }

  function iconUrl(file) {
    if (file.icon && /^data:|^https?:|^\./.test(file.icon)) return file.icon;
    return "./assets/icons/" + encodeURIComponent(file.icon || (file.type === "folder" ? "Files.png" : "Unnamed app.png"));
  }

  function findFilesWindow() {
    return Array.from(document.querySelectorAll(".system-window")).find(function (windowElement) {
      return windowTitle(windowElement) === "Files";
    }) || null;
  }

  function openFileLocation(file) {
    if (!file) return;
    window.dispatchEvent(new CustomEvent("aos-files-open-location", {
      detail: file.type === "folder" ? {folder: file.id} : {folder: file.parent || "home", fileId: file.id}
    }));
  }

  function renderFilesDropzone(section, pickerOpen) {
    var files = storedFiles();
    var ids = dropzoneIds();
    var kept = ids.map(function (id) { return files.find(function (file) { return String(file.id) === String(id); }); }).filter(Boolean);
    if (kept.length !== ids.length) saveDropzoneIds(kept.map(function (file) { return file.id; }));
    var signature = kept.map(function (file) { return file.id + ":" + file.name; }).join("|") + ":" + String(Boolean(pickerOpen));
    if (section.dataset.signature === signature) return;
    section.dataset.signature = signature;
    section.innerHTML = '<header><span><b>Dropzone</b><small>Keep files for later</small></span><button type="button" data-dropzone-add aria-label="Add to Dropzone">+</button></header>' +
      (pickerOpen ? '<div class="aos-files-dropzone-picker">' + files.filter(function (file) { return ids.indexOf(file.id) === -1; }).slice(0, 30).map(function (file) {
        return '<button type="button" data-dropzone-pick="' + escapeHtml(file.id) + '">' + escapeHtml(file.name) + '</button>';
      }).join("") + '</div>' : '<div class="aos-files-dropzone-list">' + (kept.length ? kept.map(function (file) {
        return '<div class="aos-files-dropzone-item"><button type="button" data-dropzone-open="' + escapeHtml(file.id) + '"><img src="' + escapeHtml(iconUrl(file)) + '" alt=""><span><b>' + escapeHtml(file.name) + '</b><small>' + (file.type === "folder" ? "Folder" : "File") + '</small></span></button><button type="button" data-dropzone-remove="' + escapeHtml(file.id) + '" aria-label="Remove ' + escapeHtml(file.name) + '">×</button></div>';
      }).join("") : '<div class="aos-files-dropzone-empty">Drag files here to keep them ready.</div>') + '</div>');
  }

  function addFileToDropzone(fileId, section) {
    if (!fileId) return;
    var ids = dropzoneIds().filter(function (id) { return String(id) !== String(fileId); });
    ids.unshift(fileId);
    saveDropzoneIds(ids);
    delete section.dataset.signature;
    renderFilesDropzone(section, false);
    var file = storedFiles().find(function (item) { return String(item.id) === String(fileId); });
    notify((file ? file.name : "File") + " added to Dropzone");
  }

  function bindFilesDropzone(section) {
    if (section.dataset.bound === "true") return;
    section.dataset.bound = "true";
    section.addEventListener("dragover", function (event) {
      if (!event.dataTransfer || Array.from(event.dataTransfer.types || []).indexOf("application/x-aos-file-id") === -1) return;
      event.preventDefault();
      section.dataset.dragover = "true";
      event.dataTransfer.dropEffect = "copy";
    });
    section.addEventListener("dragleave", function (event) {
      if (!section.contains(event.relatedTarget)) section.dataset.dragover = "false";
    });
    section.addEventListener("drop", function (event) {
      event.preventDefault();
      section.dataset.dragover = "false";
      addFileToDropzone(event.dataTransfer.getData("application/x-aos-file-id"), section);
    });
    section.addEventListener("click", function (event) {
      var add = event.target.closest("[data-dropzone-add]");
      var pick = event.target.closest("[data-dropzone-pick]");
      var open = event.target.closest("[data-dropzone-open]");
      var remove = event.target.closest("[data-dropzone-remove]");
      if (add) {
        delete section.dataset.signature;
        renderFilesDropzone(section, !section.querySelector(".aos-files-dropzone-picker"));
      } else if (pick) {
        addFileToDropzone(pick.dataset.dropzonePick, section);
      } else if (open) {
        openFileLocation(storedFiles().find(function (file) { return String(file.id) === String(open.dataset.dropzoneOpen); }));
      } else if (remove) {
        saveDropzoneIds(dropzoneIds().filter(function (id) { return String(id) !== String(remove.dataset.dropzoneRemove); }));
        delete section.dataset.signature;
        renderFilesDropzone(section, false);
      }
    });
  }

  function bindFileRows(root) {
    var files = storedFiles().sort(function (left, right) { return String(right.name || "").length - String(left.name || "").length; });
    var main = root.querySelector("aside + main");
    if (!main) return;
    main.querySelectorAll("button").forEach(function (selectButton) {
      if (selectButton.textContent.trim() !== "Select") return;
      var row = selectButton.parentElement;
      if (!row || row.dataset.aosConceptFileDrag === "true") return;
      var text = String(row.textContent || "").replace(/\s+/g, " ").trim();
      var file = files.find(function (item) { return text.indexOf(item.name) !== -1; });
      if (!file) return;
      row.dataset.aosConceptFileDrag = "true";
      row.dataset.aosFileId = file.id;
      row.classList.add("aos-concept-file-draggable");
      row.draggable = true;
      row.addEventListener("dragstart", function (event) {
        event.dataTransfer.effectAllowed = "copy";
        event.dataTransfer.setData("application/x-aos-file-id", row.dataset.aosFileId);
        event.dataTransfer.setData("text/plain", file.name);
      });
    });
  }

  function enhanceFiles() {
    var root = findFilesWindow();
    if (!root) return;
    var aside = root.querySelector("aside");
    if (!aside) return;
    var section = aside.querySelector(".aos-files-dropzone");
    if (!section) {
      section = document.createElement("section");
      section.className = "aos-files-dropzone";
      aside.appendChild(section);
      bindFilesDropzone(section);
    }
    renderFilesDropzone(section, Boolean(section.querySelector(".aos-files-dropzone-picker")));
    bindFileRows(root);
  }

  function enhance() {
    document.documentElement.classList.add("aos-concept-experience");
    createSnapUi();
    createWidgetRail();
    renderWidgetRail();
    enhanceFiles();
  }

  function scheduleEnhance() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      enhance();
    });
  }

  function start() {
    enhance();
    document.addEventListener("pointerdown", handleWindowPointerDown, true);
    document.addEventListener("pointermove", handleWindowPointerMove, true);
    document.addEventListener("pointerup", handleWindowPointerUp, true);
    document.addEventListener("pointercancel", handleWindowPointerUp, true);
    document.addEventListener("dblclick", restoreSnappedWindow, true);
    document.addEventListener("keydown", handleSnapShortcut, true);
    document.addEventListener("contextmenu", showTaskbarMenu, true);
    document.addEventListener("pointerdown", function (event) {
      if (taskbarMenu && !event.target.closest(".aos-concept-taskbar-menu")) closeTaskbarMenu();
      if (widgetRail && widgetRail.dataset.open === "true" && !event.target.closest(".aos-concept-widget-rail")) widgetRail.dataset.open = "false";
    }, true);
    window.addEventListener("blur", function () { clearSnapUi(); closeTaskbarMenu(); });
    window.addEventListener("aos-files-change", scheduleEnhance);
    new MutationObserver(scheduleEnhance).observe(document.body, {childList: true, subtree: true});
  }

  window.AOS_CONCEPT_EXPERIENCE = {
    snap: function (zone, windowElement) { applySnap(windowElement || activeWindow(), zone); },
    openWidgets: function () { createWidgetRail(); widgetRail.dataset.open = "true"; renderWidgetRail(); },
    refresh: scheduleEnhance
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once: true});
  else start();
})();
