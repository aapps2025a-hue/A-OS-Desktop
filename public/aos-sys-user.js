(function () {
  "use strict";

  if (window.AOS_SYS_USER) return;

  var PROFILE_NAME = "SYS User";
  var PROFILE_EMAIL = "sys@a-os.local";
  var DEFAULT_PASSWORD = "AOS4-SYS";
  var PROFILE_KEY = "aos-profiles";
  var FILES_KEY = "aos-files";
  var APP_KEYS = ["aos-dev-apps", "aos-installed-apps"];
  var WIDGET_KEY = "aos-desktop-widgets";
  var SHORTCUT_KEY = "aos-taskbar-desktop-shortcuts";
  var startedAt = Date.now();
  var scanQueued = false;
  var clockTimer = 0;

  function parse(value, fallback) {
    try { return JSON.parse(value); } catch (_) { return fallback; }
  }

  function readArray(key) {
    var value = parse(localStorage.getItem(key) || "[]", []);
    return Array.isArray(value) ? value : [];
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function passwordKey(name) {
    return "aos-profile-password-" + encodeURIComponent(name || PROFILE_NAME);
  }

  function workspaceKey(name) {
    return "aos-profile-workspace-" + encodeURIComponent(name || PROFILE_NAME);
  }

  function profileName() {
    return localStorage.getItem("aos-profile") || "Person";
  }

  function isSysUser() {
    return profileName() === PROFILE_NAME;
  }

  function ensureProfile() {
    var profiles = readArray(PROFILE_KEY).map(function (profile, index) {
      if (typeof profile === "string") return {name: profile, email: "", role: index === 0 ? "administrator" : "standard"};
      return profile && typeof profile === "object" ? profile : null;
    }).filter(Boolean);
    var sys = profiles.find(function (profile) { return profile.name === PROFILE_NAME; });
    if (!sys) {
      sys = {name: PROFILE_NAME, email: PROFILE_EMAIL, role: "administrator", system: true};
      profiles.push(sys);
    } else {
      sys.email = sys.email || PROFILE_EMAIL;
      sys.role = "administrator";
      sys.system = true;
    }
    writeJson(PROFILE_KEY, profiles);
    if (localStorage.getItem(passwordKey(PROFILE_NAME)) === null) localStorage.setItem(passwordKey(PROFILE_NAME), DEFAULT_PASSWORD);
    if (localStorage.getItem(workspaceKey(PROFILE_NAME)) === null) localStorage.setItem(workspaceKey(PROFILE_NAME), "{}");
    return sys;
  }

  function notify(message) {
    window.dispatchEvent(new CustomEvent("aos-notification", {detail: {message: String(message)}}));
  }

  function requireSys() {
    if (!isSysUser()) throw new Error("This action requires the SYS User administrator profile.");
  }

  function confirmAction(message, phrase) {
    if (!phrase) return window.confirm(message);
    return window.prompt(message + "\n\nType " + phrase + " to continue.") === phrase;
  }

  function storageKeys() {
    var keys = [];
    for (var index = 0; index < localStorage.length; index += 1) {
      var key = localStorage.key(index);
      if (key) keys.push(key);
    }
    return keys;
  }

  function clearMatchingKeys(pattern) {
    var keys = storageKeys().filter(function (key) { return pattern.test(key); });
    keys.forEach(function (key) { localStorage.removeItem(key); });
    return keys.length;
  }

  function clearLogs() {
    requireSys();
    return clearMatchingKeys(/(?:^|-)aos-(?:system-)?(?:log|logs|audit|recent|terminal-history)|(?:log|history)$/i);
  }

  function clearBranding() {
    requireSys();
    var keys = [
      "aos-custom-logo", "aos-custom-name", "aos-custom-html", "aos-icon-pack",
      "aos-pointer-image", "aos-profile-avatar-type", "aos-profile-avatar-letter",
      "aos-profile-avatar-color", "aos-shelf-button-symbol"
    ];
    var removed = 0;
    keys.forEach(function (key) {
      if (localStorage.getItem(key) !== null) removed += 1;
      localStorage.removeItem(key);
    });
    return removed;
  }

  function clearApps() {
    requireSys();
    var removed = 0;
    APP_KEYS.forEach(function (key) {
      removed += readArray(key).length;
      localStorage.setItem(key, "[]");
    });
    window.dispatchEvent(new CustomEvent("aos-installed-apps-changed"));
    return removed;
  }

  function clearWidgets() {
    requireSys();
    var removed = readArray(WIDGET_KEY).length;
    localStorage.setItem(WIDGET_KEY, "[]");
    localStorage.removeItem("aos-widget-safe-positions");
    window.dispatchEvent(new CustomEvent("aos-widgets-change"));
    return removed;
  }

  function resetTaskbar() {
    requireSys();
    ["aos-taskbar-layout", "aos-taskbar-size", "aos-taskbar-order", "aos-shelf-position", "aos-taskbar-browser-pins"].forEach(function (key) {
      localStorage.removeItem(key);
    });
    return "Taskbar layout and pins were reset.";
  }

  function clearSessionData() {
    requireSys();
    var removed = 0;
    ["aos-clipboard-history", "aos-cloud-clipboard", "aos-notifications", "aos-recent-files"].forEach(function (key) {
      if (localStorage.getItem(key) !== null) removed += 1;
      localStorage.removeItem(key);
    });
    return removed;
  }

  function safeSettingsReset() {
    requireSys();
    var protectedKeys = /^(?:aos-profiles|aos-profile|aos-profile-password-|aos-profile-workspace-|aos-files|aos-device|aos-configured|aos-account-|aos-aapplications-session)/i;
    var removed = 0;
    storageKeys().forEach(function (key) {
      if (key.indexOf("aos-") !== 0 || protectedKeys.test(key)) return;
      localStorage.removeItem(key);
      removed += 1;
    });
    return removed;
  }

  function files() {
    return readArray(FILES_KEY).filter(function (file) { return file && !file.__deletedAt; });
  }

  function saveFiles(items) {
    writeJson(FILES_KEY, items);
    window.dispatchEvent(new CustomEvent("aos-files-change"));
  }

  function fileByName(name) {
    var wanted = String(name || "").toLowerCase();
    return files().find(function (file) { return String(file.name || "").toLowerCase() === wanted; });
  }

  function tokenize(value) {
    var tokens = [];
    String(value || "").replace(/"([^"]*)"|'([^']*)'|(\S+)/g, function (_, doubleQuoted, singleQuoted, plain) {
      tokens.push(doubleQuoted !== undefined ? doubleQuoted : singleQuoted !== undefined ? singleQuoted : plain);
      return "";
    });
    return tokens;
  }

  function humanBytes(bytes) {
    if (!bytes) return "0 B";
    var units = ["B", "KB", "MB", "GB"];
    var value = Number(bytes);
    var index = 0;
    while (value >= 1024 && index < units.length - 1) { value /= 1024; index += 1; }
    return value.toFixed(index ? 1 : 0) + " " + units[index];
  }

  function terminalMain(terminal) {
    return terminal && terminal.querySelector("main");
  }

  function appendTerminal(terminal, lines) {
    var main = terminalMain(terminal);
    if (!main) return;
    lines.forEach(function (line) {
      var row = document.createElement("div");
      row.dataset.aosSysTerminal = "true";
      row.textContent = String(line);
      main.appendChild(row);
    });
    main.scrollTop = main.scrollHeight;
  }

  function commandHelp() {
    return [
      "A-OS Terminal 4.0 - SYS command set (42 commands)",
      "help  whoami  status  version  uptime  date  time  echo <text>  pwd  clear",
      "ls  tree  cat <file>  find <text>  grep <text> <file>  touch <file>  mkdir <folder>",
      "rm <file>  cp <source> <copy>  mv <source> <name>  storage",
      "users  user remove <name>  password change  apps  app remove <name>",
      "widgets  widgets clear  shortcuts  shortcut remove <name>",
      "logs  logs clear  branding clear  clipboard clear  history clear",
      "notifications clear  wallpaper reset  taskbar reset  cache clear",
      "settings export  settings reset  reboot",
      "Administrator changes require the SYS User profile and confirmation."
    ];
  }

  function commandNeedsSys(name) {
    return ["rm", "cp", "mv", "touch", "mkdir", "user", "password", "app", "widgets", "shortcut", "logs", "branding", "clipboard", "history", "notifications", "wallpaper", "taskbar", "cache", "settings", "reboot"].indexOf(name) >= 0;
  }

  function removeNamedApp(name) {
    requireSys();
    var removed = 0;
    APP_KEYS.forEach(function (key) {
      var apps = readArray(key);
      var next = apps.filter(function (app) {
        var matches = String(app && (app.name || app.slug || app.id) || "").toLowerCase() === String(name || "").toLowerCase();
        if (matches) removed += 1;
        return !matches;
      });
      writeJson(key, next);
    });
    if (removed) window.dispatchEvent(new CustomEvent("aos-installed-apps-changed"));
    return removed;
  }

  function exportSettings() {
    var payload = {};
    storageKeys().filter(function (key) { return key.indexOf("aos-") === 0 && key.indexOf("password") < 0 && key.indexOf("token") < 0; }).forEach(function (key) {
      payload[key] = localStorage.getItem(key);
    });
    var blob = new Blob([JSON.stringify(payload, null, 2)], {type: "application/json"});
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "A-OS-settings-" + new Date().toISOString().slice(0, 10) + ".json";
    link.click();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
    return Object.keys(payload).length;
  }

  function runCommand(raw, terminal) {
    var value = String(raw || "").trim().replace(/^\//, "");
    var tokens = tokenize(value);
    var name = String(tokens.shift() || "").toLowerCase();
    var sub = String(tokens[0] || "").toLowerCase();
    if (!name) return false;
    var recognized = [
      "help", "whoami", "status", "version", "uptime", "date", "time", "echo", "pwd", "clear",
      "ls", "tree", "cat", "find", "grep", "touch", "mkdir", "rm", "cp", "mv", "storage",
      "users", "user", "password", "apps", "app", "widgets", "shortcuts", "shortcut", "logs",
      "branding", "clipboard", "history", "notifications", "wallpaper", "taskbar", "cache", "settings", "reboot"
    ].indexOf(name) >= 0;
    if (!recognized) return false;
    if (commandNeedsSys(name) && !isSysUser()) throw new Error("Switch to the SYS User profile to run this administrator command.");

    if (name === "clear") {
      var main = terminalMain(terminal);
      if (main) main.replaceChildren();
      return true;
    }
    if (name === "help") appendTerminal(terminal, commandHelp());
    else if (name === "whoami") appendTerminal(terminal, [profileName() + (isSysUser() ? " (administrator)" : " (standard user)")]);
    else if (name === "status") appendTerminal(terminal, ["A-OS Desktop 4.0 is running.", "Network: " + (navigator.onLine === false ? "offline" : "online"), "Profile: " + profileName()]);
    else if (name === "version") appendTerminal(terminal, ["A-OS Desktop 4.0", "A-OS Terminal 4.0 SYS"]);
    else if (name === "uptime") appendTerminal(terminal, [Math.floor((Date.now() - startedAt) / 1000) + " seconds"]);
    else if (name === "date") appendTerminal(terminal, [new Date().toLocaleDateString("en-GB")]);
    else if (name === "time") appendTerminal(terminal, [new Date().toLocaleTimeString("en-GB")]);
    else if (name === "echo") appendTerminal(terminal, [tokens.join(" ")]);
    else if (name === "pwd") appendTerminal(terminal, ["C://Users/" + profileName() + "/Home"]);
    else if (name === "ls") appendTerminal(terminal, files().length ? files().map(function (file) { return (file.type === "folder" ? "[folder] " : "[file] ") + file.name; }) : ["Home is empty."]);
    else if (name === "tree") appendTerminal(terminal, ["C://Users/" + profileName() + "/Home"].concat(files().map(function (file) { return "  |-- " + file.name; })));
    else if (name === "cat") {
      var catFile = fileByName(tokens.join(" "));
      if (!catFile) throw new Error("File not found.");
      appendTerminal(terminal, String(catFile.content || "").split("\n"));
    } else if (name === "find") {
      var query = tokens.join(" ").toLowerCase();
      var found = files().filter(function (file) { return String(file.name || "").toLowerCase().indexOf(query) >= 0; });
      appendTerminal(terminal, found.length ? found.map(function (file) { return file.name; }) : ["No matches."]);
    } else if (name === "grep") {
      var grepText = String(tokens.shift() || "");
      var grepFile = fileByName(tokens.join(" "));
      if (!grepFile) throw new Error("File not found.");
      var matches = String(grepFile.content || "").split("\n").filter(function (line) { return line.toLowerCase().indexOf(grepText.toLowerCase()) >= 0; });
      appendTerminal(terminal, matches.length ? matches : ["No matching lines."]);
    } else if (name === "touch" || name === "mkdir") {
      var newName = tokens.join(" ").trim();
      if (!newName) throw new Error("Enter a name.");
      var all = readArray(FILES_KEY);
      if (fileByName(newName)) throw new Error("That name already exists.");
      all.push({id: "sys-" + Date.now().toString(36), name: newName, type: name === "mkdir" ? "folder" : "file", parent: "root", content: "", mime: name === "mkdir" ? "inode/directory" : "text/plain"});
      saveFiles(all);
      appendTerminal(terminal, ["Created " + newName + "."]);
    } else if (name === "rm") {
      var removeName = tokens.join(" ");
      var removeFile = fileByName(removeName);
      if (!removeFile) throw new Error("File not found.");
      if (!confirmAction("Delete " + removeFile.name + " from A-OS?")) { appendTerminal(terminal, ["Delete cancelled."]); return true; }
      saveFiles(readArray(FILES_KEY).filter(function (file) { return file.id !== removeFile.id; }));
      appendTerminal(terminal, ["Deleted " + removeFile.name + "."]);
    } else if (name === "cp" || name === "mv") {
      var source = fileByName(tokens.shift());
      var destination = tokens.join(" ").trim();
      if (!source || !destination) throw new Error("Use " + name + " <source> <destination>.");
      var items = readArray(FILES_KEY);
      if (name === "cp") items.push(Object.assign({}, source, {id: "sys-" + Date.now().toString(36), name: destination}));
      else items = items.map(function (file) { return file.id === source.id ? Object.assign({}, file, {name: destination}) : file; });
      saveFiles(items);
      appendTerminal(terminal, [(name === "cp" ? "Copied" : "Renamed") + " " + source.name + " to " + destination + "."]);
    } else if (name === "storage") {
      var used = storageKeys().reduce(function (total, key) { return total + key.length + String(localStorage.getItem(key) || "").length; }, 0) * 2;
      appendTerminal(terminal, ["A-OS local storage used: " + humanBytes(used), "Files: " + files().length, "Apps: " + APP_KEYS.reduce(function (total, key) { return total + readArray(key).length; }, 0)]);
    } else if (name === "users") appendTerminal(terminal, readArray(PROFILE_KEY).map(function (profile) { return (profile.name || profile) + ((profile.role || "standard") === "administrator" ? " [administrator]" : " [standard]"); }));
    else if (name === "user" && sub === "remove") {
      var userName = tokens.slice(1).join(" ");
      if (!userName || userName === PROFILE_NAME) throw new Error("SYS User cannot remove itself.");
      if (!confirmAction("Remove the A-OS profile " + userName + " and its saved workspace?", "REMOVE USER")) { appendTerminal(terminal, ["User removal cancelled."]); return true; }
      var nextProfiles = readArray(PROFILE_KEY).filter(function (profile) { return (profile.name || profile) !== userName; });
      writeJson(PROFILE_KEY, nextProfiles);
      localStorage.removeItem(passwordKey(userName));
      localStorage.removeItem(workspaceKey(userName));
      appendTerminal(terminal, ["Removed " + userName + "."]);
    } else if (name === "password" && sub === "change") {
      var nextPassword = window.prompt("Enter a new SYS User password (at least 4 characters).");
      if (!nextPassword || nextPassword.length < 4) throw new Error("Password was not changed. It must have at least 4 characters.");
      localStorage.setItem(passwordKey(PROFILE_NAME), nextPassword);
      localStorage.setItem("aos-password", nextPassword);
      appendTerminal(terminal, ["SYS User password changed."]);
    } else if (name === "apps") {
      var apps = APP_KEYS.flatMap(function (key) { return readArray(key); });
      appendTerminal(terminal, apps.length ? apps.map(function (app) { return app.name || app.slug || app.id || "Unnamed app"; }) : ["No optional A-Store apps are installed."]);
    } else if (name === "app" && sub === "remove") {
      var appName = tokens.slice(1).join(" ");
      if (!confirmAction("Remove " + appName + " from A-OS?")) { appendTerminal(terminal, ["App removal cancelled."]); return true; }
      appendTerminal(terminal, [removeNamedApp(appName) ? "App removed." : "App not found."]);
    } else if (name === "widgets" && sub !== "clear") appendTerminal(terminal, readArray(WIDGET_KEY).length ? readArray(WIDGET_KEY).map(function (widget) { return widget.title || widget.kind || widget.id || "Widget"; }) : ["No desktop widgets."]);
    else if (name === "widgets" && sub === "clear") {
      if (!confirmAction("Remove every desktop widget?")) { appendTerminal(terminal, ["Widget removal cancelled."]); return true; }
      appendTerminal(terminal, ["Removed " + clearWidgets() + " widgets."]);
    } else if (name === "shortcuts") appendTerminal(terminal, readArray(SHORTCUT_KEY).length ? readArray(SHORTCUT_KEY).map(function (shortcut) { return shortcut.label; }) : ["No taskbar desktop shortcuts."]);
    else if (name === "shortcut" && sub === "remove") {
      var shortcutName = tokens.slice(1).join(" ").toLowerCase();
      var shortcuts = readArray(SHORTCUT_KEY);
      var nextShortcuts = shortcuts.filter(function (shortcut) { return String(shortcut.label || "").toLowerCase() !== shortcutName; });
      writeJson(SHORTCUT_KEY, nextShortcuts);
      appendTerminal(terminal, [shortcuts.length === nextShortcuts.length ? "Shortcut not found." : "Shortcut removed."]);
    } else if (name === "logs" && sub !== "clear") {
      var logKeys = storageKeys().filter(function (key) { return /log|history|recent|audit/i.test(key); });
      appendTerminal(terminal, logKeys.length ? logKeys : ["No saved A-OS logs."]);
    } else if (name === "logs" && sub === "clear") {
      if (!confirmAction("Delete saved A-OS logs and histories?")) { appendTerminal(terminal, ["Log deletion cancelled."]); return true; }
      appendTerminal(terminal, ["Cleared " + clearLogs() + " log entries."]);
    } else if (name === "branding" && sub === "clear") {
      if (!confirmAction("Remove custom A-OS logos, icons, pointer and profile branding?")) { appendTerminal(terminal, ["Branding reset cancelled."]); return true; }
      appendTerminal(terminal, ["Removed " + clearBranding() + " custom branding settings."]);
    } else if (["clipboard", "history", "notifications"].indexOf(name) >= 0 && sub === "clear") appendTerminal(terminal, ["Cleared " + clearSessionData() + " saved session entries."]);
    else if (name === "wallpaper" && sub === "reset") { localStorage.removeItem("aos-wallpaper"); appendTerminal(terminal, ["Wallpaper reset. Reboot to apply."]); }
    else if (name === "taskbar" && sub === "reset") appendTerminal(terminal, [resetTaskbar()]);
    else if (name === "cache" && sub === "clear") { var cacheCount = clearMatchingKeys(/cache|baseline|update-notice/i); appendTerminal(terminal, ["Cleared " + cacheCount + " cached A-OS entries."]); }
    else if (name === "settings" && sub === "export") appendTerminal(terminal, ["Exported " + exportSettings() + " A-OS settings."]);
    else if (name === "settings" && sub === "reset") {
      if (!confirmAction("Reset SYS User settings while keeping profiles, passwords and files?", "RESET SETTINGS")) { appendTerminal(terminal, ["Settings reset cancelled."]); return true; }
      appendTerminal(terminal, ["Reset " + safeSettingsReset() + " A-OS settings. Reboot to apply."]);
    } else if (name === "reboot") {
      if (confirmAction("Restart A-OS now?")) location.reload();
      else appendTerminal(terminal, ["Restart cancelled."]);
    } else throw new Error("Use help to see the correct command syntax.");
    return true;
  }

  function terminalCapture(event) {
    var form = event.target && event.target.closest && event.target.closest(".system-terminal form");
    if (!form) return;
    var input = form.querySelector("input");
    var command = input && input.value.trim();
    if (!command) return;
    var terminal = form.closest(".system-terminal");
    var commandName = String(tokenize(command.replace(/^\//, ""))[0] || "").toLowerCase();
    var known = [
      "help", "whoami", "status", "version", "uptime", "date", "time", "echo", "pwd", "clear",
      "ls", "tree", "cat", "find", "grep", "touch", "mkdir", "rm", "cp", "mv", "storage",
      "users", "user", "password", "apps", "app", "widgets", "shortcuts", "shortcut", "logs",
      "branding", "clipboard", "history", "notifications", "wallpaper", "taskbar", "cache", "settings", "reboot"
    ].indexOf(commandName) >= 0;
    if (!known) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    input.value = "";
    input.dispatchEvent(new Event("input", {bubbles: true}));
    if (commandName !== "clear") appendTerminal(terminal, ["SYS> " + command]);
    var handled;
    try { handled = runCommand(command, terminal); }
    catch (error) {
      handled = true;
      appendTerminal(terminal, ["Error: " + (error.message || error)]);
    }
    return handled;
  }

  function switchToSysUser() {
    var profile = ensureProfile();
    if (isSysUser()) {
      var settings = Array.from(document.querySelectorAll("button[aria-label]"))
        .find(function (button) { return button.getAttribute("aria-label") === "Settings"; });
      if (settings) settings.click();
      notify("SYS User controls are available in Settings and Terminal.");
      return;
    }
    if (!window.AOS_USER_PROFILES) {
      localStorage.setItem("aos-profile", PROFILE_NAME);
      localStorage.setItem("aos-email", PROFILE_EMAIL);
      localStorage.setItem("aos-password", localStorage.getItem(passwordKey(PROFILE_NAME)) || DEFAULT_PASSWORD);
      location.reload();
      return;
    }
    sessionStorage.setItem("aos-skip-login", "true");
    window.AOS_USER_PROFILES.activate(profile, false);
    location.reload();
  }

  function addLauncher() {
    var launcher = document.querySelector(".launcher");
    if (!launcher || launcher.querySelector("[data-aos-sys-user-launcher]")) return;
    var sample = Array.from(launcher.querySelectorAll("button")).find(function (button) { return button.querySelector("img"); });
    if (!sample) return;
    var button = document.createElement("button");
    button.type = "button";
    button.className = sample.className;
    button.dataset.aosSysUserLauncher = "true";
    button.title = isSysUser() ? "Open SYS User controls" : "Switch to SYS User";
    button.setAttribute("aria-label", "SYS User");
    button.innerHTML = '<img src="./assets/icons/Profile.png" alt=""><span>SYS User</span>';
    button.addEventListener("click", switchToSysUser);
    launcher.appendChild(button);
  }

  function settingsWindow() {
    return Array.from(document.querySelectorAll(".system-window")).find(function (windowElement) {
      var title = windowElement.querySelector(":scope > header b, :scope > header strong");
      return title && title.textContent.trim() === "Settings";
    });
  }

  function adminAction(action, panel) {
    requireSys();
    var message = "";
    if (action === "logs" && confirmAction("Delete all saved A-OS logs and histories?")) message = "Cleared " + clearLogs() + " log entries.";
    if (action === "branding" && confirmAction("Remove custom A-OS logos, icons and pointer branding?")) message = "Removed " + clearBranding() + " branding settings.";
    if (action === "apps" && confirmAction("Uninstall every optional A-Store app?", "REMOVE APPS")) message = "Removed " + clearApps() + " optional apps.";
    if (action === "widgets" && confirmAction("Remove every desktop widget?")) message = "Removed " + clearWidgets() + " widgets.";
    if (action === "taskbar" && confirmAction("Reset taskbar order, size and pins?")) message = resetTaskbar();
    if (action === "session" && confirmAction("Clear clipboard, history and saved notifications?")) message = "Cleared " + clearSessionData() + " session entries.";
    if (action === "export") message = "Exported " + exportSettings() + " A-OS settings.";
    if (action === "password") {
      var password = window.prompt("Enter a new SYS User password (at least 4 characters).");
      if (password && password.length >= 4) {
        localStorage.setItem(passwordKey(PROFILE_NAME), password);
        localStorage.setItem("aos-password", password);
        message = "SYS User password changed.";
      } else if (password !== null) message = "Password was not changed; use at least 4 characters.";
    }
    if (action === "settings" && confirmAction("Reset SYS User settings while keeping profiles, passwords and files?", "RESET SETTINGS")) message = "Reset " + safeSettingsReset() + " settings. Restart A-OS to apply.";
    var status = panel.querySelector("[data-aos-sys-status]");
    if (status && message) status.textContent = message;
    if (message) notify(message);
  }

  function addAdminPanel() {
    var windowElement = settingsWindow();
    if (!windowElement || !isSysUser() || windowElement.querySelector(".aos-sys-admin-panel")) return;
    var host = windowElement.querySelector(".settings-modern > main") || windowElement.querySelector("main") || windowElement;
    var panel = document.createElement("section");
    panel.className = "aos-sys-admin-panel";
    panel.innerHTML = [
      '<header><img src="./assets/icons/Profile.png" alt=""><span><b>SYS User</b><small>Administrator control for this A-OS workspace</small></span><em>Administrator</em></header>',
      '<p>Manage A-OS users, files, apps, widgets, logs and visual branding. Host Windows files remain protected.</p>',
      '<div class="aos-sys-admin-actions">',
      '<button type="button" data-sys-action="logs">Clear logs</button>',
      '<button type="button" data-sys-action="branding">Remove custom logos</button>',
      '<button type="button" data-sys-action="apps">Remove optional apps</button>',
      '<button type="button" data-sys-action="widgets">Remove widgets</button>',
      '<button type="button" data-sys-action="taskbar">Reset taskbar</button>',
      '<button type="button" data-sys-action="session">Clear history</button>',
      '<button type="button" data-sys-action="password">Change password</button>',
      '<button type="button" data-sys-action="export">Export settings</button>',
      '<button type="button" class="danger" data-sys-action="settings">Reset settings</button>',
      '</div>',
      '<div class="aos-sys-command-note"><b>Terminal 4.0 SYS</b><span>Type <code>help</code> for 42 A-OS commands.</span></div>',
      '<output data-aos-sys-status role="status">SYS User controls are ready.</output>'
    ].join("");
    panel.addEventListener("click", function (event) {
      var button = event.target.closest("[data-sys-action]");
      if (!button) return;
      adminAction(button.dataset.sysAction, panel);
    });
    host.appendChild(panel);
  }

  function updateReferenceClock(status) {
    if (!status) return;
    var now = new Date();
    var date = status.querySelector(".aos-reference-date");
    var time = status.querySelector(".aos-reference-time");
    if (date) date.textContent = now.getDate() + "/" + (now.getMonth() + 1) + "/" + now.getFullYear();
    if (time) time.textContent = now.toLocaleTimeString("en-GB", {hour: "2-digit", minute: "2-digit"});
  }

  function addReferenceShell() {
    var desktop = document.querySelector(".desktop");
    if (!desktop) return;
    desktop.classList.add("aos-reference-shell");
    desktop.classList.toggle("aos-sys-user-active", isSysUser());
    if (!desktop.querySelector(".aos-reference-avatar")) {
      var avatar = document.createElement("button");
      avatar.type = "button";
      avatar.className = "aos-reference-avatar";
      avatar.title = "Open SYS User";
      avatar.setAttribute("aria-label", "Open SYS User profile");
      avatar.textContent = "A";
      avatar.addEventListener("click", switchToSysUser);
      desktop.appendChild(avatar);
    }
    var shelf = desktop.querySelector(":scope > .shelf");
    if (!shelf) return;
    var search = shelf.querySelector(":scope > .search-pill");
    if (search) {
      search.dataset.aosReferenceSearch = "true";
      search.setAttribute("aria-label", "Search");
      Array.from(search.childNodes).forEach(function (node) {
        if (node.nodeType === Node.TEXT_NODE) node.remove();
      });
    }
    var status = shelf.querySelector(":scope > .status");
    if (status && !status.querySelector(".aos-reference-status")) {
      var reference = document.createElement("span");
      reference.className = "aos-reference-status";
      reference.innerHTML = '<span class="aos-reference-language">UK</span><span class="aos-reference-clock"><b class="aos-reference-date"></b><b class="aos-reference-time"></b></span>';
      status.appendChild(reference);
    }
    updateReferenceClock(status);
  }

  function enhanceTerminal() {
    document.querySelectorAll(".system-terminal").forEach(function (terminal) {
      var title = terminal.querySelector("header b, header strong");
      if (title) title.textContent = isSysUser() ? "A-OS Terminal 4.0 SYS" : "A-OS Terminal 4.0";
    });
  }

  function scan() {
    scanQueued = false;
    document.documentElement.classList.toggle("aos-sys-user", isSysUser());
    addLauncher();
    addAdminPanel();
    addReferenceShell();
    enhanceTerminal();
  }

  function scheduleScan() {
    if (scanQueued) return;
    scanQueued = true;
    requestAnimationFrame(scan);
  }

  ensureProfile();

  window.AOS_SYS_USER = {
    name: PROFILE_NAME,
    defaultPassword: DEFAULT_PASSWORD,
    ensure: ensureProfile,
    isActive: isSysUser,
    activate: switchToSysUser,
    runCommand: runCommand,
    commands: commandHelp
  };

  document.addEventListener("submit", terminalCapture, true);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () {
    scan();
    new MutationObserver(scheduleScan).observe(document.body, {childList: true, subtree: true});
    clockTimer = window.setInterval(function () {
      updateReferenceClock(document.querySelector(".desktop > .shelf > .status"));
    }, 1000);
  }, {once: true});
  else {
    scan();
    new MutationObserver(scheduleScan).observe(document.body, {childList: true, subtree: true});
    clockTimer = window.setInterval(function () {
      updateReferenceClock(document.querySelector(".desktop > .shelf > .status"));
    }, 1000);
  }
  window.addEventListener("beforeunload", function () { window.clearInterval(clockTimer); });
})();
