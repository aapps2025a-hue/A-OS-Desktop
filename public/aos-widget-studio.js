(function () {
  "use strict";

  if (window.AOS_WIDGET_STUDIO) return;
  window.AOS_WIDGET_STUDIO = true;

  var WEATHER_WIDGET_URL = "https://a-os--weather.oneapp.dev/w";
  var WIDGETS_KEY = "aos-desktop-widgets";
  var MIGRATION_KEY = "aos-modern-widget-layout-v2";
  var scanTimer = 0;
  var clockTimer = 0;

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }

  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch (_) {}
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
    var labels = Array.from(widget.querySelectorAll("span.truncate"));
    var title = labels.map(function (label) { return (label.textContent || "").trim(); }).find(Boolean) || "";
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
        frame.allow = "geolocation";
        frame.dataset.aosWeatherUrl = WEATHER_WIDGET_URL;
      }
      if (!widget.querySelector(".aos-modern-weather")) widget.appendChild(weatherMarkup());
    }

    if (kind === "clock" && !widget.querySelector(".aos-modern-clock")) {
      widget.appendChild(clockMarkup());
      updateClocks();
    }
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
