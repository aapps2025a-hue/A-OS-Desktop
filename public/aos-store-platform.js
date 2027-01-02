(function () {
  "use strict";

  if (window.AOS_STORE_PLATFORM) return;

  var API_KEY = "AIzaSyDvqfC7dm1umT6pyftRJt2kF1d91uKF_DM";
  var market = window.AOS_MARKET;
  var SESSION_KEY = "aos-aapplications-session";
  var INSTALLED_KEY = "aos-store-installed-versions";
  var ANDROID_APK_URL = "https://github.com/aapps2025a-hue/A-OS-Desktop/releases/download/astore-android-v1.0.0/A-Store-Android.apk";
  var APP_APK_RELEASE_URL = "https://github.com/aapps2025a-hue/A-OS-Desktop/releases/download/astore-apps/";
  var APP_APK_RELEASE_API = "https://api.github.com/repos/aapps2025a-hue/A-OS-Desktop/releases/tags/astore-apps";
  var MAX_PACKAGE_BYTES = 720000;
  var CATEGORIES = ["Business", "Creativity", "Education", "Entertainment", "Games", "Lifestyle", "Music", "News", "Productivity", "Social", "Tools", "Travel", "Web"];
  var state = {apps: [], loading: false, error: "", refreshedAt: 0, installPrompt: null, apkIndex: {}, apkRefreshedAt: 0};
  var subscribers = new Set();
  var appWindowZ = 8200;
  var appWindowCascade = 0;
  var STORE_WEB_RUNTIME = "https://scramjet.mercurywork.shop/";

  var santaGames = {
    slug: "santa-games", name: "Santa Games", category: "Games", version: "1.0.0",
    description: "Wrap presents in the elf workshop or follow Santa’s Christmas Eve flight. Try the tracker preview any time of year.",
    logo: "./assets/emojis/aos-complete/svg/1f385.svg", preview: "./santa-games.jpg",
    url: new URL("./santa-games.html", document.baseURI).href, builtin: true, trusted: true, downloads: 0
  };

  function playSantaGames() {
    openApp(santaGames);
  }

  var BUILT_INS = [
    {slug: "a-store-dev", name: "A-Store Studio", description: "Edit code, preview an app and download a .app package for GitHub review.", category: "Tools", version: "1.0.0", logo: asset("Code.png"), preview: asset("Code.png"), builtin: true, trusted: true, downloads: 1000},
    santaGames,
    {slug: "a-ai", name: "A-AI", description: "The A-OS assistant for ideas, questions, and everyday work.", category: "Productivity", version: "2.0.0", logo: asset("AI Services (Hidden App).png"), preview: asset("AI Services (Hidden App).png"), url: "https://a-ai.web.app/", builtin: true, trusted: true, downloads: 1800},
    {slug: "youtube", name: "YouTube", description: "Watch videos and channels in the YouTube web app.", category: "Entertainment", version: "1.0.0", logo: asset("Video.png"), preview: asset("Video.png"), url: "https://www.youtube.com/", builtin: true, trusted: true, downloads: 4200},
    {slug: "wikipedia", name: "Wikipedia", description: "Read and search the free encyclopedia.", category: "Education", version: "1.0.0", logo: asset("Internet.png"), preview: asset("Internet.png"), url: "https://www.wikipedia.org/", builtin: true, trusted: true, downloads: 2100},
    {slug: "weba", name: "WebA", description: "Open the WebA application collection.", category: "Web", version: "1.0.0", logo: asset("Internet.png"), preview: asset("Internet.png"), url: "https://weba-online.web.app/", builtin: true, trusted: true, downloads: 1450}
  ];

  // The desktop already supplies these entries and its own web app installer.
  // Keep the same websites available when the store is opened on its own.
  if (document.documentElement.dataset.aosStoreStandalone === "true" && !isAndroidHost()) {
    [
      ["ChatGPT", "chatgpt.com", "AI Services (Hidden App).png", "Create, learn and get things done."],
      ["Google", "google.com", "Search.svg", "Search the web."],
      ["Bing", "bing.com", "Search.svg", "Search and discover with Bing."],
      ["Gmail", "gmail.com", "Internet.png", "Read and send email."],
      ["Google Drive", "drive.google.com/drive/my-drive", "Files.png", "Work with your Google Drive files."],
      ["Spotify", "spotify.com", "Music.png", "Listen to music and podcasts."],
      ["Discord", "discord.com", "Internet.png", "Talk with friends and communities."],
      ["GitHub", "github.com", "Code.png", "Build and share software."],
      ["Canva", "canva.com", "Image.png", "Create visual content online."]
    ].forEach(function (item) {
      BUILT_INS.push({slug: "web-" + slugify(item[0]), name: item[0], url: "https://" + item[1],
        logo: asset(item[2]), description: item[3], category: "Web", version: "1.0.0", builtin: true, trusted: true});
    });
  }

  function asset(name) {
    return "./assets/icons/" + name;
  }

  function safeGet(key, fallback) {
    try {
      var value = localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (_) {
      return fallback;
    }
  }

  function safeJson(key, fallback) {
    try { return JSON.parse(safeGet(key, "") || "null") || fallback; } catch (_) { return fallback; }
  }

  function safeSet(key, value) {
    try { localStorage.setItem(key, value); return true; } catch (_) { return false; }
  }

  function slugify(value) {
    return String(value || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64) || "a-store-app";
  }

  function isAndroidHost() {
    return /Android|A-Store-Android/i.test(navigator.userAgent || "");
  }

  function apkAssetName(app) {
    var version = String(app.version || "1.0.0").replace(/[^a-zA-Z0-9._-]+/g, "-").slice(0, 40) || "1.0.0";
    return "app-" + slugify(app.slug) + "-" + version + ".apk";
  }

  function nativeApkInfo(app) {
    return state.apkIndex[apkAssetName(app)] || null;
  }

  function actionLabel(app) {
    if (app.slug === "a-store-dev") return "Make an app";
    if (!app.community && isAndroidHost()) return nativeApkInfo(app) ? "Install APK" : "APK building";
    var action = installationState(app);
    return action === "open" ? "Open" : action === "update" ? "Update" : "Install";
  }

  async function loadApkIndex(force) {
    if (!force && state.apkRefreshedAt && Date.now() - state.apkRefreshedAt < 120000) return state.apkIndex;
    try {
      var response = await fetch(APP_APK_RELEASE_API + "?t=" + Date.now(), {cache: "no-store", headers: {accept: "application/vnd.github+json"}});
      if (!response.ok) throw new Error("APK index is not ready");
      var body = await response.json();
      state.apkIndex = {};
      (body.assets || []).forEach(function (releaseAsset) {
        if (!/^app-.+\.apk$/i.test(releaseAsset.name || "")) return;
        state.apkIndex[releaseAsset.name] = {asset: releaseAsset.name, url: releaseAsset.browser_download_url || APP_APK_RELEASE_URL + encodeURIComponent(releaseAsset.name)};
      });
      state.apkRefreshedAt = Date.now();
      emit();
    } catch (_) {
      state.apkRefreshedAt = Date.now();
    }
    return state.apkIndex;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return {"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"}[character];
    });
  }

  function notify(message) {
    window.dispatchEvent(new CustomEvent("aos-notification", {detail: {message: message}}));
    if (document.documentElement.dataset.aosStoreStandalone === "true") showToast(message);
  }

  function showToast(message) {
    var old = document.querySelector(".astore-toast");
    if (old) old.remove();
    var toast = document.createElement("div");
    toast.className = "astore-toast";
    toast.style.cssText = "position:fixed;z-index:2147483600;right:18px;bottom:18px;max-width:360px;padding:12px 15px;border:1px solid var(--astore-line);border-radius:7px;color:var(--astore-text);background:var(--astore-panel-solid);box-shadow:var(--astore-shadow);font:12px 'TT Norms',Inter,sans-serif";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function () { toast.remove(); }, 4200);
  }

  // The desktop sign-in screen still uses these helpers independently of A-Store.
  function authMessage(code) {
    return {
      INVALID_LOGIN_CREDENTIALS: "The A-Applications email or password is incorrect.",
      INVALID_EMAIL: "Enter a valid A-Applications email.",
      MISSING_EMAIL: "Enter your A-Applications email.",
      MISSING_PASSWORD: "Enter your A-Applications password.",
      TOO_MANY_ATTEMPTS_TRY_LATER: "Too many attempts. Wait a moment and try again.",
      USER_DISABLED: "This A-Applications account is disabled."
    }[code] || "A-Applications could not sign in. Check the connection and try again.";
  }

  function sessionChanged(session) {
    window.dispatchEvent(new CustomEvent("aos-aapplications-session-change", {detail: {session: session || null}}));
    emit();
  }

  async function signIn(email, password) {
    email = String(email || "").trim().toLowerCase();
    if (!email) throw new Error("Enter your A-Applications email.");
    if (!password) throw new Error("Enter your A-Applications password.");
    var response = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + API_KEY, {
      method: "POST",
      headers: {"content-type": "application/json"},
      body: JSON.stringify({email: email, password: password, returnSecureToken: true})
    });
    var result = await response.json();
    if (!response.ok || !result.idToken) {
      var code = String(result && result.error && result.error.message || "").split(" ")[0];
      throw new Error(authMessage(code));
    }
    var session = {
      idToken: result.idToken,
      refreshToken: result.refreshToken,
      uid: result.localId,
      email: String(result.email || email).toLowerCase(),
      expiresAt: Date.now() + Number(result.expiresIn || 3600) * 1000
    };
    safeSet(SESSION_KEY, JSON.stringify(session));
    safeSet("aos-email", session.email);
    sessionChanged(session);
    return session;
  }

  function signOut() {
    try { localStorage.removeItem(SESSION_KEY); } catch (_) {}
    sessionChanged(null);
  }

  function normalizeApp(app) {
    var value = Object.assign({}, app || {});
    value.slug = slugify(value.slug || value.name);
    value.name = String(value.name || "Untitled app").slice(0, 64);
    value.description = String(value.description || "An app from A-Store.").slice(0, 400);
    value.category = CATEGORIES.indexOf(value.category) >= 0 ? value.category : "Tools";
    value.version = String(value.version || "1.0.0").slice(0, 20);
    value.logo = String(value.logo || asset("Unnamed app.png"));
    value.preview = String(value.preview || value.logo || asset("Unnamed app.png"));
    value.video = String(value.video || "");
    value.windowMode = value.windowMode === "close-only" ? "close-only" : "default";
    value.lockscreenMode = ["visible", "active"].indexOf(value.lockscreenMode) >= 0 ? value.lockscreenMode : "hidden";
    value.downloads = Number(value.downloads || 0);
    value.showcaseUntil = Number(value.showcaseUntil || 0);
    value.files = value.files && typeof value.files === "object" ? value.files : {};
    value.scan = value.scan && typeof value.scan === "object" ? value.scan : {issues: [], blocked: false};
    if (!value.builtin && value.files["index.html"]) value.scan = scanPackage(value);
    return value;
  }

  function mergeCatalog(communityApps) {
    var bySlug = new Map();
    BUILT_INS.concat(communityApps || []).forEach(function (app) {
      app = normalizeApp(app);
      var current = bySlug.get(app.slug);
      if (current && app.slug === santaGames.slug) return;
      if (!current || Number(app.updatedAt || 0) >= Number(current.updatedAt || 0) || app.builtin) bySlug.set(app.slug, app);
    });
    return Array.from(bySlug.values()).sort(function (left, right) {
      return Number(!!right.community) - Number(!!left.community) || Number(right.downloads || 0) - Number(left.downloads || 0) || left.name.localeCompare(right.name);
    });
  }

  async function loadCatalog(force) {
    if (state.loading) return state.apps;
    if (!force && state.refreshedAt && Date.now() - state.refreshedAt < 20000) return state.apps;
    state.loading = true;
    state.error = "";
    emit();
    try {
      var catalog = await market.catalog();
      state.apps = mergeCatalog(catalog.apps);
      if (catalog.offline) state.error = "GitHub is unavailable. Showing apps saved on this device.";
      state.refreshedAt = Date.now();
    } catch (error) {
      state.apps = mergeCatalog([]);
      state.error = error && error.message || "A-Store is using the local catalog.";
    } finally {
      state.loading = false;
      syncInstalledAppRegistry();
      emit();
    }
    return state.apps;
  }

  function emit() {
    subscribers.forEach(function (listener) {
      try { listener(state); } catch (_) {}
    });
  }

  function subscribe(listener) {
    subscribers.add(listener);
    return function () { subscribers.delete(listener); };
  }

  function installedVersions() {
    var installed = safeJson(INSTALLED_KEY, {});
    return installed && typeof installed === "object" ? installed : {};
  }

  function installationState(app) {
    if (app.community) return market.state(app);
    var installed = installedVersions()[app.slug];
    if (!installed) return "install";
    return installed === app.version ? "open" : "update";
  }

  function registerInstalledApp(app) {
    if (!app || app.slug === "a-store-dev" || app.community) return;
    var devApps = safeJson("aos-dev-apps", []);
    if (!Array.isArray(devApps)) devApps = [];
    var existing = devApps.find(function (item) { return item.storeSlug === app.slug; });
    var packaged = {
      name: app.name,
      domain: app.slug + ".store.a-os.local",
      url: app.files && app.files["index.html"] ? "aos://store/" + app.slug : app.url,
      category: app.category,
      description: app.description,
      version: app.version,
      storeSlug: app.slug,
      icon: app.logo,
      windowMode: app.windowMode,
      lockscreenMode: app.lockscreenMode,
      createdAt: existing && existing.createdAt || new Date().toISOString()
    };
    if (app.files && app.files["index.html"]) packaged.devCode = compileAppDocument(app);
    devApps = devApps.filter(function (item) { return item.storeSlug !== app.slug; });
    devApps.push(packaged);
    if (!existing || JSON.stringify(existing) !== JSON.stringify(packaged)) {
      safeSet("aos-dev-apps", JSON.stringify(devApps));
      window.dispatchEvent(new CustomEvent("aos-installed-apps-changed", {detail: {app: packaged}}));
    }
  }

  function syncInstalledAppRegistry() {
    var installed = installedVersions();
    state.apps.forEach(function (app) {
      if (installed[app.slug]) registerInstalledApp(app);
    });
  }

  function installApp(app) {
    if (app.community) return market.install(app).then(function (installed) {
      if (installed) { notify(app.name + " installed"); ensureShelfButton(); emit(); }
    }).catch(function (e) { notify(e.message); });
    var previousState = installationState(app);
    var installed = installedVersions();
    installed[app.slug] = app.version;
    safeSet(INSTALLED_KEY, JSON.stringify(installed));
    if (app.slug === "a-store-dev") safeSet("aos-store-dev-installed", "true");
    if (window.AOS_BOOT_GIF && typeof window.AOS_BOOT_GIF.registerPackage === "function") {
      window.AOS_BOOT_GIF.registerPackage(app, false);
    }
    registerInstalledApp(app);

    notify(app.name + (previousState === "update" ? " updated" : " installed"));
    ensureShelfButton();
    emit();
  }

  function uninstallApp(app) {
    if (app?.community) return market.remove(app).then(function () {
      document.querySelectorAll(".astore-app-instance").forEach(function (layer) {
        if (layer.dataset.aStoreSlug === app.slug) closeAppWindow(layer);
      });
      notify(app.name + " uninstalled"); ensureShelfButton(); emit();
    }).catch(function (e) { notify(e.message); });
    if (!app || app.slug === "a-store-dev") return;
    var installed = installedVersions();
    delete installed[app.slug];
    safeSet(INSTALLED_KEY, JSON.stringify(installed));
    var devApps = safeJson("aos-dev-apps", []);
    if (!Array.isArray(devApps)) devApps = [];
    devApps = devApps.filter(function (item) { return item.storeSlug !== app.slug; });
    safeSet("aos-dev-apps", JSON.stringify(devApps));
    document.querySelectorAll(".astore-app-instance[data-a-store-slug]").forEach(function (layer) {
      if (layer.dataset.aStoreSlug === app.slug) layer.remove();
    });
    window.dispatchEvent(new CustomEvent("aos-installed-apps-changed", {detail: {app: app, removed: true}}));
    notify(app.name + " uninstalled");
    ensureShelfButton();
    emit();
  }

  function uninstallMarkup(app) {
    return (app.community || !isAndroidHost()) && installationState(app) !== "install" && app.slug !== "a-store-dev"
      ? '<button type="button" class="danger astore-uninstall" data-astore-uninstall>Uninstall</button>'
      : "";
  }

  function performAppAction(app, button) {
    if (app.slug === "a-store-dev") return openDeveloper();
    if (app.community && installationState(app) !== "open") {
      if (button) { button.disabled = true; button.textContent = "Checking…"; }
      return installApp(app).finally(function () { if (button) { button.disabled = false; button.textContent = actionLabel(app); } });
    }
    if (isAndroidHost() && !app.community) {
      var apk = nativeApkInfo(app);
      if (!apk) {
        notify(app.name + " APK is being built. Refresh A-Store in a few minutes.");
        loadApkIndex(true);
        return;
      }

      location.href = apk.url;
      return;
    }
    if (installationState(app) === "open") openApp(app);
    else {
      installApp(app);
      if (button) button.textContent = "Open";
    }
  }

  function normalizePath(path) {
    return String(path || "").replace(/\\/g, "/").replace(/^\.\//, "").replace(/^\/+/, "");
  }

  function resolveRelative(base, relative) {
    if (!relative || /^(?:[a-z]+:|\/\/|#|data:|blob:)/i.test(relative)) return relative;
    var baseParts = normalizePath(base).split("/");
    baseParts.pop();
    normalizePath(relative).split("/").forEach(function (part) {
      if (!part || part === ".") return;
      if (part === "..") baseParts.pop();
      else baseParts.push(part);
    });
    return baseParts.join("/");
  }

  function fileDataUrl(path, content) {
    if (typeof content !== "string") return "";
    if (/^data:/i.test(content)) return content;
    var extension = (path.split(".").pop() || "").toLowerCase();
    var mime = {
      png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml",
      mp4: "video/mp4", webm: "video/webm", mp3: "audio/mpeg", wav: "audio/wav", json: "application/json", css: "text/css", js: "text/javascript"
    }[extension] || "text/plain";
    return "data:" + mime + ";base64," + btoa(unescape(encodeURIComponent(content)));
  }

  function backendBridge(app) {
    var routes = {};
    try {
      var source = app.files["backend/routes.json"] || app.files["backend.json"] || "{}";
      routes = typeof source === "string" ? JSON.parse(source) : source;
    } catch (_) {}
    return "<script>(function(){var routes=" + JSON.stringify(routes) + ";" +
      "window.AStoreBackend={request:function(path,options){var method=((options&&options.method)||'GET').toUpperCase();var route=routes[method+' '+path]||routes[path];return Promise.resolve({ok:route!==undefined,status:route!==undefined?200:404,json:function(){return Promise.resolve(route===undefined?{error:'Route not found'}:route)},text:function(){return Promise.resolve(typeof route==='string'?route:JSON.stringify(route===undefined?{error:'Route not found'}:route))}})},get:function(path){return this.request(path)},post:function(path,body){return this.request(path,{method:'POST',body:body})}};" +
      "window.alert=function(message){parent.postMessage({type:'astore-alert',app:" + JSON.stringify(app.name) + ",message:String(message)},'*')};" +
      "})();<\/script>";
  }

  function compileAppDocument(app) {
    app = normalizeApp(app);
    var files = app.files || {};
    var html = String(files["index.html"] || "<!doctype html><html><body><h1>" + escapeHtml(app.name) + "</h1></body></html>");
    var parser = new DOMParser();
    var documentNode = parser.parseFromString(html, "text/html");
    documentNode.querySelectorAll("script[src]").forEach(function (element) {
      var path = resolveRelative("index.html", element.getAttribute("src"));
      if (Object.prototype.hasOwnProperty.call(files, path) && typeof files[path] === "string" && !/^data:/i.test(files[path])) {
        element.removeAttribute("src");
        element.textContent = files[path];
      }
    });
    documentNode.querySelectorAll('link[rel~="stylesheet"][href]').forEach(function (element) {
      var path = resolveRelative("index.html", element.getAttribute("href"));
      if (Object.prototype.hasOwnProperty.call(files, path) && typeof files[path] === "string") {
        var style = documentNode.createElement("style");
        style.textContent = files[path];
        element.replaceWith(style);
      }
    });
    documentNode.querySelectorAll("img[src],video[src],audio[src],source[src]").forEach(function (element) {
      var path = resolveRelative("index.html", element.getAttribute("src"));
      if (Object.prototype.hasOwnProperty.call(files, path)) element.setAttribute("src", fileDataUrl(path, files[path]));
    });
    documentNode.querySelectorAll("a[href]").forEach(function (element) {
      var href = element.getAttribute("href");
      var path = resolveRelative("index.html", href);
      if (Object.prototype.hasOwnProperty.call(files, path) && /\.html?$/i.test(path)) {
        element.addEventListener("click", function (event) { event.preventDefault(); });
      } else if (/^https?:/i.test(href || "")) element.setAttribute("target", "_blank");
    });
    documentNode.head.insertAdjacentHTML("afterbegin", backendBridge(app));
    return "<!doctype html>" + documentNode.documentElement.outerHTML;
  }

  function scanPackage(app) {
    var files = app.files || {};
    var metadata = [app.name, app.slug, app.description, app.publisher, app.category].filter(Boolean).join(" ");
    var source = (metadata + Object.keys(files).filter(function (path) { return typeof files[path] === "string" && !/^data:/i.test(files[path]); }).map(function (path) { return "\n/* " + path + " */\n" + files[path]; }).join("")).slice(0, 1200000);
    var issues = [];
    var blocked = "";
    if (!files["index.html"]) blocked = "The folder must contain index.html.";
    if (window.AOS_SECURITY_API && typeof window.AOS_SECURITY_API.dangerReason === "function") {
      blocked = blocked || window.AOS_SECURITY_API.dangerReason({name: app.name, securityScanText: source}, "app");
    }
    if (/\b(?:mirai|xorddos|wanna?cry|tsunami|pnscan|ddos[._:-]?kaiten|jupyter[._:-]?infostealer|magecart|fword|mydoom|lockbit|cryptolocker)\b/i.test(source)) blocked = blocked || "Known malware name or signature";
    if (/(?:localStorage|sessionStorage)\.clear\s*\(|indexedDB\.deleteDatabase\s*\(|caches\.keys\s*\(\)[\s\S]{0,200}caches\.delete/i.test(source)) blocked = blocked || "Code attempts to erase stored application data";
    if (/(?:document\.cookie|localStorage|sessionStorage)[\s\S]{0,180}(?:fetch\s*\(|sendBeacon|WebSocket)/i.test(source)) issues.push("Code may transmit browser data.");
    if (/(?:eval|new\s+Function)\s*\(/i.test(source)) issues.push("Code creates executable JavaScript dynamically.");
    if (/navigator\.(?:credentials|usb|serial|hid)|getUserMedia\s*\(/i.test(source)) issues.push("App requests sensitive device capabilities.");
    if (/window\.open\s*\(|target\s*=\s*["']_blank/i.test(source)) issues.push("App requests external windows; A-OS will keep these inside its browser.");
    if (/(?:setInterval|while\s*\(|for\s*\()[\s\S]{0,280}(?:fetch\s*\(|WebSocket)/i.test(source)) issues.push("Repeated network activity needs review.");
    var packageSize = new Blob([JSON.stringify(app)]).size;
    if (packageSize > MAX_PACKAGE_BYTES) blocked = "The app package is larger than 720 KB.";
    return {blocked: Boolean(blocked), reason: blocked, issues: issues, scannedAt: Date.now(), packageBytes: packageSize, engine: "A-OS Security + 1,000-app reputation baseline"};
  }

  function reviewText(app) {
    if (app.community) return {safe: true, title:"Package review passed", detail:market.labels(app) + ". Review access before installing. Automated scans can miss threats."};
    if (app.builtin) return {safe:true, title:"Included in A-Store", detail:"This app is part of the built-in catalog."};
    return {safe:false, title:"Review before opening", detail:app.scan?.reason || "Only open apps you trust."};
  }

  function appMedia(app, className) {
    if (app.video) return '<video class="' + className + '" src="' + escapeHtml(app.video) + '" muted loop playsinline preload="metadata"></video>';
    return '<img class="' + className + '" src="' + escapeHtml(app.preview || app.logo) + '" alt="">';
  }

  function appCard(app, rank) {
    var review = reviewText(app, rank);
    var article = document.createElement("article");
    article.className = "astore-card" + (app.community ? " astore-community" : "");
    article.dataset.slug = app.slug;
    article.innerHTML = '<button class="astore-card-preview" type="button" aria-label="View ' + escapeHtml(app.name) + '">' + appMedia(app, "") + '<span>' + escapeHtml(app.category) + '</span></button>' +
      '<div class="astore-card-body"><button type="button" class="astore-card-logo" aria-label="About ' + escapeHtml(app.name) + '"><img src="' + escapeHtml(app.logo) + '" alt=""></button><div class="astore-card-copy"><strong>' + escapeHtml(app.name) + '</strong><p>' + escapeHtml(app.description) + '</p><small>v' + escapeHtml(app.version) + ' - ' + (app.community ? 'Community' : Number(app.downloads || 0).toLocaleString() + ' downloads') + '</small></div></div>' +
      '<div class="astore-card-footer"><span class="astore-risk' + (review.safe ? " safe" : "") + '">' + escapeHtml(review.title) + '</span><div class="astore-card-actions">' + uninstallMarkup(app) + '<button class="primary" type="button" data-astore-action' + (isAndroidHost() && !app.community && app.slug !== "a-store-dev" && !nativeApkInfo(app) ? " disabled" : "") + '>' + actionLabel(app) + '</button></div></div>';
    article.querySelectorAll(".astore-card-preview,.astore-card-logo").forEach(function (button) { button.addEventListener("click", function () { openDetails(app, rank); }); });
    article.querySelector("[data-astore-action]").addEventListener("click", function (event) { performAppAction(app, event.currentTarget); });
    var uninstall = article.querySelector("[data-astore-uninstall]");
    if (uninstall) uninstall.addEventListener("click", function () { uninstallApp(app); });
    return article;
  }

  function openDetails(app, rank) {
    var review = reviewText(app, rank == null ? state.apps.findIndex(function (item) { return item.slug === app.slug; }) : rank);
    var layer = document.createElement("div");
    layer.className = "astore-modal astore-shell";
    layer.innerHTML = '<section class="astore-dialog" role="dialog" aria-modal="true"><header class="astore-dialog-head"><img src="' + escapeHtml(app.logo) + '" alt=""><span><strong>' + escapeHtml(app.name) + '</strong><small>' + escapeHtml(app.category) + ' - version ' + escapeHtml(app.version) + '</small></span><button class="astore-close" aria-label="Close"><img src="' + asset("Cross.png") + '" alt=""></button></header>' +
      '<div class="astore-detail-body"><div class="astore-detail-media">' + appMedia(app, "") + '</div><div class="astore-detail-copy"><div class="astore-detail-title"><img src="' + escapeHtml(app.logo) + '" alt=""><div><h2>' + escapeHtml(app.name) + '</h2><p>' + escapeHtml(app.publisher || "A-Store publisher") + '</p></div></div><p class="astore-detail-description">' + escapeHtml(app.description) + '</p><div class="astore-review-box' + (review.safe ? " safe" : "") + '"><strong>' + escapeHtml(review.title) + '</strong><p>' + escapeHtml(review.detail) + '</p></div>' + (isAndroidHost() && !app.community ? '<p class="astore-apk-note">Android installs this as a separate app. Updates keep the same app identity and saved data.</p>' : "") + '<div class="astore-inline-actions">' + uninstallMarkup(app) + '<button class="primary" data-install' + (isAndroidHost() && !app.community && app.slug !== "a-store-dev" && !nativeApkInfo(app) ? " disabled" : "") + '>' + actionLabel(app) + '</button>' + '</div></div></div></section>';
    layer.addEventListener("click", function (event) { if (event.target === layer) layer.remove(); });
    layer.querySelector(".astore-close").addEventListener("click", function () { layer.remove(); });
    layer.querySelector("[data-install]").addEventListener("click", function () { layer.remove(); performAppAction(app, this); });
    var uninstall = layer.querySelector("[data-astore-uninstall]");
    if (uninstall) uninstall.addEventListener("click", function () { uninstallApp(app); layer.remove(); });

    document.body.appendChild(layer);
    var video = layer.querySelector("video");
    if (video) video.play().catch(function () {});
  }

  // Give each link its own window and shelf entry, even for the same address.
  function openLink(url) {
    openApp({slug:"link-"+crypto.randomUUID(),name:url.host,url:url.href,logo:asset("Internet.png")},{popup:true});
  }

  function openPage(path,attach) {
    openApp({slug:"page-"+crypto.randomUUID(),name:path,logo:asset("Code.png")},{popup:true,attach:attach});
  }

  function openApp(app, options) {
    app = normalizeApp(app);
    if (window.AOS_SYSTEM_FILES?.intercept("site-" + app.slug)) return;
    options = options || {};
    if (app.slug === "a-store-dev") return openDeveloper();
    if (app.slug === "a-ai") {
      var shortcut = document.querySelector('button[aria-label="AI shortcut"]');
      if (shortcut) {
        if (!document.querySelector(".sparkle-embed")) shortcut.click();
        return;
      }
    }
    var existing = Array.from(document.querySelectorAll(".astore-app-instance[data-a-store-slug]")).find(function (layer) {
      return layer.dataset.aStoreSlug === app.slug;
    });
    if (existing) {
      focusAppWindow(existing);
      return;
    }
    var files = app.files && typeof app.files === "object" ? app.files : {};
    var packagedDocument = typeof app.devCode === "string" ? app.devCode : "";
    var remote = Boolean(/^https?:\/\//i.test(app.url || "") && !files["index.html"] && !packagedDocument);
    var santa = app.slug === santaGames.slug;
    if (remote && !options.popup && !santa && document.documentElement.dataset.aosStoreStandalone === "true") {
      location.href = app.url;
      return;
    }
    if (!app.community && !options.attach && !santa && !remote && !files["index.html"] && !packagedDocument) return notify("This app does not include index.html.");
    var layer = document.createElement("div");
    layer.className = "astore-window-layer astore-shell astore-app-instance astore-window-mode-" + app.windowMode + (options.locked ? " astore-lockscreen-app" : "");
    layer.dataset.aStoreSlug = app.slug;
    layer.dataset.aStoreName = app.name;
    if(options.popup) layer.dataset.linkWindow="true";
    layer.dataset.aStoreLogo = app.logo;
    var windowControls = app.windowMode === "close-only"
      ? '<div class="astore-window-controls"><button class="astore-close" aria-label="Close"><img src="' + asset("Cross.png") + '" alt=""></button></div>'
      : '<div class="astore-window-controls"><button data-window-minimize aria-label="Minimize">&#8722;</button><button data-window-maximize aria-label="Maximize">&#9633;</button><button class="astore-close" aria-label="Close"><img src="' + asset("Cross.png") + '" alt=""></button></div>';
    layer.innerHTML = '<section class="astore-app-window"><header class="astore-window-head"><img src="' + escapeHtml(app.logo) + '" alt=""><span><strong>' + escapeHtml(app.name) + '</strong><small>A-Store app - version ' + escapeHtml(app.version) + '</small></span>' + windowControls + '</header><iframe title="' + escapeHtml(app.name) + '" sandbox="allow-scripts allow-forms allow-modals allow-popups allow-downloads" referrerpolicy="no-referrer"></iframe></section>';
    layer.querySelector(".astore-close").addEventListener("click", function () { closeAppWindow(layer); });
    var minimize = layer.querySelector("[data-window-minimize]");
    if (minimize) minimize.addEventListener("click", function () {
      layer.dataset.aStoreMinimized = "true";
      layer.style.display = "none";
      ensureShelfButton();
    });
    var maximize = layer.querySelector("[data-window-maximize]");
    if (maximize) maximize.addEventListener("click", function () { toggleMaximize(layer); });
    var frame = layer.querySelector("iframe");
    if (options.popup) {
      var subtitle=layer.querySelector("header small");
      subtitle.textContent=remote?new URL(app.url).origin:"App page";
      subtitle.title=app.url||app.name;
    }
    if (app.community || options.attach) {
      frame.setAttribute("sandbox", "allow-scripts");
    } else if (santa) {
      // Only this bundled game uses the local origin for score and city preferences.
      frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-modals allow-popups");
      frame.src = santaGames.url;
    } else if (remote) {
      frame.dataset.webApp=app.url;
      frame.setAttribute("sandbox", "allow-scripts allow-forms allow-same-origin allow-modals allow-presentation");
      frame.setAttribute("allow", "clipboard-read; clipboard-write; fullscreen; autoplay; encrypted-media; picture-in-picture; web-share");
      frame.src = STORE_WEB_RUNTIME + "?goto=" + encodeURIComponent(app.url);
    } else {
      frame.dataset.legacy = "true";
      frame.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-downloads");
      var helpers="<script>"+(window.AOS_APP_ACTIONS?.script||"")+"<\/script>";
      var page=packagedDocument || compileAppDocument(app);
      frame.srcdoc=page.replace(/^(\s*<!doctype[^>]*>)?/i,match=>match+helpers);
    }
    document.body.appendChild(layer);
    activateAppWindow(layer);
    if (options.attach) Promise.resolve(options.attach(frame)).catch(function (e) { closeAppWindow(layer); notify(e.message); });
    if (app.community) market.open(frame,app).catch(function (e) { closeAppWindow(layer); notify(e.message); });
    ensureShelfButton();
  }

  function focusAppWindow(layer) {
    if (!layer) return;
    if (layer.dataset.aStoreMinimized === "true") {
      layer.dataset.aStoreMinimized = "false";
      layer.style.display = "block";
    }
    appWindowZ = appWindowZ >= 9800 ? 8200 : appWindowZ + 1;
    document.querySelectorAll(".astore-app-instance.astore-window-active").forEach(function (windowElement) {
      windowElement.classList.remove("astore-window-active");
    });
    layer.classList.add("astore-window-active");
    layer.style.zIndex = String(appWindowZ);
  }

  function closeAppWindow(layer) {
    if (layer) market.closed?.(layer.dataset.aStoreSlug);
    if(layer?.dataset.linkWindow) {
      try { localStorage.removeItem("aos-store-window:" + layer.dataset.aStoreSlug); } catch (_) {}
    }
    if (layer) layer.remove();
    ensureShelfButton();
  }

  function toggleMaximize(layer) {
    if (!layer) return;
    if (layer.dataset.aStoreMaximized === "true") {
      var saved = safeJson("aos-store-window:" + layer.dataset.aStoreSlug, null);
      if (saved) {
        layer.style.left = saved.left;
        layer.style.top = saved.top;
        layer.style.width = saved.width;
        layer.style.height = saved.height;
      }
      layer.dataset.aStoreMaximized = "false";
      return;
    }
    safeSet("aos-store-window:" + layer.dataset.aStoreSlug, JSON.stringify({
      left: layer.style.left,
      top: layer.style.top,
      width: layer.style.width || getComputedStyle(layer).width,
      height: layer.style.height || getComputedStyle(layer).height
    }));
    layer.dataset.aStoreMaximized = "true";
    layer.style.left = "8px";
    layer.style.top = "8px";
    layer.style.width = "calc(100vw - 16px)";
    layer.style.height = "calc(100dvh - 84px)";
  }

  function activateAppWindow(layer) {
    if (!layer || layer.dataset.aStoreInteractive === "true") return;
    layer.dataset.aStoreInteractive = "true";
    var offset = appWindowCascade++ % 7;
    var width = Math.min(1040, Math.max(360, window.innerWidth - 48));
    var height = Math.min(720, Math.max(260, window.innerHeight - 104));
    layer.style.left = Math.max(8, Math.round((window.innerWidth - width) / 2) + offset * 16) + "px";
    layer.style.top = Math.max(8, Math.round((window.innerHeight - height) / 2) + offset * 12) + "px";
    var header = layer.querySelector(".astore-window-head");
    if (header) {
      header.addEventListener("pointerdown", function (event) {
        if (event.button !== 0 || event.target.closest("button, input, select, textarea, a")) return;
        event.preventDefault();
        focusAppWindow(layer);
        var bounds = layer.getBoundingClientRect();
        var startX = event.clientX;
        var startY = event.clientY;
        var originX = bounds.left;
        var originY = bounds.top;
        function move(moveEvent) {
          var nextX = Math.max(0, Math.min(window.innerWidth - 80, originX + moveEvent.clientX - startX));
          var nextY = Math.max(0, Math.min(window.innerHeight - 54, originY + moveEvent.clientY - startY));
          layer.style.left = nextX + "px";
          layer.style.top = nextY + "px";
        }
        function stop() {
          window.removeEventListener("pointermove", move, true);
          window.removeEventListener("pointerup", stop, true);
          window.removeEventListener("pointercancel", stop, true);
        }
        window.addEventListener("pointermove", move, true);
        window.addEventListener("pointerup", stop, true);
        window.addEventListener("pointercancel", stop, true);
      });
      header.addEventListener("dblclick", function (event) {
        if (event.target.closest("button")) return;
        if (layer.classList.contains("astore-window-mode-close-only")) return;
        toggleMaximize(layer);
      });
    }
    layer.addEventListener("pointerdown", function () { focusAppWindow(layer); });
    focusAppWindow(layer);
  }

  function showAosAlert(appName, message) {
    var layer = document.createElement("div");
    layer.className = "astore-modal astore-shell";
    layer.innerHTML = '<section class="astore-dialog" style="width:min(430px,94vw)"><header class="astore-dialog-head"><img src="' + asset("OS Logo.png") + '" alt=""><span><strong>' + escapeHtml(appName || "A-Store app") + '</strong><small>Message from app</small></span></header><div style="padding:22px"><p style="margin:0 0 18px;line-height:1.55">' + escapeHtml(message) + '</p><button class="primary" data-ok>OK</button></div></section>';
    layer.querySelector("[data-ok]").addEventListener("click", function () { layer.remove(); });
    document.body.appendChild(layer);
  }

  window.addEventListener("message", function (event) {
    var data = event.data;
    if (!data || typeof data !== "object") return;
    var source=Array.from(document.querySelectorAll(".astore-app-instance iframe[data-legacy],.astore-app-instance iframe[data-web-app]")).find(function (frame) { return frame.contentWindow === event.source; });
    if (!source) return;
    if (["astore-open","aos-new-tab","aos:new-tab","open-new-tab"].includes(data.type)) {
      var url=window.AOS_APP_ACTIONS?.webAddress(data.url,source.dataset.webApp);
      if (url) window.AOS_APP_ACTIONS.handle(source,{action:"link",url:url.href});
    }
    if (!source.dataset.legacy) return;
    if (data.type === "astore-alert") showAosAlert(data.app, data.message);
  });

  function renderCards(container, apps) {
    container.innerHTML = "";
    if (!apps.length) {
      container.innerHTML = '<div class="astore-empty">No apps match this search.</div>';
      return;
    }
    apps.forEach(function (app) { container.appendChild(appCard(app, state.apps.findIndex(function (item) { return item.slug === app.slug; }))); });
  }

  function studioBanner(container) {
    container.innerHTML = `<div class="studio-copy">
      <span>A-Store Studio</span>
      <h2>Build your own app.</h2>
      <p>Start with A-Paint, edit the code and see your changes live. Download your .app and submit it on GitHub.</p>
      <button type="button" data-start>Open Studio <span aria-hidden="true">→</span></button>
    </div>
    <div class="studio-art" aria-hidden="true">
      <div class="code-sample"><div>● ● ● &nbsp; &nbsp; paint.js</div><pre><b>const</b> canvas = <i>document</i>
  .querySelector(<em>'canvas'</em>);

<b>function</b> <i>draw</i>() {
  ctx.fillStyle = <em>'#ff6649'</em>;
  ctx.beginPath();
  ctx.arc(<em>80, 45, 23, 0, 7</em>);
  ctx.fill();
}</pre></div>
      <div class="paint-sample"><div>A-Paint <span>Clear</span></div>
        <svg viewBox="0 0 255 138"><circle cx="166" cy="46" r="31" fill="#ff6649"/>
        <path d="M37 80C106 -8 120 144 219 65 M37 93C106 5 120 157 219 78 M37 106C106 18 120 170 219 91" stroke="#424bd5" fill="none" stroke-width="6" stroke-linecap="round"/></svg>
        <div><b></b></div></div>
    </div>`;
    container.querySelector("[data-start]").onclick = openDeveloper;
  }

  function renderStandalone(root) {
    root.className = "astore-shell";
    root.innerHTML = '<header class="astore-topbar"><div class="astore-brand"><span>A</span><div><strong>A-Store</strong><small>Apps for A-OS and Android</small></div></div><label class="astore-search"><img src="' + asset("Search.svg") + '" alt=""><input type="search" placeholder="Search apps, categories, and publishers"></label><div class="astore-actions"><button data-refresh aria-label="Refresh catalog">Refresh</button><button class="astore-install-pwa" data-install-pwa hidden>Install on Windows</button><a class="astore-button" href="' + ANDROID_APK_URL + '">A-Store for Android</a><button class="primary astore-dev-entry" data-dev><span aria-hidden="true">&lt;/&gt;</span>Make an app</button></div></header><main class="astore-main"><section class="astore-section"><div class="studio-promo" data-featured></div></section><section class="astore-section"><div class="astore-section-head"><div><h2>All apps</h2><p>Choose an app to see its details and permissions.</p></div><span class="astore-trust-label" data-count></span></div><div class="astore-grid" data-grid></div><div class="astore-error" data-error hidden></div></section></main>';
    var search = root.querySelector("input[type=search]");
    var grid = root.querySelector("[data-grid]");
    var featured = root.querySelector("[data-featured]");
    studioBanner(featured);
    var error = root.querySelector("[data-error]");
    var installButton = root.querySelector("[data-install-pwa]");
    function refreshView() {
      var query = search.value.trim().toLowerCase();
      var apps = state.apps.filter(function (app) { return matchesSearch(app, query); });
      renderCards(grid, apps);
      featured.parentElement.hidden = !!query;
      root.querySelector("[data-count]").textContent = apps.length + (apps.length === 1 ? " app" : " apps") + (query ? " found" : " in catalog");
      error.hidden = !state.error;
      error.textContent = state.error;
      installButton.hidden = !state.installPrompt;
    }
    search.addEventListener("input", refreshView);
    root.querySelector("[data-dev]").addEventListener("click", function () { openDeveloper(); });

    root.querySelector("[data-refresh]").addEventListener("click", function () { loadCatalog(true); loadApkIndex(true); });
    installButton.addEventListener("click", async function () {
      if (!state.installPrompt) return;
      state.installPrompt.prompt();
      await state.installPrompt.userChoice;
      state.installPrompt = null;
      emit();
    });
    subscribe(refreshView);
    loadCatalog().then(refreshView);
    loadApkIndex().then(refreshView);
  }

  // Use the desktop's own install and launch actions for its existing web apps.
  // Package installs (including updates) stay with the reviewed store runtime.
  function watchCatalog(refresh) {
    loadCatalog();
    refresh();
    return subscribe(refresh);
  }

  function matchesSearch(app, query) {
    return !query || [app.name, app.description, app.category, app.publisher, app.domain,
      app.community ? "GitHub" : ""].join(" ").toLowerCase().includes(query);
  }

  function classicCatalog(desktopApps, search) {
    var q = String(search || "").trim().toLowerCase();
    var native = desktopApps.filter(function (app) {
      if (app.storeSlug && state.apps.some(function (item) { return item.slug === app.storeSlug; })) return false;
      return matchesSearch(app, q);
    });
    var nativeNames = new Set(native.map(function (app) { return app.name.toLowerCase(); }));
    var listings = state.apps.filter(function (app) {
      if (!app.community && nativeNames.has(app.name.toLowerCase())) return false;
      return matchesSearch(app, q);
    });
    return listings.map(function (app) { return {storeListing: app}; }).concat(native);
  }

  function classicAction(h, app) {
    return h("button", {
      type: "button", "data-astore-action": "",
      onClick: function (event) { performAppAction(app, event.currentTarget); }
    }, actionLabel(app));
  }

  function classicCard(React, app) {
    var h = React.createElement;
    function details() { openDetails(app, state.apps.indexOf(app)); }
    return h("article", {key: "store:" + app.slug, "data-slug": app.slug},
      h("div", {className: "site-preview", role: "button", tabIndex: 0, "aria-label": "View " + app.name,
        onClick: details, onKeyDown: function (event) {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); details(); }
        }},
        h("img", {src: app.preview || app.logo, alt: ""}),
        h("span", null, app.community ? "GitHub" : app.category)),
      h("section", {onClick: details, title: app.description},
        h("img", {src: app.logo, alt: ""}),
        h("div", null, h("b", null, app.name), h("p", null, app.description))),
      classicAction(h, app));
  }

  function classicFeature(React, search) {
    if (search) return null;
    var h = React.createElement;
    var app = state.apps.find(function (a) { return a.slug === "a-paint" && a.community; }) || BUILT_INS[0];
    return h("div", {className: "featured astore-feature"},
      h("img", {src: app.logo, alt: ""}),
      h("div", null, h("small", null, "FEATURED FOR A-OS"), h("h2", null, app.name),
        h("p", null, app.description), classicAction(h, app)));
  }

  function ensureShelfButton() {
    var grid = document.querySelector(".launcher > div");
    if (grid) {
      var packages = market.installed();
      grid.querySelectorAll("[data-astore-installed]").forEach(function (b) {
        if (!packages.some(function (app) { return app.sha256 === b.dataset.astoreInstalled; })) b.remove();
      });
      packages.forEach(function (app) {
        if (grid.querySelector('[data-astore-installed="'+app.sha256+'"]')) return;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.astoreInstalled = app.sha256;
        btn.dataset.searchAliases = app.slug + ".app " + app.name + ".app";
        btn.innerHTML = '<span><img src="'+escapeHtml(app.logo)+'" alt=""></span>'+escapeHtml(app.name);
        btn.onclick = function () { document.querySelector(".launcher header button")?.click(); openApp(app); };
        grid.append(btn);
      });
      var shortcut = grid.querySelector("[data-santa-launch]");
      var installed = installationState(santaGames) === "open";
      if (shortcut && !installed) shortcut.remove();
      if (installed && !shortcut) {
        shortcut = document.createElement("button");
        shortcut.type = "button";
        shortcut.dataset.santaLaunch = "true";
        shortcut.innerHTML = '<span><img src="' + santaGames.logo + '" alt=""></span>Santa Games';
        shortcut.onclick = function () {
          var close = document.querySelector(".launcher header button");
          if (close) close.click();
          playSantaGames();
        };
        grid.appendChild(shortcut);
      }
    }
    var running = Array.from(document.querySelectorAll(".astore-app-instance[data-a-store-slug]")).map(function (layer) {
      return {
        slug: layer.dataset.aStoreSlug,
        name: layer.dataset.aStoreName || "A-Store app",
        logo: layer.dataset.aStoreLogo || asset("Code.png"),
        layer: layer
      };
    });
    document.querySelectorAll(".shelf").forEach(function (shelf) {
      Array.from(shelf.querySelectorAll("[data-astore-shelf]")).forEach(function (button) {
        if (!running.some(function (app) { return app.slug === button.dataset.astoreShelf; })) button.remove();
      });
      running.forEach(function (app) {
        var existing = Array.from(shelf.querySelectorAll("[data-astore-shelf]")).find(function (button) {
          return button.dataset.astoreShelf === app.slug;
        });
        if (existing) {
          if (existing.title !== app.name) {
            existing.title = app.name;
            existing.setAttribute("aria-label", app.name);
          }
          var img = existing.querySelector("img");
          if (img && img.getAttribute("src") !== app.logo) img.src = app.logo;
          return;
        }
        var button = document.createElement("button");
        button.className = "astore-shelf-button state-open";
        button.dataset.astoreShelf = app.slug;
        button.title = app.name;
        button.setAttribute("aria-label", app.name);
        button.innerHTML = '<img src="' + escapeHtml(app.logo) + '" alt="">';
        button.addEventListener("click", function () {
          var current = Array.from(document.querySelectorAll(".astore-app-instance[data-a-store-slug]")).find(function (layer) {
            return layer.dataset.aStoreSlug === app.slug;
          });
          if (current) focusAppWindow(current);
        });
        shelf.insertBefore(button, shelf.querySelector(".status") || null);
      });
    });
  }

  function openDeveloper() {
    if (document.querySelector("#astore-studio")) return;
    var dialog = document.createElement("dialog");
    dialog.id = "astore-studio";
    dialog.innerHTML = '<iframe title="A-Store Studio" src="./store-dev.html?v=media1"></iframe>';
    var frame = dialog.firstElementChild;
    function receive(event) {
      if (event.source === frame.contentWindow && event.origin === self.origin && event.data?.type === "astore-studio-close") dialog.close();
    }
    window.addEventListener("message", receive);
    dialog.onclose = function () { window.removeEventListener("message", receive); dialog.remove(); };
    document.body.appendChild(dialog);
    dialog.showModal();
  }

  function init() {
    window.addEventListener("astore-installed-change", function () {
      ensureShelfButton();
      emit();
    });
    window.addEventListener("beforeinstallprompt", function (event) { event.preventDefault(); state.installPrompt = event; emit(); });
    state.apps = mergeCatalog([]);
    var standaloneRoot = document.querySelector("[data-astore-root]");
    if (standaloneRoot) renderStandalone(standaloneRoot);
    var observer = new MutationObserver(function () { ensureShelfButton(); });
    observer.observe(document.documentElement, {childList: true, subtree: true});
    loadCatalog();
    loadApkIndex();
    function refreshActive() {
      if (!document.hidden && document.querySelector("[data-astore-desktop],[data-astore-root],.astore-app-instance")) loadCatalog();
    }
    window.addEventListener("focus", refreshActive);
    setInterval(refreshActive, 300000);
    setInterval(function () { loadApkIndex(false); }, 120000);

    window.addEventListener("aos-restore-app", function (event) {
      var detail = event.detail || {};
      if (!detail.slug) return;
      var app = state.apps.concat(BUILT_INS).find(function (candidate) { return candidate.slug === detail.slug; });
      if (app) openApp(app);
    });
  }

  window.AOS_STORE_PLATFORM = {
    watchCatalog: watchCatalog,
    classicCatalog: classicCatalog,
    classicFeature: classicFeature,
    classicCard: classicCard,
    loadCatalog: loadCatalog,
    playSantaGames: playSantaGames,
    openDeveloper: openDeveloper,
    openDetails: openDetails,
    openApp: openApp,
    openLink: openLink,
    openPage: openPage,
    notify: notify,
    installApp: installApp,
    uninstallApp: uninstallApp,
    loadApkIndex: loadApkIndex,
    scanPackage: scanPackage,
    compileAppDocument: compileAppDocument,
    signIn: signIn,
    signOut: signOut,
    getState: function () { return state; }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once: true});
  else init();
})();
