(function () {
  "use strict";

  if (window.AOS_WIDGET_STUDIO) return;
  window.AOS_WIDGET_STUDIO = true;

  var WEATHER_WIDGET_URL = "https://a-os--weather.oneapp.dev/w";
  var WIDGETS_KEY = "aos-desktop-widgets";
  var MIGRATION_KEY = "aos-modern-widget-layout-v2";
  var scanTimer = 0;
  var clockTimer = 0;
  var activeInteraction = null;

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }

  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch (_) {}
  }

  function readWidgets() {
    try {
      var widgets = JSON.parse(safeGet(WIDGETS_KEY) || "[]");
      return Array.isArray(widgets) ? widgets : [];
    } catch (_) {
      return [];
    }
  }

  function widgetTitle(widget) {
    var labels = Array.from(widget.querySelectorAll("span.truncate"));
    return labels.map(function (label) { return (label.textContent || "").trim(); }).find(Boolean) || "";
  }

  function widgetRecord(widget, widgets) {
    if (widget.dataset.aosWidgetId) {
      var assigned = widgets.find(function (item) { return item.id === widget.dataset.aosWidgetId; });
      if (assigned) return assigned;
    }
    var layer = widget.parentElement;
    var children = layer ? Array.from(layer.children).filter(function (item) {
      return item instanceof HTMLElement && !item.classList.contains("aos-widget-control");
    }) : [];
    var indexed = widgets[children.indexOf(widget)];
    var title = widgetTitle(widget);
    var record = indexed && (!title || indexed.title === title) ? indexed : widgets.find(function (item) {
      return item.title === title && !children.some(function (child) {
        return child !== widget && child.dataset.aosWidgetId === item.id;
      });
    });
    if (record) widget.dataset.aosWidgetId = record.id;
    return record || null;
  }

  function persistGeometry(widget, geometry) {
    var widgets = readWidgets();
    var record = widgetRecord(widget, widgets);
    if (!record) return false;
    var next = widgets.map(function (item) {
      return item.id === record.id ? Object.assign({}, item, geometry) : item;
    });
    safeSet(WIDGETS_KEY, JSON.stringify(next));
    safeRemove("aos-widget-safe-positions");
    window.dispatchEvent(new Event("aos-widgets-changed"));
    return true;
  }

  function widgetLimits(widget) {
    var kind = widget.dataset.aosWidgetKind || "custom";
    if (kind === "weather") return {width: 220, height: 82};
    if (kind === "clock") return {width: 220, height: 210};
    return {width: 170, height: 90};
  }

  function finishInteraction(event) {
    if (!activeInteraction) return;
    var interaction = activeInteraction;
    activeInteraction = null;
    window.removeEventListener("pointermove", updateInteraction, true);
    window.removeEventListener("pointerup", finishInteraction, true);
    window.removeEventListener("pointercancel", finishInteraction, true);
    interaction.widget.classList.remove("aos-widget-interacting");
    interaction.layer.dataset.aosWidgetDragging = "false";
    try { interaction.handle.releasePointerCapture(event.pointerId); } catch (_) {}
    persistGeometry(interaction.widget, {
      x: Math.round(parseFloat(interaction.widget.style.left) || 0),
      y: Math.round(parseFloat(interaction.widget.style.top) || 0),
      width: Math.round(interaction.widget.getBoundingClientRect().width),
      height: Math.round(interaction.widget.getBoundingClientRect().height)
    });
    refreshCollisionLayout();
  }

  function updateInteraction(event) {
    if (!activeInteraction || event.pointerId !== activeInteraction.pointerId) return;
    var state = activeInteraction;
    var dx = event.clientX - state.startX;
    var dy = event.clientY - state.startY;
    if (state.mode === "move") {
      var maximumX = Math.max(8, state.layerWidth - state.width - 8);
      var maximumY = Math.max(8, state.layerHeight - state.height - 8);
      state.widget.style.left = Math.round(Math.max(8, Math.min(maximumX, state.left + dx))) + "px";
      state.widget.style.top = Math.round(Math.max(8, Math.min(maximumY, state.top + dy))) + "px";
    } else {
      var limits = widgetLimits(state.widget);
      var maximumWidth = Math.max(limits.width, state.layerWidth - state.left - 8);
      var maximumHeight = Math.max(limits.height, state.layerHeight - state.top - 8);
      state.widget.style.width = Math.round(Math.max(limits.width, Math.min(maximumWidth, state.width + dx))) + "px";
      state.widget.style.height = Math.round(Math.max(limits.height, Math.min(maximumHeight, state.height + dy))) + "px";
    }
    event.preventDefault();
  }

  function startInteraction(event, widget, mode, handle) {
    if (event.button !== 0 || activeInteraction) return;
    var layer = widget.parentElement;
    if (!layer) return;
    var widgetRect = widget.getBoundingClientRect();
    var layerRect = layer.getBoundingClientRect();
    activeInteraction = {
      mode: mode,
      widget: widget,
      layer: layer,
      handle: handle,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      left: parseFloat(widget.style.left) || widgetRect.left - layerRect.left,
      top: parseFloat(widget.style.top) || widgetRect.top - layerRect.top,
      width: widgetRect.width,
      height: widgetRect.height,
      layerWidth: layerRect.width,
      layerHeight: layerRect.height
    };
    layer.dataset.aosWidgetDragging = "true";
    widget.classList.add("aos-widget-interacting");
    try { handle.setPointerCapture(event.pointerId); } catch (_) {}
    window.addEventListener("pointermove", updateInteraction, true);
    window.addEventListener("pointerup", finishInteraction, true);
    window.addEventListener("pointercancel", finishInteraction, true);
    event.preventDefault();
    event.stopPropagation();
  }

  function nudgeWidget(event, widget, mode) {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    var step = event.shiftKey ? 2 : 12;
    var dx = event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0;
    var dy = event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0;
    var layer = widget.parentElement;
    if (!layer) return;
    var limits = widgetLimits(widget);
    var left = parseFloat(widget.style.left) || 0;
    var top = parseFloat(widget.style.top) || 0;
    var width = widget.getBoundingClientRect().width;
    var height = widget.getBoundingClientRect().height;
    if (mode === "move") {
      left = Math.max(8, Math.min(layer.clientWidth - width - 8, left + dx));
      top = Math.max(8, Math.min(layer.clientHeight - height - 8, top + dy));
      widget.style.left = Math.round(left) + "px";
      widget.style.top = Math.round(top) + "px";
    } else {
      width = Math.max(limits.width, Math.min(layer.clientWidth - left - 8, width + dx));
      height = Math.max(limits.height, Math.min(layer.clientHeight - top - 8, height + dy));
      widget.style.width = Math.round(width) + "px";
      widget.style.height = Math.round(height) + "px";
    }
    persistGeometry(widget, {x: Math.round(left), y: Math.round(top), width: Math.round(width), height: Math.round(height)});
    refreshCollisionLayout();
    event.preventDefault();
    event.stopPropagation();
  }

  function addInteractionControls(widget) {
    if (widget.querySelector(":scope > [data-aos-widget-move]")) return;
    var move = document.createElement("button");
    move.type = "button";
    move.className = "aos-widget-control aos-widget-move";
    move.dataset.aosWidgetMove = "true";
    move.setAttribute("aria-label", "Move widget");
    move.title = "Drag to move widget";
    move.innerHTML = '<span aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>';

    var resize = document.createElement("button");
    resize.type = "button";
    resize.className = "aos-widget-control aos-widget-resize";
    resize.dataset.aosWidgetResize = "true";
    resize.setAttribute("aria-label", "Resize widget");
    resize.title = "Drag to resize widget";

    move.addEventListener("pointerdown", function (event) { startInteraction(event, widget, "move", move); });
    resize.addEventListener("pointerdown", function (event) { startInteraction(event, widget, "resize", resize); });
    move.addEventListener("keydown", function (event) { nudgeWidget(event, widget, "move"); });
    resize.addEventListener("keydown", function (event) { nudgeWidget(event, widget, "resize"); });
    widget.appendChild(move);
    widget.appendChild(resize);
  }

  function refreshCollisionLayout() {
    [80, 240, 520].forEach(function (delay) {
      window.setTimeout(function () {
        safeRemove("aos-widget-safe-positions");
        if (window.AOS_TASKBAR_STUDIO && typeof window.AOS_TASKBAR_STUDIO.resolveWidgets === "function") {
          window.AOS_TASKBAR_STUDIO.resolveWidgets();
        }
      }, delay);
    });
  }

  function weatherDescription(code) {
    if (code === 0) return {label: "clear", icon: "☀️"};
    if (code <= 3) return {label: "partly cloudy", icon: "⛅"};
    if (code === 45 || code === 48) return {label: "fog", icon: "🌫️"};
    if (code >= 51 && code <= 67) return {label: "rain", icon: "🌧️"};
    if (code >= 71 && code <= 77) return {label: "snow", icon: "🌨️"};
    if (code >= 80 && code <= 82) return {label: "showers", icon: "🌦️"};
    if (code >= 85 && code <= 86) return {label: "snow showers", icon: "🌨️"};
    if (code >= 95) return {label: "thunderstorm", icon: "⛈️"};
    return {label: "current weather", icon: "🌤️"};
  }

  async function loadWeatherSummary(summary) {
    if (!summary || summary.dataset.loading === "true") return;
    summary.dataset.loading = "true";
    var temperature = summary.querySelector("[data-weather-temperature]");
    var place = summary.querySelector("[data-weather-place]");
    var icon = summary.querySelector("[data-weather-icon]");
    var latitude = Number(safeGet("aos-weather-lat") || 51.5072);
    var longitude = Number(safeGet("aos-weather-lon") || -0.1276);
    var locationName = safeGet("aos-weather-place") || "London";
    try {
      var params = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current: "temperature_2m,weather_code",
        timezone: "auto"
      });
      var response = await fetch("https://api.open-meteo.com/v1/forecast?" + params.toString(), {cache: "no-store"});
      if (!response.ok) throw new Error("Weather unavailable");
      var data = await response.json();
      var current = data.current || {};
      var details = weatherDescription(Number(current.weather_code));
      temperature.textContent = Math.round(Number(current.temperature_2m)) + "°C · " + details.label;
      place.textContent = locationName;
      icon.textContent = details.icon;
      summary.dataset.state = "ready";
    } catch (_) {
      temperature.textContent = "Weather unavailable";
      place.textContent = locationName;
      icon.textContent = "🌤️";
      summary.dataset.state = "offline";
    } finally {
      summary.dataset.loading = "false";
    }
  }

  function weatherMarkup() {
    var summary = document.createElement("button");
    summary.type = "button";
    summary.className = "aos-modern-weather";
    summary.setAttribute("aria-label", "Refresh local weather");
    summary.title = "Weather from " + WEATHER_WIDGET_URL;
    summary.innerHTML = [
      '<span class="aos-modern-weather-icon" data-weather-icon aria-hidden="true">🌤️</span>',
      '<span class="aos-modern-weather-copy">',
      '  <strong data-weather-temperature>Loading weather</strong>',
      '  <span data-weather-place>London</span>',
      '</span>'
    ].join("");
    summary.addEventListener("click", function (event) {
      event.stopPropagation();
      loadWeatherSummary(summary);
    });
    loadWeatherSummary(summary);
    return summary;
  }

  function widgetKind(widget) {
    var title = widgetTitle(widget);
    if (/weather station/i.test(title)) return "weather";
    if (/digital clock/i.test(title)) return "clock";
    if (/system monitor/i.test(title)) return "system";
    return title ? title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : "custom";
  }

  function launchClock(mode) {
    var button = Array.from(document.querySelectorAll("button")).find(function (candidate) {
      if (candidate.closest("#aos-desktop-widgets-layer")) return false;
      var label = (candidate.getAttribute("aria-label") || candidate.getAttribute("title") || "").trim();
      return /^clock$/i.test(label);
    });
    if (button) button.click();
    window.dispatchEvent(new CustomEvent("aos-clock-request", {detail: {mode: mode}}));
  }

  function clockMarkup() {
    var clock = document.createElement("section");
    clock.className = "aos-modern-clock";
    clock.setAttribute("aria-label", "Clock widget");
    clock.innerHTML = [
      '<time aria-label="Current time">--:--</time>',
      '<div class="aos-modern-clock-date"></div>',
      '<div class="aos-modern-clock-actions">',
      '  <button type="button" data-clock-action="stopwatch">Stopwatch</button>',
      '  <button type="button" data-clock-action="alarm">Add Alarm +</button>',
      '</div>'
    ].join("");
    clock.querySelectorAll("[data-clock-action]").forEach(function (button) {
      button.addEventListener("click", function (event) {
        event.stopPropagation();
        launchClock(button.dataset.clockAction || "clock");
      });
    });
    return clock;
  }

  function updateClocks() {
    var now = new Date();
    var time = now.toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"});
    var date = now.toLocaleDateString([], {weekday: "long", day: "numeric", month: "long"});
    document.querySelectorAll(".aos-modern-clock").forEach(function (clock) {
      var timeElement = clock.querySelector("time");
      var dateElement = clock.querySelector(".aos-modern-clock-date");
      if (timeElement) timeElement.textContent = time;
      if (dateElement) dateElement.textContent = date;
    });
  }

  function decorateWidget(widget) {
    if (!(widget instanceof HTMLElement)) return;
    var kind = widgetKind(widget);
    widget.dataset.aosWidgetModern = "true";
    widget.dataset.aosWidgetKind = kind;

    if (kind === "weather") {
      var frame = widget.querySelector('iframe[title="A-OS Weather Station"]');
      if (frame) {
        if (frame.src !== WEATHER_WIDGET_URL) frame.src = WEATHER_WIDGET_URL;
        frame.allow = "geolocation *";
        frame.dataset.aosWeatherUrl = WEATHER_WIDGET_URL;
        frame.addEventListener("load", function () { widget.dataset.aosWeatherEmbed = "loaded"; }, {once: true});
      }
      if (!widget.querySelector(".aos-modern-weather")) widget.appendChild(weatherMarkup());
    }

    if (kind === "clock" && !widget.querySelector(".aos-modern-clock")) {
      widget.appendChild(clockMarkup());
      updateClocks();
    }

    widgetRecord(widget, readWidgets());
    addInteractionControls(widget);
  }

  function migrateDefaultWidgets(layer) {
    if (safeGet(MIGRATION_KEY) === "done") return;
    var raw = safeGet(WIDGETS_KEY);
    if (!raw) return;
    try {
      var widgets = JSON.parse(raw);
      if (!Array.isArray(widgets)) return;
      var clock = widgets.find(function (widget) { return widget.id === "widget-clock-init"; });
      var weather = widgets.find(function (widget) { return widget.id === "widget-weather-init"; });
      var system = widgets.find(function (widget) { return widget.id === "widget-sysmon-init"; });
      var untouched = clock && weather && system &&
        Number(clock.x) === 140 && Number(clock.y) === 25 &&
        Number(weather.x) === 140 && Number(weather.y) === 160 &&
        Number(system.x) === 365 && Number(system.y) === 25;
      var firstPass = clock && weather &&
        Number(clock.width) === 296 && Number(clock.height) === 280 &&
        Number(weather.width) === 296 && Number(weather.height) === 100;

      if (untouched || firstPass) {
        var right = Math.max(12, window.innerWidth - 316);
        widgets = widgets.filter(function (widget) { return widget.id !== "widget-sysmon-init"; }).map(function (widget) {
          if (widget.id === "widget-weather-init") return Object.assign({}, widget, {x: right, y: 48, width: 296, height: 100});
          if (widget.id === "widget-clock-init") return Object.assign({}, widget, {x: right, y: 164, width: 296, height: 280});
          return widget;
        });
        safeRemove("aos-widget-safe-positions");
        safeSet(WIDGETS_KEY, JSON.stringify(widgets));
        window.dispatchEvent(new Event("aos-widgets-changed"));
        refreshCollisionLayout();
      }
      safeSet(MIGRATION_KEY, "done");
    } catch (_) {}
  }

  function scan() {
    var layer = document.querySelector("#aos-desktop-widgets-layer");
    if (!layer) return;
    migrateDefaultWidgets(layer);
    Array.from(layer.children).forEach(decorateWidget);
  }

  function scheduleScan() {
    window.clearTimeout(scanTimer);
    scanTimer = window.setTimeout(scan, 30);
  }

  var observer = new MutationObserver(scheduleScan);
  observer.observe(document.documentElement, {childList: true, subtree: true});
  window.addEventListener("aos-widgets-changed", scheduleScan);
  window.addEventListener("resize", scheduleScan);
  clockTimer = window.setInterval(updateClocks, 1000);
  window.addEventListener("beforeunload", function () { window.clearInterval(clockTimer); }, {once: true});
  scheduleScan();

  window.AOS_WIDGETS = {
    weatherUrl: WEATHER_WIDGET_URL,
    refresh: scan
  };
})();
