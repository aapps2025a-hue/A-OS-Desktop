(function () {
  "use strict";

  if (window.AOS_AI_CHAT_BRIDGE) return;

  var AAI_ORIGIN = "https://a-ai.web.app";
  var AAI_EMBED_URL = AAI_ORIGIN + "/askembed";
  var CHATS_KEY = "aos-ai-desktop-chats";
  var FILES_KEY = "aos-files";
  var BRIDGE_SOURCE = "A-OS AI Chat Bridge";
  var MAX_TEXT_SIZE = 1024 * 1024;
  var CHAT_ICON = "./assets/icons/AI Services (Hidden App).png";
  var FILE_ICON = "./assets/icons/Text Editor.png";
  var activeDrag = null;
  var requestCounter = 0;
  var exportRequests = new Map();
  var topWindowZ = 2147481200;
  var scheduled = false;

  function parseJson(value, fallback) {
    try {
      var parsed = JSON.parse(value || "null");
      return parsed == null ? fallback : parsed;
    } catch (_) {
      return fallback;
    }
  }

  function readJson(key, fallback) {
    try { return parseJson(localStorage.getItem(key), fallback); } catch (_) { return fallback; }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  function uid(prefix) {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return prefix + window.crypto.randomUUID();
    return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function clamp(value, minimum, maximum) {
    return Math.min(maximum, Math.max(minimum, Number(value) || minimum));
  }

  function cleanTitle(value) {
    return String(value || "A-AI Chat").replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 64) || "A-AI Chat";
  }

  function fallbackSnapshot() {
    return {
      title: "A-AI Chat " + new Date().toLocaleString([], {month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"}),
      url: AAI_EMBED_URL,
      createdAt: Date.now()
    };
  }

  function normalizeSnapshot(value) {
    value = value && typeof value === "object" ? value : {};
    var snapshot = {
      title: cleanTitle(value.title || value.name || "A-AI Chat"),
      url: AAI_EMBED_URL,
      createdAt: Number(value.createdAt) || Date.now()
    };
    if (value.id != null) snapshot.remoteId = String(value.id).slice(0, 180);
    if (value.chatId != null) snapshot.remoteId = String(value.chatId).slice(0, 180);
    if (Array.isArray(value.messages)) snapshot.messages = value.messages.slice(0, 250);
    if (value.transcript != null) snapshot.transcript = String(value.transcript).slice(0, MAX_TEXT_SIZE);
    try {
      var candidate = new URL(value.url || AAI_EMBED_URL, AAI_ORIGIN);
      if (candidate.origin === AAI_ORIGIN) snapshot.url = candidate.href;
    } catch (_) {}
    return snapshot;
  }

  function notify(message) {
    window.dispatchEvent(new CustomEvent("aos-notification", {detail: {message: message}}));
    var existing = document.querySelector(".aos-ai-chat-toast");
    if (existing) existing.remove();
    var toast = document.createElement("div");
    toast.className = "aos-ai-chat-toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;
    document.body.appendChild(toast);
    window.setTimeout(function () { toast.remove(); }, 3300);
  }

  function readChats() {
    var chats = readJson(CHATS_KEY, []);
    return Array.isArray(chats) ? chats : [];
  }

  function saveChats(chats) {
    writeJson(CHATS_KEY, chats.slice(0, 80));
  }

  function readFiles() {
    var files = readJson(FILES_KEY, []);
    return Array.isArray(files) ? files : [];
  }

  function saveFiles(files) {
    if (!writeJson(FILES_KEY, files)) return false;
    window.dispatchEvent(new CustomEvent("aos-files-change"));
    window.dispatchEvent(new CustomEvent("aos-files-changed"));
    return true;
  }

  function textFile(file) {
    if (!file || file.protected || file.type !== "file" || file.__deletedAt) return false;
    var mime = String(file.mime || "").toLowerCase();
    var name = String(file.name || "").toLowerCase();
    if (mime.indexOf("text/") === 0 || /json|javascript|xml|yaml/.test(mime)) return true;
    return /\.(txt|md|markdown|json|js|mjs|cjs|ts|tsx|jsx|css|scss|html|htm|xml|yml|yaml|ini|cfg|conf|log|csv|sh|bash|py|java|c|cc|cpp|h|hpp|rs|go)$/i.test(name);
  }

  function fileSize(file) {
    return new Blob([String(file && file.content == null ? "" : file.content)]).size;
  }

  function textFiles() {
    return readFiles().filter(function (file) { return textFile(file) && fileSize(file) <= MAX_TEXT_SIZE; });
  }

  function fileMetadata(file) {
    return {
      id: String(file.id || ""),
      name: String(file.name || "Untitled"),
      parent: String(file.parent || "root"),
      mime: String(file.mime || "text/plain"),
      size: fileSize(file)
    };
  }

  function uniqueChatFileName(title, files) {
    var base = cleanTitle(title);
    var name = base + ".aichat";
    var index = 2;
    while (files.some(function (file) { return file && !file.__deletedAt && String(file.name).toLowerCase() === name.toLowerCase(); })) {
      name = base + " " + index + ".aichat";
      index += 1;
    }
    return name;
  }

  function chatFileParent(files) {
    var documents = files.find(function (file) {
      return file && !file.__deletedAt && file.type === "folder" && String(file.name).toLowerCase() === "documents";
    });
    return documents ? documents.id : "root";
  }

  function organiseChatFiles() {
    var files = readFiles();
    var parent = chatFileParent(files);
    if (parent === "root") return;
    var changed = false;
    files.forEach(function (file) {
      if (file && file.mime === "application/x-aos-ai-chat" && file.parent === "root") {
        file.parent = parent;
        changed = true;
      }
    });
    if (changed) saveFiles(files);
  }

  function elementRect(element, desktopRect) {
    var bounds = element.getBoundingClientRect();
    return {
      left: bounds.left - desktopRect.left,
      top: bounds.top - desktopRect.top,
      right: bounds.right - desktopRect.left,
      bottom: bounds.bottom - desktopRect.top,
      width: bounds.width,
      height: bounds.height
    };
  }

  function intersects(first, second, padding) {
    return first.left < second.right + padding && first.right + padding > second.left && first.top < second.bottom + padding && first.bottom + padding > second.top;
  }

  function chatPosition(desktop, clientX, clientY, ignoredId) {
    var rect = desktop.getBoundingClientRect();
    var width = 76;
    var height = 86;
    var maximumX = Math.max(8, rect.width - width - 8);
    var maximumY = Math.max(8, rect.height - height - 8);
    var preferred = {
      left: clamp(Math.round(((Number(clientX) || rect.left + 92) - rect.left - width / 2) / 12) * 12, 8, maximumX),
      top: clamp(Math.round(((Number(clientY) || rect.top + 180) - rect.top - height / 2) / 12) * 12, 8, maximumY)
    };
    var reserved = [];
    desktop.querySelectorAll(".desktop-files > button, #aos-desktop-widgets-layer > div, .shelf").forEach(function (element) {
      if (ignoredId && element.dataset && element.dataset.aosAiChat === ignoredId) return;
      var item = elementRect(element, rect);
      if (item.width && item.height) reserved.push(item);
    });
    var candidates = [preferred];
    for (var y = 12; y <= maximumY; y += 18) {
      for (var x = 12; x <= maximumX; x += 18) candidates.push({left: x, top: y});
    }
    return candidates.find(function (candidate) {
      var item = {left: candidate.left, top: candidate.top, right: candidate.left + width, bottom: candidate.top + height};
      return !reserved.some(function (reservedItem) { return intersects(item, reservedItem, 7); });
    }) || preferred;
  }

  function chatFilePayload(record) {
    return JSON.stringify({
      type: "aos-ai-chat",
      version: 1,
      chatId: record.id,
      title: record.title,
      snapshot: record.snapshot
    });
  }

  function saveChat(snapshot, clientX, clientY) {
    var desktop = document.querySelector(".desktop");
    if (!desktop) return null;
    snapshot = normalizeSnapshot(snapshot || fallbackSnapshot());
    var files = readFiles();
    var record = {
      id: uid("aai-chat-"),
      fileId: uid("aai-file-"),
      title: snapshot.title,
      fileName: uniqueChatFileName(snapshot.title, files),
      snapshot: snapshot,
      createdAt: Date.now(),
      x: 12,
      y: 120
    };
    var position = chatPosition(desktop, clientX, clientY);
    record.x = position.left;
    record.y = position.top;
    var chats = readChats();
    chats.push(record);
    saveChats(chats);
    files.push({
      id: record.fileId,
      name: record.fileName,
      type: "file",
      parent: chatFileParent(files),
      content: chatFilePayload(record),
      mime: "application/x-aos-ai-chat",
      icon: "AI Services (Hidden App).png"
    });
    saveFiles(files);
    renderShortcuts();
    if (window.AOS_TASKBAR_STUDIO && typeof window.AOS_TASKBAR_STUDIO.resolveWidgets === "function") window.AOS_TASKBAR_STUDIO.resolveWidgets();
    notify(record.title + " was saved to the desktop and Files");
    return record;
  }

  function moveChat(id, clientX, clientY) {
    var desktop = document.querySelector(".desktop");
    if (!desktop) return;
    var chats = readChats();
    var record = chats.find(function (chat) { return chat.id === id; });
    if (!record) return;
    var position = chatPosition(desktop, clientX, clientY, id);
    record.x = position.left;
    record.y = position.top;
    saveChats(chats);
    renderShortcuts();
  }

  function recordFromChatFile(file) {
    var value = parseJson(file && file.content, null);
    if (!value || value.type !== "aos-ai-chat") return null;
    var saved = readChats().find(function (chat) { return chat.id === value.chatId; });
    if (saved) return saved;
    return {
      id: value.chatId || uid("aai-chat-file-"),
      fileId: file.id,
      fileName: file.name,
      title: cleanTitle(value.title || file.name.replace(/\.aichat$/i, "")),
      snapshot: normalizeSnapshot(value.snapshot || {}),
      createdAt: Date.now(),
      x: 12,
      y: 120
    };
  }

  function renderShortcuts() {
    var desktop = document.querySelector(".desktop");
    var container = desktop && desktop.querySelector(".desktop-files");
    if (!container) return;
    var chats = readChats();
    container.querySelectorAll(".aos-ai-chat-shortcut").forEach(function (button) {
      if (!chats.some(function (chat) { return chat.id === button.dataset.aosAiChat; })) button.remove();
    });
    chats.forEach(function (chat) {
      var selector = '[data-aos-ai-chat="' + CSS.escape(chat.id) + '"]';
      var button = container.querySelector(selector);
      if (!button) {
        button = document.createElement("button");
        button.type = "button";
        button.className = "aos-ai-chat-shortcut";
        button.dataset.aosAiChat = chat.id;
        button.draggable = true;
        button.innerHTML = '<span><img src="' + CHAT_ICON + '" alt=""></span><b></b>';
        button.addEventListener("click", function (event) {
          event.preventDefault();
          event.stopPropagation();
          container.querySelectorAll(".aos-ai-chat-shortcut-selected").forEach(function (item) { item.classList.remove("aos-ai-chat-shortcut-selected"); });
          button.classList.add("aos-ai-chat-shortcut-selected");
        });
        button.addEventListener("dblclick", function (event) {
          event.preventDefault();
          event.stopPropagation();
          var item = readChats().find(function (entry) { return entry.id === button.dataset.aosAiChat; });
          if (item) openChat(item);
        });
        button.addEventListener("dragstart", function (event) {
          activeDrag = {kind: "existing", id: button.dataset.aosAiChat};
          button.classList.add("aos-ai-chat-dragging");
          event.dataTransfer.effectAllowed = "move";
          event.dataTransfer.setData("text/x-aos-ai-chat", button.dataset.aosAiChat);
        });
        button.addEventListener("dragend", function () {
          button.classList.remove("aos-ai-chat-dragging");
          window.setTimeout(function () { activeDrag = null; }, 0);
        });
        container.appendChild(button);
      }
      button.style.left = Math.round(Number(chat.x) || 12) + "px";
      button.style.top = Math.round(Number(chat.y) || 120) + "px";
      button.setAttribute("aria-label", chat.title + " chat");
      button.title = "Double-click to open " + chat.title;
      button.querySelector("b").textContent = chat.title;
    });
  }

  function aaiFrames() {
    return Array.from(document.querySelectorAll('.sparkle-embed iframe, .aos-ai-chat-window iframe[src^="https://a-ai.web.app/"]'));
  }

  function isTrustedAaiEvent(event) {
    if (event.origin !== AAI_ORIGIN) return false;
    return aaiFrames().some(function (frame) { return frame.contentWindow === event.source; });
  }

  function postToFrame(frame, message) {
    if (!frame || !frame.contentWindow) return false;
    frame.contentWindow.postMessage(Object.assign({source: BRIDGE_SOURCE}, message), AAI_ORIGIN);
    return true;
  }

  function reply(source, type, requestId, detail) {
    if (!source || typeof source.postMessage !== "function") return;
    source.postMessage(Object.assign({source: BRIDGE_SOURCE, type: type, requestId: requestId}, detail || {}), AAI_ORIGIN);
  }

  function requestExport(frame) {
    frame = frame || document.querySelector(".sparkle-embed iframe");
    if (!frame) return Promise.resolve(fallbackSnapshot());
    var requestId = "aos-chat-export-" + (++requestCounter);
    return new Promise(function (resolve) {
      var timer = window.setTimeout(function () {
        exportRequests.delete(requestId);
        resolve(fallbackSnapshot());
      }, 850);
      exportRequests.set(requestId, function (snapshot) {
        window.clearTimeout(timer);
        exportRequests.delete(requestId);
        resolve(normalizeSnapshot(snapshot));
      });
      postToFrame(frame, {type: "aai:request-chat-export", requestId: requestId});
    });
  }

  function focusWindow(windowElement) {
    topWindowZ += 1;
    windowElement.style.zIndex = String(topWindowZ);
    document.querySelectorAll(".aos-ai-chat-window.aos-ai-chat-window-active").forEach(function (item) { item.classList.remove("aos-ai-chat-window-active"); });
    windowElement.classList.add("aos-ai-chat-window-active");
  }

  function safeChatUrl(snapshot) {
    try {
      var url = new URL(snapshot && snapshot.url || AAI_EMBED_URL, AAI_ORIGIN);
      return url.origin === AAI_ORIGIN ? url.href : AAI_EMBED_URL;
    } catch (_) {
      return AAI_EMBED_URL;
    }
  }

  function makeWindowDraggable(windowElement, handle) {
    handle.addEventListener("pointerdown", function (event) {
      if (event.button !== 0 || event.target.closest("button")) return;
      var rect = windowElement.getBoundingClientRect();
      var offsetX = event.clientX - rect.left;
      var offsetY = event.clientY - rect.top;
      handle.setPointerCapture(event.pointerId);
      focusWindow(windowElement);
      function move(moveEvent) {
        var maximumLeft = Math.max(0, window.innerWidth - windowElement.offsetWidth);
        var maximumTop = Math.max(0, window.innerHeight - 82 - windowElement.offsetHeight);
        windowElement.style.left = clamp(moveEvent.clientX - offsetX, 0, maximumLeft) + "px";
        windowElement.style.top = clamp(moveEvent.clientY - offsetY, 0, maximumTop) + "px";
      }
      function end(endEvent) {
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", end);
        handle.removeEventListener("pointercancel", end);
        try { handle.releasePointerCapture(endEvent.pointerId); } catch (_) {}
      }
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", end);
      handle.addEventListener("pointercancel", end);
      event.preventDefault();
    });
  }

  function openFileWorkspace(file, frame) {
    if (!file || !textFile(file)) return null;
    var existing = document.querySelector('[data-aos-ai-file-workspace="' + CSS.escape(String(file.id)) + '"]');
    if (existing) {
      focusWindow(existing);
      return existing;
    }
    var workspace = document.createElement("section");
    workspace.className = "aos-ai-file-workspace";
    workspace.dataset.aosAiFileWorkspace = String(file.id);
    workspace.setAttribute("role", "dialog");
    workspace.setAttribute("aria-label", "A-AI file editor for " + file.name);
    workspace.style.left = "16px";
    workspace.style.top = "74px";

    var header = document.createElement("header");
    var icon = document.createElement("img");
    icon.src = "./assets/icons/Files.png";
    icon.alt = "";
    var title = document.createElement("span");
    var titleStrong = document.createElement("b");
    var titleSmall = document.createElement("small");
    titleStrong.textContent = file.name;
    titleSmall.textContent = "Shared draft for A-AI";
    title.append(titleStrong, titleSmall);
    var close = document.createElement("button");
    close.type = "button";
    close.title = "Stop sharing";
    close.setAttribute("aria-label", "Close A-AI file editor");
    close.innerHTML = '<img src="./assets/icons/Cross.png" alt="">';
    header.append(icon, title, close);

    var main = document.createElement("div");
    main.className = "aos-ai-file-workspace-main";
    var currentLabel = document.createElement("label");
    currentLabel.textContent = "Current file content";
    var current = document.createElement("pre");
    var currentContent = String(file.content == null ? "" : file.content);
    current.textContent = currentContent.slice(0, 10000) + (currentContent.length > 10000 ? "\n[Preview stops after 10,000 characters]" : "");
    currentLabel.appendChild(current);
    var draftLabel = document.createElement("label");
    draftLabel.textContent = "A-AI draft";
    var draft = document.createElement("textarea");
    draft.value = currentContent;
    draft.setAttribute("aria-label", "A-AI draft for " + file.name);
    draft.spellcheck = false;
    draftLabel.appendChild(draft);
    main.append(currentLabel, draftLabel);

    var footer = document.createElement("footer");
    var stop = actionButton("Stop sharing", false);
    var review = actionButton("Review changes", true);
    review.setAttribute("aria-label", "Review A-AI changes to " + file.name);
    footer.append(stop, review);
    workspace.append(header, main, footer);
    (document.querySelector(".desktop") || document.body).appendChild(workspace);
    focusWindow(workspace);
    makeWindowDraggable(workspace, header);
    workspace.addEventListener("pointerdown", function () { focusWindow(workspace); });
    function remove() { workspace.remove(); }
    close.addEventListener("click", remove);
    stop.addEventListener("click", remove);
    review.addEventListener("click", async function () {
      var result = await requestFileEdit({fileId: file.id, content: draft.value, summary: "Changes prepared in the A-AI file workspace"});
      if (!result.ok) return;
      file.content = draft.value;
      current.textContent = draft.value.slice(0, 10000) + (draft.value.length > 10000 ? "\n[Preview stops after 10,000 characters]" : "");
    });
    postToFrame(frame, {type: "aai:file-context", file: fileMetadata(file), content: currentContent});
    notify(file.name + " is ready for A-AI. Ask it to type changes into the visible draft, then review them.");
    return workspace;
  }

  function openChat(record) {
    record = record && record.snapshot ? record : {id: uid("aai-live-"), title: "A-AI Chat", snapshot: normalizeSnapshot(record || {})};
    var existing = document.querySelector('[data-aos-ai-window-chat="' + CSS.escape(record.id) + '"]');
    if (existing) {
      focusWindow(existing);
      return existing;
    }
    var desktop = document.querySelector(".desktop") || document.body;
    var windowElement = document.createElement("section");
    windowElement.className = "aos-ai-chat-window";
    windowElement.dataset.aosAiWindowChat = record.id;
    windowElement.setAttribute("role", "dialog");
    windowElement.setAttribute("aria-label", record.title);
    var width = Math.min(520, window.innerWidth - 28);
    windowElement.style.left = Math.max(14, Math.round((window.innerWidth - width) / 2)) + "px";
    windowElement.style.top = Math.max(18, Math.round((window.innerHeight - Math.min(680, window.innerHeight - 108)) / 2) - 22) + "px";

    var header = document.createElement("header");
    var icon = document.createElement("img");
    icon.src = CHAT_ICON;
    icon.alt = "";
    var title = document.createElement("span");
    var titleStrong = document.createElement("b");
    var titleSmall = document.createElement("small");
    titleStrong.textContent = record.title;
    titleSmall.textContent = "A-AI embedded chat";
    title.append(titleStrong, titleSmall);
    var share = document.createElement("button");
    share.type = "button";
    share.className = "aos-ai-window-share";
    share.title = "Choose a file for A-AI";
    share.setAttribute("aria-label", "Share a file with A-AI");
    share.innerHTML = '<img src="./assets/icons/Files.png" alt="">';
    var close = document.createElement("button");
    close.type = "button";
    close.title = "Close";
    close.setAttribute("aria-label", "Close chat");
    close.innerHTML = '<img src="./assets/icons/Cross.png" alt="">';
    header.append(icon, title, share, close);

    var frame = document.createElement("iframe");
    frame.src = safeChatUrl(record.snapshot);
    frame.title = record.title;
    frame.setAttribute("sandbox", "allow-scripts allow-forms allow-same-origin allow-modals allow-downloads allow-popups");
    frame.setAttribute("allow", "clipboard-read; clipboard-write");
    windowElement.append(header, frame);
    desktop.appendChild(windowElement);
    document.querySelectorAll(".sparkle-embed").forEach(function (overlay) {
      var overlayClose = overlay.querySelector(':scope > button[aria-label="Close"]');
      if (overlayClose) overlayClose.click();
    });
    focusWindow(windowElement);
    makeWindowDraggable(windowElement, header);
    windowElement.addEventListener("pointerdown", function () { focusWindow(windowElement); });
    close.addEventListener("click", function () { windowElement.remove(); });
    share.addEventListener("click", function () { chooseFileForChat(frame); });
    frame.addEventListener("load", function () {
      postToFrame(frame, {type: "aai:restore-chat", chat: record.snapshot, chatId: record.snapshot.remoteId || record.id});
    });
    return windowElement;
  }

  function dialogShell(title, subtitle) {
    var layer = document.createElement("div");
    layer.className = "aos-ai-file-dialog";
    var section = document.createElement("section");
    section.setAttribute("role", "dialog");
    section.setAttribute("aria-modal", "true");
    var header = document.createElement("header");
    var image = document.createElement("img");
    image.src = CHAT_ICON;
    image.alt = "";
    var heading = document.createElement("span");
    var strong = document.createElement("b");
    var small = document.createElement("small");
    strong.textContent = title;
    small.textContent = subtitle || "A-AI file access";
    heading.append(strong, small);
    header.append(image, heading);
    var body = document.createElement("div");
    body.className = "aos-ai-file-dialog-body";
    var footer = document.createElement("footer");
    section.append(header, body, footer);
    layer.appendChild(section);
    document.body.appendChild(layer);
    return {layer: layer, section: section, body: body, footer: footer};
  }

  function actionButton(label, primary) {
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    if (primary) button.dataset.primary = "true";
    return button;
  }

  function confirmRead(file) {
    return new Promise(function (resolve) {
      var dialog = dialogShell("Share file with A-AI?", "Read permission");
      var text = document.createElement("p");
      text.textContent = "A-AI is asking to read " + file.name + ". Its text will be sent to the embedded chat only if you allow it.";
      dialog.body.appendChild(text);
      var cancel = actionButton("Cancel", false);
      var allow = actionButton("Allow once", true);
      dialog.footer.append(cancel, allow);
      function finish(value) { dialog.layer.remove(); resolve(value); }
      cancel.addEventListener("click", function () { finish(false); });
      allow.addEventListener("click", function () { finish(true); });
      dialog.layer.addEventListener("click", function (event) { if (event.target === dialog.layer) finish(false); });
      allow.focus();
    });
  }

  function confirmEdit(file, proposedContent, summary) {
    return new Promise(function (resolve) {
      var dialog = dialogShell("Review changes to " + file.name, "A-AI proposed file edit");
      if (summary) {
        var description = document.createElement("p");
        description.textContent = String(summary).slice(0, 500);
        dialog.body.appendChild(description);
      }
      var preview = document.createElement("div");
      preview.className = "aos-ai-edit-preview";
      var oldLabel = document.createElement("label");
      oldLabel.textContent = "Current file";
      var oldText = document.createElement("textarea");
      oldText.readOnly = true;
      oldText.value = String(file.content == null ? "" : file.content);
      oldLabel.appendChild(oldText);
      var newLabel = document.createElement("label");
      newLabel.textContent = "A-AI version";
      var newText = document.createElement("textarea");
      newText.readOnly = true;
      newText.value = proposedContent;
      newLabel.appendChild(newText);
      preview.append(oldLabel, newLabel);
      dialog.body.appendChild(preview);
      var cancel = actionButton("Cancel", false);
      var apply = actionButton("Apply edit", true);
      dialog.footer.append(cancel, apply);
      function finish(value) { dialog.layer.remove(); resolve(value); }
      cancel.addEventListener("click", function () { finish(false); });
      apply.addEventListener("click", function () { finish(true); });
      dialog.layer.addEventListener("click", function (event) { if (event.target === dialog.layer) finish(false); });
      apply.focus();
    });
  }

  async function requestFileEdit(request) {
    request = request && typeof request === "object" ? request : {};
    var files = readFiles();
    var file = files.find(function (item) {
      return item && !item.__deletedAt && (String(item.id) === String(request.fileId || "") || (!request.fileId && String(item.name) === String(request.name || "")));
    });
    if (!file) return {ok: false, error: "File not found"};
    if (!textFile(file)) return {ok: false, error: "Only text files can be edited by A-AI"};
    var proposed = String(request.content == null ? request.newContent == null ? "" : request.newContent : request.content);
    if (new Blob([proposed]).size > MAX_TEXT_SIZE) return {ok: false, error: "The proposed file is larger than 1 MB"};
    var allowed = await confirmEdit(file, proposed, request.summary);
    if (!allowed) return {ok: false, cancelled: true};
    file.content = proposed;
    file.mime = file.mime || "text/plain";
    file.modifiedAt = Date.now();
    if (!saveFiles(files)) return {ok: false, error: "A-OS could not save the file"};
    notify(file.name + " was updated by A-AI after your approval");
    return {ok: true, file: fileMetadata(file)};
  }

  function chooseFileForChat(frame) {
    var files = textFiles();
    var dialog = dialogShell("Choose a file for A-AI", "Only the file you choose will be shared");
    var intro = document.createElement("p");
    intro.textContent = files.length ? "Select a text file. A-AI can read it now and must ask again before applying any changes." : "There are no editable text files in A-OS Files yet.";
    dialog.body.appendChild(intro);
    var list = document.createElement("div");
    list.className = "aos-ai-file-list";
    files.forEach(function (file) {
      var button = document.createElement("button");
      button.type = "button";
      var image = document.createElement("img");
      image.src = FILE_ICON;
      image.alt = "";
      var label = document.createElement("span");
      var name = document.createElement("b");
      var details = document.createElement("small");
      name.textContent = file.name;
      details.textContent = (file.mime || "text/plain") + " - " + fileSize(file) + " bytes";
      label.append(name, details);
      button.append(image, label);
      button.addEventListener("click", function () {
        openFileWorkspace(file, frame);
        dialog.layer.remove();
      });
      list.appendChild(button);
    });
    dialog.body.appendChild(list);
    var cancel = actionButton("Cancel", false);
    dialog.footer.appendChild(cancel);
    cancel.addEventListener("click", function () { dialog.layer.remove(); });
    dialog.layer.addEventListener("click", function (event) { if (event.target === dialog.layer) dialog.layer.remove(); });
    cancel.focus();
  }

  async function handleAaiMessage(event) {
    if (!isTrustedAaiEvent(event)) return;
    var data = event.data && typeof event.data === "object" ? event.data : {};
    var type = String(data.type || "");
    if (["aai:chat-export", "aai:chat-export-result", "aai:export-chat-result"].indexOf(type) !== -1) {
      var resolver = exportRequests.get(data.requestId);
      if (resolver) resolver(data.chat || data.snapshot || data);
      return;
    }
    if (type === "aai:list-files") {
      reply(event.source, "aai:list-files-result", data.requestId, {files: textFiles().map(fileMetadata)});
      return;
    }
    if (type === "aai:read-file") {
      var readable = textFiles().find(function (file) { return String(file.id) === String(data.fileId || ""); });
      if (!readable) {
        reply(event.source, "aai:file-read-result", data.requestId, {ok: false, error: "File not found or not editable"});
        return;
      }
      var allowed = await confirmRead(readable);
      reply(event.source, "aai:file-read-result", data.requestId, allowed ? {ok: true, file: fileMetadata(readable), content: String(readable.content == null ? "" : readable.content)} : {ok: false, cancelled: true});
      return;
    }
    if (type === "aai:edit-file") {
      var result = await requestFileEdit(data);
      reply(event.source, "aai:file-edit-result", data.requestId, result);
    }
  }

  function enhanceEmbed(overlay) {
    if (!overlay || overlay.dataset.aosAiChatBridge === "true") return;
    var frame = overlay.querySelector("iframe");
    if (!frame) return;
    overlay.dataset.aosAiChatBridge = "true";
    var tools = document.createElement("div");
    tools.className = "aos-ai-chat-tools";
    var save = document.createElement("button");
    save.type = "button";
    save.draggable = true;
    save.title = "Add this chat to home, or drag it to the desktop";
    save.setAttribute("aria-label", "Add chat to home");
    save.innerHTML = '<img src="' + CHAT_ICON + '" alt=""><span>Add to home</span>';
    var embed = document.createElement("button");
    embed.type = "button";
    embed.title = "Open this chat in a movable A-OS window";
    embed.setAttribute("aria-label", "Open embedded chat window");
    embed.innerHTML = '<img src="./assets/icons/OS Logo.png" alt=""><span>Window</span>';
    tools.append(save, embed);
    overlay.appendChild(tools);
    var dragged = false;
    save.addEventListener("dragstart", function (event) {
      dragged = true;
      var state = {kind: "new", snapshot: fallbackSnapshot()};
      activeDrag = state;
      save.classList.add("aos-ai-chat-dragging");
      state.exportPromise = requestExport(frame).then(function (snapshot) { state.snapshot = snapshot; return snapshot; });
      event.dataTransfer.effectAllowed = "copy";
      event.dataTransfer.setData("text/x-aos-ai-chat", "new");
      event.dataTransfer.setData("text/plain", "A-AI Chat");
    });
    save.addEventListener("dragend", function () {
      save.classList.remove("aos-ai-chat-dragging");
      window.setTimeout(function () { activeDrag = null; dragged = false; }, 0);
    });
    save.addEventListener("click", function () {
      if (dragged) return;
      requestExport(frame).then(function (snapshot) { saveChat(snapshot); });
    });
    embed.addEventListener("click", function () {
      requestExport(frame).then(function (snapshot) {
        openChat({id: uid("aai-live-"), title: snapshot.title, snapshot: snapshot});
      });
    });
  }

  function handleDesktopDragOver(event) {
    if (!activeDrag) return;
    var desktop = event.target.closest && event.target.closest(".desktop");
    if (!desktop) return;
    if (event.target.closest(".shelf, .system-window, .aos-ai-chat-window, .aos-ai-file-workspace, .aos-sys-search, .quick, .sparkle-embed, #aos-desktop-widgets-layer")) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = activeDrag.kind === "existing" ? "move" : "copy";
  }

  function handleDesktopDrop(event) {
    if (!activeDrag) return;
    var desktop = event.target.closest && event.target.closest(".desktop");
    if (!desktop) return;
    if (event.target.closest(".shelf, .system-window, .aos-ai-chat-window, .aos-ai-file-workspace, .aos-sys-search, .quick, .sparkle-embed, #aos-desktop-widgets-layer")) return;
    event.preventDefault();
    event.stopPropagation();
    if (activeDrag.kind === "existing") moveChat(activeDrag.id, event.clientX, event.clientY);
    else {
      var pending = activeDrag;
      var dropX = event.clientX;
      var dropY = event.clientY;
      (pending.exportPromise || Promise.resolve(pending.snapshot || fallbackSnapshot())).then(function (snapshot) {
        saveChat(snapshot, dropX, dropY);
      });
    }
    activeDrag = null;
  }

  function openChatFile(event) {
    var button = event.target.closest && event.target.closest("button");
    if (!button || !/\.aichat$/i.test(button.textContent.trim())) return;
    var filesWindow = button.closest(".system-window");
    var heading = filesWindow && filesWindow.querySelector(":scope > header b, :scope > header strong");
    if (!heading || heading.textContent.trim() !== "Files") return;
    var visibleName = button.textContent.trim().split("\n")[0].trim();
    var file = readFiles().find(function (item) { return item && !item.__deletedAt && item.name === visibleName; });
    var record = recordFromChatFile(file);
    if (!record) return;
    event.preventDefault();
    event.stopPropagation();
    openChat(record);
  }

  function enhance() {
    organiseChatFiles();
    renderShortcuts();
    document.querySelectorAll(".sparkle-embed").forEach(enhanceEmbed);
  }

  function scheduleEnhance() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(function () {
      scheduled = false;
      enhance();
    });
  }

  document.addEventListener("dragover", handleDesktopDragOver, true);
  document.addEventListener("drop", handleDesktopDrop, true);
  document.addEventListener("dblclick", openChatFile, true);
  window.addEventListener("message", handleAaiMessage);
  window.addEventListener("aos-files-change", scheduleEnhance);
  window.addEventListener("storage", function (event) {
    if (!event.key || event.key === CHATS_KEY || event.key === FILES_KEY) scheduleEnhance();
  });
  new MutationObserver(scheduleEnhance).observe(document.documentElement, {childList: true, subtree: true});

  window.AOS_AI_CHAT_BRIDGE = {
    saveChat: saveChat,
    openChat: openChat,
    requestFileEdit: requestFileEdit,
    chooseFile: chooseFileForChat,
    shareFile: openFileWorkspace,
    listChats: readChats,
    refresh: enhance
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enhance, {once: true});
  else enhance();
})();
