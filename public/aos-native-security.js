(function () {
  "use strict";
  var nativeDevice = new URLSearchParams(location.search).get("aosLiveIso") === "1";
  var state = null;
  var notified = false;

  function description() {
    if (!nativeDevice) return "Browser checks only. Device keys and Linux scanning require the installed A-OS security service.";
    if (!state) return "Native security status is unavailable.";
    var boot = state.boot || {};
    return [
      "Boot check: " + (boot.status || "unavailable") + ".",
      "Device key: " + (boot.key === "tpm" ? "protected by TPM" : "unavailable") + ".",
      "Malware scanner: " + (state.scanner || "unavailable") + ".",
      "File access protection: " + (state.onAccess ? "running" : "unavailable") + "."
    ].join(" ");
  }

  function render() {
    document.querySelectorAll(".security.aos-security-dashboard").forEach(function (root) {
      var section = root.querySelector("[data-aos-native-security]");
      if (!section) {
        section = document.createElement("section");
        section.setAttribute("data-aos-native-security", "");
        section.style.cssText = "padding:16px 24px;border-top:1px solid currentColor;overflow-wrap:anywhere";
        root.appendChild(section);
      }
      var summary = description();
      var details = state && state.boot && state.boot.issues || [];
      var events = state && state.events || [];
      var text = summary + (details.length ? " " + details.join(" ") : "");
      if (events.length) text += " Recent blocked items: " + events.slice(-4).map(function (event) {
        return event.name + " (" + event.action + ")";
      }).join(", ") + ".";
      if (section.textContent !== text) section.textContent = text;
    });
  }

  function showBootReport() {
    if (notified || !state || !document.body) return;
    var issues = state.boot && state.boot.issues || [];
    var events = state.events || [];
    if (!issues.length && !events.length && state.onAccess && state.scanner === "ready") return;
    notified = true;
    var dialog = document.createElement("dialog");
    dialog.id = "aos-native-security-report";
    dialog.style.cssText = "position:fixed;inset:0;margin:auto;max-width:540px;width:calc(100% - 48px);max-height:80vh;overflow:auto;box-sizing:border-box;border:1px solid #738b92;border-radius:8px;padding:24px;background:#f4fbfc;color:#10282d;font:inherit";
    var title = document.createElement("h2");
    title.textContent = "A-OS boot security report";
    title.style.cssText = "font-size:22px;margin:0 0 16px";
    var summary = document.createElement("p");
    summary.textContent = description();
    summary.style.margin = "0 0 16px";
    dialog.append(title, summary);
    var list = document.createElement("ul");
    list.style.cssText = "list-style:disc;padding-left:20px;margin:0 0 20px";
    issues.concat(events.slice(-10).map(function (event) {
      return event.name + ": " + event.action + ". " + event.reason;
    })).forEach(function (message) {
      var item = document.createElement("li");
      item.textContent = message;
      item.style.overflowWrap = "anywhere";
      list.appendChild(item);
    });
    dialog.appendChild(list);
    var done = document.createElement("button");
    done.textContent = "Done";
    done.style.cssText = "padding:8px 18px;font:inherit;border:1px solid #54777e;border-radius:6px;background:#d2f0f6;color:#10282d";
    done.addEventListener("click", function () { dialog.close(); dialog.remove(); });
    dialog.appendChild(done);
    document.body.appendChild(dialog);
    dialog.showModal();
  }

  function refresh() {
    if (!nativeDevice || !window.AOS_NATIVE_BRIDGE) return Promise.resolve(null);
    return window.AOS_NATIVE_BRIDGE.request("/__aos/security/status").then(function (value) {
      state = value;
      render();
      showBootReport();
      return value;
    }).catch(function () {
      state = {scanner: "unavailable", onAccess: false, events: [],
        boot: {status: "unavailable", key: "unavailable", issues: ["The native security service did not respond."]}};
      render();
      showBootReport();
      return state;
    });
  }

  window.AOS_DEVICE_SECURITY = {refresh: refresh, getStatus: function () { return state; }};
  function start() {
    new MutationObserver(render).observe(document.body, {childList: true, subtree: true});
    render();
    window.setTimeout(refresh, 4500);
    if (nativeDevice) {
      window.setInterval(function () { if (!document.hidden) refresh(); }, 30000);
      document.addEventListener("visibilitychange", function () { if (!document.hidden) refresh(); });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once: true});
  else start();
})();
