(function () {
  "use strict";

  if (window.AOS_WIDGET_STUDIO) return;
  window.AOS_WIDGET_STUDIO = true;

  var WEATHER_WIDGET_URL = "https://a-os--weather.oneapp.dev/w";
  var WIDGETS_KEY = "aos-desktop-widgets";
  var MIGRATION_KEY = "aos-modern-widget-layout-v2";
  var ALARMS_KEY = "aos-clock-alarms";
  var STOPWATCH_KEY = "aos-clock-stopwatch";
  var LAUNCHER_POSITION_KEY = "aos-widget-launcher-position";
  var scanTimer = 0;
  var clockTimer = 0;
  var stopwatchTimer = 0;
  var alarmTimer = 0;
  var activeInteraction = null;
  var activeLauncherInteraction = null;

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }

  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch (_) {}
  }

  function notify(message) {
    window.dispatchEvent(new CustomEvent("aos-show-toast", {detail: {text: message}}));
  }

  function readStopwatch() {
    try {
      var state = JSON.parse(safeGet(STOPWATCH_KEY) || "null");
      if (state && Number.isFinite(Number(state.elapsed))) {
        return {
          elapsed: Math.max(0, Number(state.elapsed)),
          startedAt: Math.max(0, Number(state.startedAt) || 0),
          running: Boolean(state.running)
        };
      }
    } catch (_) {}
    return {elapsed: 0, startedAt: 0, running: false};
  }

  function writeStopwatch(state) {
    safeSet(STOPWATCH_KEY, JSON.stringify(state));
    updateStopwatchDisplays();
  }

  function stopwatchElapsed(state) {
    return state.elapsed + (state.running ? Math.max(0, Date.now() - state.startedAt) : 0);
  }

  function formatStopwatch(milliseconds) {
    var totalTenths = Math.floor(Math.max(0, milliseconds) / 100);
    var hours = Math.floor(totalTenths / 36000);
    var minutes = Math.floor(totalTenths / 600) % 60;
    var seconds = Math.floor(totalTenths / 10) % 60;
    var tenths = totalTenths % 10;
    return (hours ? String(hours).padStart(2, "0") + ":" : "") + String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0") + "." + tenths;
  }

  function updateStopwatchDisplays() {
    var state = readStopwatch();
    var value = formatStopwatch(stopwatchElapsed(state));
    document.querySelectorAll("[data-stopwatch-time]").forEach(function (display) {
      display.textContent = value;
    });
    document.querySelectorAll('[data-clock-command="stopwatch-toggle"]').forEach(function (button) {
      button.textContent = state.running ? "Pause" : (state.elapsed ? "Resume" : "Start");
    });
  }

  function readAlarms() {
    try {
      var alarms = JSON.parse(safeGet(ALARMS_KEY) || "[]");
      return Array.isArray(alarms) ? alarms.filter(function (alarm) {
        return alarm && /^\d{2}:\d{2}$/.test(alarm.time || "");
      }) : [];
    } catch (_) {
      return [];
    }
  }

  function writeAlarms(alarms) {
    safeSet(ALARMS_KEY, JSON.stringify(alarms));
    document.querySelectorAll('.aos-clock-panel[data-mode="alarm"]').forEach(renderAlarmPanel);
  }

  function alarmDateKey(date) {
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }

  function playAlarmSound() {
    try {
      var AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      var context = new AudioContextClass();
      [0, .24, .48].forEach(function (offset) {
        var oscillator = context.createOscillator();
        var gain = context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(740, context.currentTime + offset);
        oscillator.frequency.exponentialRampToValueAtTime(988, context.currentTime + offset + .12);
        gain.gain.setValueAtTime(.0001, context.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(.18, context.currentTime + offset + .025);
        gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + offset + .2);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(context.currentTime + offset);
        oscillator.stop(context.currentTime + offset + .22);
      });
      window.setTimeout(function () { context.close().catch(function () {}); }, 1200);
    } catch (_) {}
  }

  function showAlarm(time) {
    document.querySelectorAll(".aos-alarm-ringing").forEach(function (item) { item.remove(); });
    var alert = document.createElement("section");
    alert.className = "aos-alarm-ringing";
    alert.setAttribute("role", "alertdialog");
    alert.setAttribute("aria-label", "Alarm for " + time);
    alert.innerHTML = '<span class="aos-alarm-ring-icon" aria-hidden="true"></span><span><small>ALARM</small><strong>' + time + '</strong></span><button type="button">Dismiss</button>';
    alert.querySelector("button").addEventListener("click", function () { alert.remove(); });
    document.body.appendChild(alert);
    notify("Alarm: " + time);
    playAlarmSound();
    window.setTimeout(function () { if (alert.isConnected) alert.remove(); }, 30000);
  }

  function checkAlarms() {
    var now = new Date();
    var currentTime = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    var today = alarmDateKey(now);
    var alarms = readAlarms();
    var changed = false;
    alarms.forEach(function (alarm) {
      if (alarm.enabled !== false && alarm.time === currentTime && alarm.lastFired !== today) {
        alarm.lastFired = today;
        changed = true;
        showAlarm(alarm.time);
      }
    });
    if (changed) writeAlarms(alarms);
  }

  function renderAlarmPanel(panel) {
    if (!panel) return;
    var list = panel.querySelector("[data-alarm-list]");
    if (!list) return;
    var alarms = readAlarms();
    if (!alarms.length) {
      list.innerHTML = '<p class="aos-clock-empty">No alarms yet</p>';
      return;
    }
    list.innerHTML = alarms.map(function (alarm) {
      return '<div class="aos-clock-alarm-row" data-alarm-id="' + alarm.id + '"><button type="button" data-clock-command="alarm-toggle" aria-label="' + (alarm.enabled === false ? "Enable" : "Disable") + ' alarm"><i class="' + (alarm.enabled === false ? "" : "on") + '"></i></button><strong>' + alarm.time + '</strong><button type="button" data-clock-command="alarm-remove" aria-label="Remove alarm">Remove</button></div>';
    }).join("");
  }

  function renderClockPanel(clock, mode) {
    var panel = clock.querySelector(".aos-clock-panel");
    if (!panel) return;
    panel.hidden = false;
    panel.dataset.mode = mode;
    if (mode === "stopwatch") {
      panel.innerHTML = [
        '<header><strong>Stopwatch</strong><button type="button" data-clock-command="close" aria-label="Close stopwatch">Close</button></header>',
        '<output class="aos-stopwatch-time" data-stopwatch-time>00:00.0</output>',
        '<div class="aos-clock-panel-actions">',
        '  <button type="button" class="primary" data-clock-command="stopwatch-toggle">Start</button>',
        '  <button type="button" data-clock-command="stopwatch-reset">Reset</button>',
        '</div>'
      ].join("");
      updateStopwatchDisplays();
      return;
    }
    panel.innerHTML = [
      '<header><strong>Alarms</strong><button type="button" data-clock-command="close" aria-label="Close alarms">Close</button></header>',
      '<form class="aos-clock-alarm-form">',
      '  <input type="time" required aria-label="Alarm time">',
      '  <button type="submit" class="primary" data-clock-command="alarm-save">Add</button>',
      '</form>',
      '<div class="aos-clock-alarm-list" data-alarm-list></div>'
    ].join("");
    renderAlarmPanel(panel);
    window.setTimeout(function () {
      var input = panel.querySelector('input[type="time"]');
      if (input) input.focus();
    }, 0);
  }

  function handleClockCommand(event, clock) {
    var control = event.target.closest("[data-clock-command]");
    if (!control) return false;
    var command = control.dataset.clockCommand;
    var panel = control.closest(".aos-clock-panel");
    event.preventDefault();
    event.stopPropagation();
    if (command === "close") {
      panel.hidden = true;
    } else if (command === "stopwatch-toggle") {
      var state = readStopwatch();
      if (state.running) {
        state.elapsed = stopwatchElapsed(state);
        state.running = false;
        state.startedAt = 0;
      } else {
        state.running = true;
        state.startedAt = Date.now();
      }
      writeStopwatch(state);
    } else if (command === "stopwatch-reset") {
      writeStopwatch({elapsed: 0, startedAt: 0, running: false});
    } else if (command === "alarm-save") {
      var input = panel.querySelector('input[type="time"]');
      if (!input || !input.value) {
        if (input) input.focus();
        return true;
      }
      var alarms = readAlarms();
      alarms.push({id: "alarm-" + Date.now(), time: input.value, enabled: true, lastFired: ""});
      writeAlarms(alarms);
      notify("Alarm set for " + input.value);
    } else if (command === "alarm-toggle" || command === "alarm-remove") {
      var row = control.closest("[data-alarm-id]");
      var id = row && row.dataset.alarmId;
      var next = readAlarms();
      if (command === "alarm-remove") next = next.filter(function (alarm) { return alarm.id !== id; });
      else next = next.map(function (alarm) { return alarm.id === id ? Object.assign({}, alarm, {enabled: alarm.enabled === false}) : alarm; });
      writeAlarms(next);
    }
    return true;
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

  function launchClock(clock, mode) {
    renderClockPanel(clock, mode);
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
      '</div>',
      '<div class="aos-clock-panel" hidden></div>'
    ].join("");
    clock.addEventListener("click", function (event) {
      if (handleClockCommand(event, clock)) return;
      var button = event.target.closest("[data-clock-action]");
      if (!button) return;
      event.stopPropagation();
      launchClock(clock, button.dataset.clockAction || "stopwatch");
    });
    clock.addEventListener("submit", function (event) {
      var button = event.submitter || clock.querySelector('[data-clock-command="alarm-save"]');
      if (!button) return;
      handleClockCommand({
        target: button,
        preventDefault: function () { event.preventDefault(); },
        stopPropagation: function () { event.stopPropagation(); }
      }, clock);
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

  function readLauncherPosition() {
    try {
      var position = JSON.parse(safeGet(LAUNCHER_POSITION_KEY) || "null");
      if (position && Number.isFinite(Number(position.x)) && Number.isFinite(Number(position.y))) {
        return {x: Number(position.x), y: Number(position.y)};
      }
    } catch (_) {}
    return null;
  }

  function launcherPosition(button, desktop, x, y) {
    var desktopRect = desktop.getBoundingClientRect();
    var buttonRect = button.getBoundingClientRect();
    var width = buttonRect.width || 48;
    var height = buttonRect.height || 48;
    var padding = 8;
    var maximumX = Math.max(padding, desktopRect.width - width - padding);
    var maximumY = Math.max(padding, desktopRect.height - height - padding);
    var clamp = function (value, minimum, maximum) {
      return Math.max(minimum, Math.min(maximum, value));
    };
    var position = {
      x: clamp(Number(x) || 0, padding, maximumX),
      y: clamp(Number(y) || 0, padding, maximumY)
    };
    var shelf = desktop.querySelector(":scope > .shelf");
    if (!shelf) return position;

    var shelfRect = shelf.getBoundingClientRect();
    var gap = 10;
    var overlapsShelf = function (candidate) {
      var left = desktopRect.left + candidate.x;
      var top = desktopRect.top + candidate.y;
      return left < shelfRect.right + gap && left + width > shelfRect.left - gap &&
        top < shelfRect.bottom + gap && top + height > shelfRect.top - gap;
    };
    if (!overlapsShelf(position)) return position;

    var candidates = [
      {x: shelfRect.left - desktopRect.left - width - gap, y: position.y},
      {x: shelfRect.right - desktopRect.left + gap, y: position.y},
      {x: position.x, y: shelfRect.top - desktopRect.top - height - gap},
      {x: position.x, y: shelfRect.bottom - desktopRect.top + gap}
    ].map(function (candidate) {
      return {
        x: clamp(candidate.x, padding, maximumX),
        y: clamp(candidate.y, padding, maximumY)
      };
    }).filter(function (candidate) { return !overlapsShelf(candidate); });

    candidates.sort(function (first, second) {
      var firstDistance = Math.pow(first.x - position.x, 2) + Math.pow(first.y - position.y, 2);
      var secondDistance = Math.pow(second.x - position.x, 2) + Math.pow(second.y - position.y, 2);
      return firstDistance - secondDistance;
    });
    return candidates[0] || position;
  }

  function applyLauncherPosition(button, desktop) {
    if (activeLauncherInteraction && activeLauncherInteraction.button === button) return;
    var saved = readLauncherPosition();
    if (!saved) return;
    var position = launcherPosition(button, desktop, saved.x, saved.y);
    button.dataset.aosWidgetLauncherPositioned = "true";
    button.style.left = Math.round(position.x) + "px";
    button.style.top = Math.round(position.y) + "px";
    button.style.right = "auto";
    button.style.bottom = "auto";
    if (position.x !== saved.x || position.y !== saved.y) {
      safeSet(LAUNCHER_POSITION_KEY, JSON.stringify({x: Math.round(position.x), y: Math.round(position.y)}));
    }
  }

  function updateLauncherInteraction(event) {
    var interaction = activeLauncherInteraction;
    if (!interaction || event.pointerId !== interaction.pointerId) return;
    var dx = event.clientX - interaction.startX;
    var dy = event.clientY - interaction.startY;
    if (!interaction.moved && Math.hypot(dx, dy) < 6) return;
    interaction.moved = true;
    interaction.button.classList.add("aos-widget-launcher-moving");
    interaction.button.dataset.aosWidgetLauncherPositioned = "true";
    var position = launcherPosition(
      interaction.button,
      interaction.desktop,
      interaction.left + dx,
      interaction.top + dy
    );
    interaction.button.style.left = Math.round(position.x) + "px";
    interaction.button.style.top = Math.round(position.y) + "px";
    interaction.button.style.right = "auto";
    interaction.button.style.bottom = "auto";
    event.preventDefault();
    event.stopPropagation();
  }

  function finishLauncherInteraction(event) {
    var interaction = activeLauncherInteraction;
    if (!interaction || event.pointerId !== interaction.pointerId) return;
    activeLauncherInteraction = null;
    window.removeEventListener("pointermove", updateLauncherInteraction, true);
    window.removeEventListener("pointerup", finishLauncherInteraction, true);
    window.removeEventListener("pointercancel", finishLauncherInteraction, true);
    interaction.button.classList.remove("aos-widget-launcher-moving");
    try { interaction.button.releasePointerCapture(event.pointerId); } catch (_) {}
    if (interaction.moved) {
      var position = {
        x: Math.round(parseFloat(interaction.button.style.left) || 0),
        y: Math.round(parseFloat(interaction.button.style.top) || 0)
      };
      interaction.button.dataset.aosSuppressClickUntil = String(Date.now() + 250);
      safeSet(LAUNCHER_POSITION_KEY, JSON.stringify(position));
      refreshCollisionLayout();
      event.preventDefault();
      event.stopPropagation();
    }
  }

  function startLauncherInteraction(event, button, desktop) {
    if (event.button !== 0 || activeLauncherInteraction) return;
    var buttonRect = button.getBoundingClientRect();
    var desktopRect = desktop.getBoundingClientRect();
    activeLauncherInteraction = {
      button: button,
      desktop: desktop,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      left: buttonRect.left - desktopRect.left,
      top: buttonRect.top - desktopRect.top,
      moved: false
    };
    try { button.setPointerCapture(event.pointerId); } catch (_) {}
    window.addEventListener("pointermove", updateLauncherInteraction, true);
    window.addEventListener("pointerup", finishLauncherInteraction, true);
    window.addEventListener("pointercancel", finishLauncherInteraction, true);
    event.stopPropagation();
  }

  function ensureWidgetLaunchers() {
    document.querySelectorAll(".desktop").forEach(function (desktop) {
      var existing = desktop.querySelector(":scope > .aos-widget-launcher");
      if (existing) {
        applyLauncherPosition(existing, desktop);
        return;
      }
      var button = document.createElement("button");
      button.type = "button";
      button.className = "aos-widget-launcher";
      button.setAttribute("aria-label", "Add widgets");
      button.title = "Add widgets";
      button.innerHTML = '<span class="aos-widget-launcher-icon" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b></span>';
      button.addEventListener("pointerdown", function (event) {
        startLauncherInteraction(event, button, desktop);
      });
      button.addEventListener("click", function (event) {
        if (Number(button.dataset.aosSuppressClickUntil || 0) > Date.now()) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        event.stopPropagation();
        window.dispatchEvent(new CustomEvent("aos-open-widget-manager"));
      });
      desktop.appendChild(button);
      applyLauncherPosition(button, desktop);
    });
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
    ensureWidgetLaunchers();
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
  stopwatchTimer = window.setInterval(updateStopwatchDisplays, 100);
  alarmTimer = window.setInterval(checkAlarms, 1000);
  checkAlarms();
  window.addEventListener("beforeunload", function () {
    window.clearInterval(clockTimer);
    window.clearInterval(stopwatchTimer);
    window.clearInterval(alarmTimer);
  }, {once: true});
  scheduleScan();

  window.AOS_WIDGETS = {
    weatherUrl: WEATHER_WIDGET_URL,
    launcherPositionKey: LAUNCHER_POSITION_KEY,
    refresh: scan
  };
})();
