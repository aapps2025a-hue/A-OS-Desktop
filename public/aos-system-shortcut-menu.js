(function () {
  "use strict";

  if (window.AOS_SYSTEM_SHORTCUT_MENU) return;

  var OVERLAY_ID = "aos-system-shortcut-backdrop";
  var iconRoot = "./assets/icons/";
  var mainActions = [
    {id: "reset", label: "Reset A-OS", copy: "Erase this device and return to setup", icon: "Reboot.png"},
    {id: "font", label: "Font", copy: "Choose the A-OS interface font", icon: "Text Editor.png"},
    {id: "new-user", label: "New User", copy: "Create and switch to another profile", icon: "Profile.png"},
    {id: "repair", label: "Repair Mode", copy: "Open A-OS system recovery", icon: "Security Shield Assistant.png"},
    {id: "restart", label: "Restart", copy: "Close apps and restart A-OS", icon: "Reboot.png"},
    {id: "screen-size", label: "Adjust Screen Size", copy: "Use Compact, Balanced, or Large", icon: "PC.png"},
    {id: "back", label: "Back", copy: "Close this menu", icon: "Arrow Left.png"}
  ];

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[character];
    });
  }

  function parseProfiles() {
    try {
      var profiles = JSON.parse(localStorage.getItem("aos-profiles") || "[]");
      return Array.isArray(profiles) ? profiles : [];
    } catch (_) {
      return [];
    }
  }

  function passwordKey(name) {
    return "aos-profile-password-" + encodeURIComponent(name || "Person");
  }

  function setMessage(menu, message, success) {
    var output = menu.querySelector(".aos-system-shortcut-menu__message");
    if (!output) return;
    output.textContent = message || "";
    output.style.color = success ? "#067f58" : "";
  }

  function toast(text) {
    window.dispatchEvent(new CustomEvent("aos-show-toast", {detail: {text: text}}));
  }

  function closeMenu() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) overlay.remove();
  }

  function menuShell(title, subtitle) {
    var overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    overlay.className = "aos-system-shortcut-backdrop";
    overlay.setAttribute("role", "presentation");
    overlay.innerHTML = '<section class="aos-system-shortcut-menu" role="dialog" aria-modal="true" aria-label="' + escapeHtml(title) + '">' +
      '<header><img src="' + iconRoot + 'OS Logo.png" alt=""><span><strong>' + escapeHtml(title) + '</strong><small>' + escapeHtml(subtitle) + '</small></span></header>' +
      '<main class="aos-system-shortcut-menu__body"></main>' +
      '<span class="aos-system-shortcut-menu__shortcut">Shift + Alt + A</span>' +
      '</section>';
    overlay.addEventListener("mousedown", function (event) {
      if (event.target === overlay) closeMenu();
    });
    document.body.appendChild(overlay);
    return overlay.querySelector(".aos-system-shortcut-menu");
  }

  function actionButton(action) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "aos-system-shortcut-action";
    button.dataset.action = action.id;
    button.innerHTML = '<img src="' + iconRoot + escapeHtml(action.icon) + '" alt=""><span><b>' + escapeHtml(action.label) + '</b><small>' + escapeHtml(action.copy) + '</small></span><i aria-hidden="true">' + (action.id === "back" ? "×" : "›") + '</i>';
    return button;
  }

  function renderMain(menu) {
    var body = menu.querySelector(".aos-system-shortcut-menu__body");
    menu.querySelector("header strong").textContent = "A-OS System Menu";
    menu.querySelector("header small").textContent = "Recovery and personalization";
    body.replaceChildren();
    mainActions.forEach(function (action) {
      if (action.id === "repair" && window.AOS_SYSTEM_FILES) {
        action = {...action, label:"Restore missing system files", copy:"Add missing files back to /OS without restarting"};
      }
      body.appendChild(actionButton(action));
    });
    body.querySelector("button").focus();
  }

  function renderFont(menu) {
    var body = menu.querySelector(".aos-system-shortcut-menu__body");
    var api = window.AOS_FONT_SETTINGS;
    var options = api && Array.isArray(api.options) ? api.options : [];
    var selected = api && api.get ? api.get() : (localStorage.getItem("aos-ui-font-family") || "poppins");
    menu.querySelector("header strong").textContent = "Font";
    menu.querySelector("header small").textContent = "Choose the A-OS interface font";
    body.innerHTML = '<p class="aos-system-shortcut-menu__copy">The selected font is saved for every A-OS session.</p>';
    options.forEach(function (option) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "aos-system-shortcut-choice" + (option.id === selected ? " selected" : "");
      button.dataset.font = option.id;
      button.style.fontFamily = option.family;
      button.innerHTML = '<span style="grid-column:1 / 3"><b>' + escapeHtml(option.label) + '</b><small>A-OS Computer</small></span><i aria-hidden="true">' + (option.id === selected ? "Selected" : "") + '</i>';
      body.appendChild(button);
    });
    var controls = document.createElement("div");
    controls.className = "aos-system-shortcut-menu__buttons";
    controls.innerHTML = '<button type="button" data-subview-back>Back</button>';
    body.appendChild(controls);
    body.querySelector("button").focus();
  }

  function renderNewUser(menu) {
    var body = menu.querySelector(".aos-system-shortcut-menu__body");
    menu.querySelector("header strong").textContent = "New User";
    menu.querySelector("header small").textContent = "Create a local A-OS profile";
    body.innerHTML = '<form class="aos-system-shortcut-form">' +
      '<label>Profile name<input name="name" autocomplete="off" maxlength="36" required placeholder="Person"></label>' +
      '<label>Recovery email (optional)<input name="email" type="email" autocomplete="email" placeholder="name@example.com"></label>' +
      '<label>Password<input name="password" type="password" autocomplete="new-password" minlength="4" required placeholder="At least 4 characters"></label>' +
      '<label>Confirm password<input name="confirm" type="password" autocomplete="new-password" minlength="4" required placeholder="Type it again"></label>' +
      '<p class="aos-system-shortcut-menu__message" role="status"></p>' +
      '<div class="aos-system-shortcut-menu__buttons"><button type="button" data-subview-back>Back</button><button class="primary" type="submit">Create User</button></div>' +
      '</form>';
    body.querySelector('input[name="name"]').focus();
  }

  function renderReset(menu) {
    var body = menu.querySelector(".aos-system-shortcut-menu__body");
    var name = localStorage.getItem("aos-profile") || "Person";
    menu.querySelector("header strong").textContent = "Reset A-OS";
    menu.querySelector("header small").textContent = "Administrator confirmation required";
    body.innerHTML = '<form class="aos-system-shortcut-form">' +
      '<p class="aos-system-shortcut-menu__copy">This erases users, files, apps, and settings stored in A-OS. It does not delete Windows or physical disk partitions.</p>' +
      '<label>Password for ' + escapeHtml(name) + '<input name="password" type="password" autocomplete="current-password" required placeholder="Administrator password"></label>' +
      '<p class="aos-system-shortcut-menu__message" role="status"></p>' +
      '<div class="aos-system-shortcut-menu__buttons"><button type="button" data-subview-back>Back</button><button class="danger" type="submit">Reset A-OS</button></div>' +
      '</form>';
    body.querySelector("input").focus();
  }

  function renderScreenSize(menu) {
    var body = menu.querySelector(".aos-system-shortcut-menu__body");
    var selected = localStorage.getItem("aos-interface-size") || "Balanced";
    var choices = [
      {id: "Compact", copy: "Fit more apps and controls on screen"},
      {id: "Balanced", copy: "Recommended size for most screens"},
      {id: "Large", copy: "Larger controls and easier reading"}
    ];
    menu.querySelector("header strong").textContent = "Adjust Screen Size";
    menu.querySelector("header small").textContent = "A-OS interface scale";
    body.innerHTML = '<p class="aos-system-shortcut-menu__copy">Choose how large windows, controls, and text appear.</p>';
    choices.forEach(function (choice) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "aos-system-shortcut-choice" + (choice.id === selected ? " selected" : "");
      button.dataset.screenSize = choice.id;
      button.innerHTML = '<img src="' + iconRoot + 'PC.png" alt=""><span><b>' + choice.id + '</b><small>' + choice.copy + '</small></span><i>' + (choice.id === selected ? "Selected" : "") + '</i>';
      body.appendChild(button);
    });
    var controls = document.createElement("div");
    controls.className = "aos-system-shortcut-menu__buttons";
    controls.innerHTML = '<button type="button" data-subview-back>Back</button>';
    body.appendChild(controls);
    body.querySelector("button").focus();
  }

  function restartAos() {
    closeMenu();
    window.dispatchEvent(new CustomEvent("aos-before-power", {detail: {action: "restart"}}));
    var screen = document.createElement("section");
    screen.className = "aos-system-shortcut-restart";
    screen.innerHTML = '<img src="' + iconRoot + 'OS Logo.png" alt=""><h1>Restarting A-OS</h1><i aria-hidden="true"></i>';
    document.body.appendChild(screen);
    if (window.aosPowerBridge && typeof window.aosPowerBridge.perform === "function") {
      Promise.resolve(window.aosPowerBridge.perform("restart")).catch(function () {
        window.setTimeout(function () { window.location.reload(); }, 650);
      });
      return;
    }
    window.setTimeout(function () { window.location.reload(); }, 900);
  }

  function repairAos() {
    closeMenu();
    if (window.AOS_SYSTEM_FILES) return window.AOS_SYSTEM_FILES.restore();
    var recovery = new URL("./a-os-recovery.html", window.location.href);
    recovery.searchParams.set("reason", "manual-repair");
    recovery.searchParams.set("from", "system-menu");
    window.location.href = recovery.href;
  }

  function createUser(menu, form) {
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var email = String(data.get("email") || "").trim();
    var password = String(data.get("password") || "");
    var confirm = String(data.get("confirm") || "");
    var profiles = parseProfiles();
    if (!name) return setMessage(menu, "Enter a profile name.");
    if (profiles.some(function (profile) { return String(profile.name).toLowerCase() === name.toLowerCase(); })) return setMessage(menu, "A user with that name already exists.");
    if (password.length < 4) return setMessage(menu, "The password must have at least 4 characters.");
    if (password !== confirm) return setMessage(menu, "The passwords do not match.");
    var profile = {name: name, email: email, role: "standard"};
    profiles.push(profile);
    localStorage.setItem("aos-profiles", JSON.stringify(profiles));
    localStorage.setItem(passwordKey(name), password);
    try {
      if (window.AOS_USER_PROFILES && typeof window.AOS_USER_PROFILES.activate === "function") window.AOS_USER_PROFILES.activate(profile, true);
      else {
        localStorage.setItem("aos-profile", name);
        localStorage.setItem("aos-email", email);
        localStorage.setItem("aos-password", password);
        localStorage.setItem("aos-configured", "true");
      }
    } catch (error) {
      return setMessage(menu, error && error.message ? error.message : "A-OS could not create this user.");
    }
    setMessage(menu, "User created. Switching profiles...", true);
    window.setTimeout(function () { window.location.reload(); }, 450);
  }

  function resetAos(menu, form) {
    var name = localStorage.getItem("aos-profile") || "Person";
    var profiles = parseProfiles();
    var current = profiles.find(function (profile) { return profile.name === name; });
    var isAdministrator = !profiles.length || !current || current.role === "administrator" || current.role === "admin";
    if (!isAdministrator) return setMessage(menu, "Only an administrator can reset A-OS.");
    var supplied = String(new FormData(form).get("password") || "");
    var expected = localStorage.getItem(passwordKey(name));
    if (expected === null) expected = localStorage.getItem("aos-password") || "";
    if (supplied !== expected) return setMessage(menu, "The administrator password is incorrect.");
    setMessage(menu, "Resetting A-OS...", true);
    window.setTimeout(function () {
      localStorage.clear();
      sessionStorage.clear();
      window.location.reload();
    }, 420);
  }

  function handleMenuClick(menu, event) {
    var back = event.target.closest("[data-subview-back]");
    if (back) return renderMain(menu);
    var font = event.target.closest("[data-font]");
    if (font && window.AOS_FONT_SETTINGS) {
      var option = window.AOS_FONT_SETTINGS.set(font.dataset.font);
      toast(option.label + " is now the A-OS font");
      renderFont(menu);
      return;
    }
    var screenSize = event.target.closest("[data-screen-size]");
    if (screenSize) {
      localStorage.setItem("aos-interface-size", screenSize.dataset.screenSize);
      toast("Screen size changed to " + screenSize.dataset.screenSize);
      window.setTimeout(function () { window.location.reload(); }, 320);
      return;
    }
    var action = event.target.closest("[data-action]");
    if (!action) return;
    if (action.dataset.action === "back") return closeMenu();
    if (action.dataset.action === "font") return renderFont(menu);
    if (action.dataset.action === "new-user") return renderNewUser(menu);
    if (action.dataset.action === "reset") return renderReset(menu);
    if (action.dataset.action === "screen-size") return renderScreenSize(menu);
    if (action.dataset.action === "repair") return repairAos();
    if (action.dataset.action === "restart") return restartAos();
  }

  function openMenu() {
    if (document.getElementById(OVERLAY_ID)) return closeMenu();
    var menu = menuShell("A-OS System Menu", window.AOS_SYSTEM_FILES ? "System files and personalization" : "Recovery and personalization");
    menu.addEventListener("click", function (event) { handleMenuClick(menu, event); });
    menu.addEventListener("submit", function (event) {
      event.preventDefault();
      if (event.target.querySelector('input[name="confirm"]')) createUser(menu, event.target);
      else resetAos(menu, event.target);
    });
    renderMain(menu);
  }

  window.addEventListener("keydown", function (event) {
    if (event.altKey && event.shiftKey && !event.ctrlKey && !event.metaKey && event.key.toLowerCase() === "a") {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!event.repeat) openMenu();
      return;
    }
    if (event.key === "Escape" && document.getElementById(OVERLAY_ID)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      closeMenu();
    }
  }, true);

  window.AOS_SYSTEM_SHORTCUT_MENU = {open: openMenu, close: closeMenu};
})();
