(function () {
  "use strict";

  // Retire the old built-in account without resetting personal workspaces.
  var name = "SYS User";
  var folderId = "aos-sys-user-home";
  var launcherId = "aos-sys-user-open-app";

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (_) { return null; }
  }

  function cleanFiles(items) {
    if (!Array.isArray(items)) return items;
    var remaining = items.filter(function (item) { return !item || item.id !== launcherId; });
    // Keep a populated SYSUSER folder so files saved there remain accessible.
    if (!remaining.some(function (item) { return item && item.parent === folderId; })) {
      remaining = remaining.filter(function (item) { return !item || item.id !== folderId; });
    }
    return remaining;
  }

  try {
    sessionStorage.removeItem("aos-sys-user-session");
    var profiles = read("aos-profiles");
    if (Array.isArray(profiles)) {
      var remaining = profiles.filter(function (profile) {
        return (typeof profile === "string" ? profile : profile && profile.name) !== name;
      });
      if (remaining.length !== profiles.length) localStorage.setItem("aos-profiles", JSON.stringify(remaining));
    }
    // Older builds made SYS User a selectable profile. Return to the normal
    // sign-in/setup flow rather than silently signing in as someone else.
    if (localStorage.getItem("aos-profile") === name) {
      ["aos-profile", "aos-email", "aos-password", "aos-configured"].forEach(function (key) {
        localStorage.removeItem(key);
      });
    }
    localStorage.removeItem("aos-profile-password-SYS%20User");
    var files = read("aos-files");
    var cleaned = cleanFiles(files);
    if (JSON.stringify(cleaned) !== JSON.stringify(files)) localStorage.setItem("aos-files", JSON.stringify(cleaned));

    // Saved profiles can restore the generated launcher on their next switch.
    for (var index = 0; index < localStorage.length; index += 1) {
      var key = localStorage.key(index);
      if (!key || key.indexOf("aos-profile-workspace-") !== 0) continue;
      var workspace = read(key);
      if (!workspace || typeof workspace !== "object" || typeof workspace["aos-files"] !== "string") continue;
      try {
        var saved = JSON.parse(workspace["aos-files"]);
        var updated = cleanFiles(saved);
        if (JSON.stringify(updated) !== JSON.stringify(saved)) {
          workspace["aos-files"] = JSON.stringify(updated);
          localStorage.setItem(key, JSON.stringify(workspace));
        }
      } catch (_) { /* Keep malformed saved data untouched. */ }
    }
  } catch (_) { /* Storage restrictions must not prevent the desktop loading. */ }
})();
