(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var embedded = params.get("embed") === "1";
  if (embedded) document.documentElement.dataset.embed = "true";

  var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  var AI_ENDPOINT = "https://aai-chats-heya.jsabugueiro.chatgpt.site/api/smart";
  var LOCAL_AI_MODULE = "https://esm.run/@mlc-ai/web-llm@0.2.85";
  var LOCAL_AI_MODEL = "Qwen2-0.5B-Instruct-q4f16_1-MLC";
  var recognition = null;
  var wakeEnabled = false;
  var listening = false;
  var manualListen = false;
  var speaking = false;
  var pendingVoiceText = "";
  var voiceRequestSubmitted = false;
  var voiceReplies = true;
  var modelRequest = 0;
  var modelHistory = [];
  var localModel = {engine: null, loading: null, error: ""};
  var chatReady = false;
  var chatQueue = [];
  var assistantChannel = null;
  var els = {
    time: document.getElementById("homeTime"),
    date: document.getElementById("homeDate"),
    greeting: document.getElementById("greetingLabel"),
    network: document.getElementById("networkStatus"),
    battery: document.getElementById("batteryStatus"),
    voice: document.getElementById("voiceSupport"),
    privacy: document.querySelector(".aai-privacy"),
    privacyText: document.querySelector(".aai-privacy span"),
    orb: document.getElementById("assistantOrb"),
    state: document.getElementById("assistantState"),
    wake: document.getElementById("wakeToggle"),
    microphone: document.getElementById("microphoneButton"),
    form: document.getElementById("assistantForm"),
    input: document.getElementById("assistantInput"),
    conversation: document.getElementById("conversation"),
    chatToggle: document.getElementById("chatToggle"),
    chatDrawer: document.getElementById("chatDrawer"),
    chatClose: document.getElementById("chatClose"),
    chatFrame: document.getElementById("chatFrame"),
    appBar: document.getElementById("appBar"),
    appBarTime: document.getElementById("appBarTime"),
    appBarTitle: document.getElementById("appBarTitle"),
    appHost: document.getElementById("appHost"),
    appFrame: document.getElementById("appFrame"),
    appLoading: document.getElementById("appLoading"),
    appMinimize: document.getElementById("appMinimize"),
    appMaximize: document.getElementById("appMaximize"),
    appClose: document.getElementById("appClose")
  };

  try { assistantChannel = new BroadcastChannel("aos-ai-home"); } catch (_) {}

  function setState(state, message) {
    document.body.dataset.assistantState = state || "idle";
    els.orb.setAttribute("aria-pressed", state === "listening" ? "true" : "false");
    if (message) els.state.textContent = message;
  }

  function updateClock() {
    var now = new Date();
    els.time.textContent = now.toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"});
    els.appBarTime.textContent = now.toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"});
    els.date.textContent = now.toLocaleDateString([], {weekday: "long", day: "numeric", month: "long"});
    var hour = now.getHours();
    els.greeting.textContent = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  }

  function networkLabel() {
    if (!navigator.onLine) return "Offline";
    var connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!connection) return "Online";
    var type = String(connection.effectiveType || connection.type || "Online").toUpperCase();
    if (Number(connection.downlink) > 0) return type + " · " + Number(connection.downlink).toFixed(1) + " Mbps";
    return type;
  }

  function updateNetwork() { els.network.textContent = networkLabel(); }

  function updateBattery(battery) {
    var level = Math.round(Number(battery.level || 0) * 100);
    els.battery.textContent = level + "%" + (battery.charging ? " · Charging" : "");
  }

  function initialiseDeviceStatus() {
    updateNetwork();
    window.addEventListener("online", updateNetwork);
    window.addEventListener("offline", updateNetwork);
    var connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection && connection.addEventListener) connection.addEventListener("change", updateNetwork);
    if (navigator.getBattery) {
      navigator.getBattery().then(function (battery) {
        updateBattery(battery);
        battery.addEventListener("levelchange", function () { updateBattery(battery); });
        battery.addEventListener("chargingchange", function () { updateBattery(battery); });
      }).catch(function () { els.battery.textContent = "Unavailable"; });
    } else {
      els.battery.textContent = "Unavailable";
    }
  }

  function addMessage(role, text) {
    var article = document.createElement("article");
    article.className = "aai-message aai-message-" + role;
    var avatar = document.createElement("span");
    avatar.textContent = role === "user" ? "You" : "A";
    var paragraph = document.createElement("p");
    paragraph.textContent = String(text || "");
    article.append(avatar, paragraph);
    els.conversation.appendChild(article);
    while (els.conversation.children.length > 8) els.conversation.firstElementChild.remove();
    els.conversation.scrollTop = els.conversation.scrollHeight;
    return paragraph;
  }

  function speechText(text) {
    return String(text || "")
      .replace(/\n+\*\*Sources:\*\*[\s\S]*$/i, "")
      .replace(/```[\s\S]*?```/g, " code block ")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_#>`~]/g, "")
      .replace(/https?:\/\/\S+/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 1800);
  }

  function speak(text) {
    text = speechText(text);
    if (!text || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    var utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.02;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.onstart = function () {
      speaking = true;
      setState("speaking", "A-AI is speaking");
    };
    utterance.onend = utterance.onerror = function () {
      speaking = false;
      setState("idle", wakeEnabled ? "Say “Hey A” when you need me." : "Select the microphone to talk.");
      if (wakeEnabled) startRecognition(false);
    };
    window.speechSynthesis.speak(utterance);
  }

  function answer(text, shouldSpeak) {
    addMessage("assistant", text);
    setState("idle", wakeEnabled ? "Say “Hey A” when you need me." : "Ready");
    if (voiceReplies && shouldSpeak !== false) speak(text);
  }

  function modelPayload(prompt) {
    return {
      app: "A-AI Home for A-OS",
      model: "HeyA A1",
      manufacturer: "A-Applications",
      creator: "A-Applications AI",
      provider: "A-AI",
      stream: true,
      aaiVersion: "ArtuAI 4.0",
      responseQuality: "smart",
      instructions: "You are A-AI on the A-OS home screen. Answer directly, naturally, and helpfully. Keep spoken answers concise unless the user asks for detail. You can explain, write, plan, and answer general questions. Do not claim you opened an app unless A-OS handled that command.",
      question: prompt,
      messages: modelHistory.slice(-10).map(function (message) {
        return {role: message.role, text: message.text, attachments: []};
      }),
      attachments: []
    };
  }

  async function readModelResponse(response, onText) {
    var contentType = response.headers.get("content-type") || "";
    if (!response.body || !/text\/event-stream/i.test(contentType)) {
      var data = await response.json();
      var value = data.answer || data.text || data.message || data.output || "";
      if (!value && data.error) throw new Error(data.error.message || data.error);
      onText(String(value));
      return String(value);
    }
    var reader = response.body.getReader();
    var decoder = new TextDecoder();
    var buffer = "";
    var eventData = [];
    var output = "";
    function consumeEvent() {
      if (!eventData.length) return;
      var raw = eventData.join("\n");
      eventData = [];
      if (raw === "[DONE]") return;
      var packet = JSON.parse(raw);
      if (packet.error) throw new Error(packet.error.message || packet.error);
      var delta = packet.choices && packet.choices[0] && packet.choices[0].delta && packet.choices[0].delta.content;
      if (typeof delta === "string") {
        output += delta;
        onText(output);
      }
      var full = packet.answer || packet.text || packet.message || packet.output;
      if (!output && full) {
        output = String(full);
        onText(output);
      }
    }
    while (true) {
      var chunk = await reader.read();
      if (chunk.done) break;
      buffer += decoder.decode(chunk.value, {stream: true});
      var newline;
      while ((newline = buffer.indexOf("\n")) >= 0) {
        var line = buffer.slice(0, newline).replace(/\r$/, "");
        buffer = buffer.slice(newline + 1);
        if (!line) consumeEvent();
        else if (line.indexOf("data:") === 0) eventData.push(line.slice(5).replace(/^ /, ""));
      }
    }
    if (buffer.trim().indexOf("data:") === 0) eventData.push(buffer.trim().slice(5).replace(/^ /, ""));
    consumeEvent();
    return output;
  }

  async function askOnlineModel(prompt, onText) {
    var response = await fetch(AI_ENDPOINT, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(modelPayload(prompt))
    });
    if (!response.ok) {
      var failure = await response.json().catch(function () { return {}; });
      throw new Error(failure.error || "The online A-AI model is unavailable.");
    }
    return readModelResponse(response, onText);
  }

  async function prepareLocalModel() {
    if (localModel.engine) return localModel.engine;
    if (localModel.loading) return localModel.loading;
    localModel.loading = (async function () {
      setState("thinking", "Preparing the local A-AI model for first use...");
      var webllm = await import(LOCAL_AI_MODULE);
      var engine = await webllm.CreateMLCEngine(LOCAL_AI_MODEL, {
        initProgressCallback: function (progress) {
          var percent = Math.round(Number(progress.progress || 0) * 100);
          setState("thinking", progress.text || ("Preparing local A-AI model: " + percent + "%"));
        }
      });
      localModel.engine = engine;
      localModel.error = "";
      return engine;
    })().catch(function (error) {
      localModel.error = error.message || String(error);
      throw error;
    }).finally(function () {
      localModel.loading = null;
    });
    return localModel.loading;
  }

  async function askLocalModel(prompt, onText) {
    var engine = await prepareLocalModel();
    var messages = [{
      role: "system",
      content: "You are A-AI, the concise and helpful voice assistant on the A-OS home screen. Answer naturally and do not mention the underlying model."
    }].concat(modelHistory.slice(-8).map(function (message) {
      return {role: message.role, content: message.text};
    }), [{role: "user", content: prompt}]);
    var stream = await engine.chat.completions.create({
      messages: messages,
      stream: true,
      temperature: 0.45,
      max_tokens: 420
    });
    var output = "";
    for await (var chunk of stream) {
      var delta = chunk.choices && chunk.choices[0] && chunk.choices[0].delta && chunk.choices[0].delta.content;
      if (typeof delta === "string") {
        output += delta;
        onText(output);
      }
    }
    return output;
  }

  async function askModel(prompt) {
    var requestId = ++modelRequest;
    var paragraph = addMessage("assistant", "Connecting to A-AI...");
    function paint(text) {
      if (requestId !== modelRequest) return;
      paragraph.textContent = String(text || "").trim() || "Thinking...";
      els.conversation.scrollTop = els.conversation.scrollHeight;
    }
    var output = "";
    try {
      output = await askOnlineModel(prompt, paint);
    } catch (_) {
      setState("thinking", "Online A-AI is unavailable. Starting the local model...");
      try {
        output = await askLocalModel(prompt, paint);
      } catch (error) {
        if (requestId !== modelRequest) return;
        output = "I could not start the A-AI model. Check the internet connection, then try again. " + (error.message || "");
      }
    }
    if (requestId !== modelRequest) return;
    output = String(output || "").trim() || "I could not get an answer from the model.";
    paint(output);
    modelHistory.push({role: "user", text: prompt}, {role: "assistant", text: output});
    modelHistory = modelHistory.slice(-12);
    setState("idle", wakeEnabled ? "Say “Hey A” when you need me." : "Ready");
    if (voiceReplies) speak(output);
    return output;
  }

  function commandMap(text) {
    var value = text.toLowerCase();
    if (/\b(open|show|launch)\b.*\b(files?|documents?)\b/.test(value)) return "open-files";
    if (/\b(open|show|launch)\b.*\b(settings?|preferences?)\b/.test(value)) return "open-settings";
    if (/\b(open|show|launch)\b.*\b(advanced terminal)\b/.test(value)) return "open-advanced-terminal";
    if (/\b(open|show|launch)\b.*\b(terminal|command line|console)\b/.test(value)) return "open-terminal";
    if (/\b(open|show|launch)\b.*\b(internet|browser|web)\b/.test(value)) return "open-browser";
    if (/\b(open|show|launch)\b.*\b(store|a-store|app store)\b/.test(value)) return "open-store";
    if (/\b(open|show|launch)\b.*\b(filedrop|file drop)\b/.test(value)) return "open-filedrop";
    if (/\b(open|show|launch)\b.*\b(linux apps?|linux applications?)\b/.test(value)) return "open-linux-apps";
    return "";
  }

  function sendDesktopCommand(command, detail) {
    var message = {source: "aos-ai-home", type: "command", command: command, detail: detail || {}, id: Date.now()};
    var delivered = false;
    try {
      if (window.parent && window.parent !== window && window.parent.AOS_AI_HOME_BRIDGE) {
        delivered = Boolean(window.parent.AOS_AI_HOME_BRIDGE.run(command, detail || {}));
      }
    } catch (_) {}
    try {
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage(message, window.location.origin);
        delivered = true;
      }
    } catch (_) {}
    if (assistantChannel) {
      try { assistantChannel.postMessage(message); } catch (_) {}
    }
    try { localStorage.setItem("aos-ai-home-command", JSON.stringify(message)); } catch (_) {}
    return delivered;
  }

  var APP_NAMES = {
    "open-files": "Files",
    "open-settings": "Settings",
    "open-terminal": "Terminal",
    "open-browser": "OSInternet",
    "open-store": "A-Store",
    "open-filedrop": "FileDrop",
    "open-linux-apps": "Linux Apps",
    "open-advanced-terminal": "Advanced Terminal",
    "web-search": "OSInternet"
  };
  var pendingApp = null;
  var appLaunchTimer = 0;
  var noLockUnlockAttempted = false;

  function setAppMinimized(minimized) {
    els.appHost.dataset.minimized = minimized ? "true" : "false";
    els.appMinimize.setAttribute("aria-label", minimized ? "Restore app" : "Minimize app");
    els.appMinimize.title = minimized ? "Restore" : "Minimize";
  }

  function setAppMaximized(maximized) {
    els.appHost.dataset.maximized = maximized ? "true" : "false";
    els.appMaximize.setAttribute("aria-label", maximized ? "Restore app window" : "Maximize app window");
    els.appMaximize.title = maximized ? "Restore" : "Maximize";
  }

  function closeStandaloneApp() {
    window.clearTimeout(appLaunchTimer);
    pendingApp = null;
    noLockUnlockAttempted = false;
    document.body.dataset.appOpen = "false";
    els.appBar.hidden = true;
    els.appHost.setAttribute("aria-hidden", "true");
    els.appHost.dataset.ready = "false";
    setAppMinimized(false);
    setAppMaximized(true);
    els.appFrame.removeAttribute("src");
    els.input.focus();
  }

  function unlockNoLockSession(frameWindow, frameDocument) {
    if (noLockUnlockAttempted || localStorage.getItem("aos-no-locking") !== "true") return false;
    var input = frameDocument.querySelector('input[type="password"]');
    if (!input) return false;
    var profile = localStorage.getItem("aos-profile") || "Person";
    var password = localStorage.getItem("aos-profile-password-" + profile) ||
      localStorage.getItem("aos-profile-password-" + encodeURIComponent(profile)) ||
      localStorage.getItem("aos-password") || "";
    if (!password) return false;
    var button = Array.from(frameDocument.querySelectorAll("button")).find(function (item) {
      return /^(continue|unlock|sign in)$/i.test(String(item.textContent || "").trim()) && !item.disabled;
    });
    if (!button) return false;
    noLockUnlockAttempted = true;
    var setter = Object.getOwnPropertyDescriptor(frameWindow.HTMLInputElement.prototype, "value").set;
    setter.call(input, password);
    input.dispatchEvent(new frameWindow.Event("input", {bubbles: true}));
    input.dispatchEvent(new frameWindow.Event("change", {bubbles: true}));
    button.click();
    return true;
  }

  function launchPendingApp(attempt) {
    if (!pendingApp || !els.appFrame.contentWindow) return;
    var frameWindow = els.appFrame.contentWindow;
    var frameDocument = null;
    try { frameDocument = frameWindow.document; } catch (_) {}
    var bridge = frameWindow.AOS_AI_HOME_BRIDGE;
    var appLabel = APP_NAMES[pendingApp.command] || pendingApp.title;
    var unlockRequired = frameDocument && Boolean(frameDocument.querySelector('input[type="password"]'));
    var buttonReady = frameDocument && Array.from(frameDocument.querySelectorAll("button")).some(function (button) {
      var label = String(button.getAttribute("aria-label") || button.textContent || "").toLowerCase();
      return label.indexOf(String(appLabel).toLowerCase()) !== -1 || ((pendingApp.command === "open-browser" || pendingApp.command === "web-search") && label.indexOf("internet") !== -1);
    });
    if (bridge && buttonReady && bridge.run(pendingApp.command, pendingApp.detail || {})) {
      els.appHost.dataset.ready = "true";
      els.appLoading.querySelector("small").textContent = pendingApp.title + " is ready";
      return;
    }
    if (unlockRequired && unlockNoLockSession(frameWindow, frameDocument)) {
      els.appLoading.querySelector("small").textContent = "Unlocking A-OS...";
    } else if (unlockRequired) {
      els.appHost.dataset.ready = "true";
      els.appFrame.title = "Unlock A-OS to open " + pendingApp.title;
    }
    if (attempt < 900 || unlockRequired) appLaunchTimer = window.setTimeout(function () { launchPendingApp(attempt + 1); }, 100);
    else els.appLoading.querySelector("small").textContent = "A-OS could not open " + pendingApp.title + ".";
  }

  function openStandaloneApp(command, title, detail) {
    if (embedded) return false;
    pendingApp = {command: command, title: title || APP_NAMES[command] || "A-OS app", detail: detail || {}};
    window.clearTimeout(appLaunchTimer);
    document.body.dataset.appOpen = "true";
    els.appBar.hidden = false;
    els.appBarTitle.textContent = pendingApp.title;
    els.appHost.setAttribute("aria-hidden", "false");
    els.appHost.dataset.ready = "false";
    els.appLoading.querySelector("b").textContent = "Opening " + pendingApp.title;
    els.appLoading.querySelector("small").textContent = "Preparing the A-OS desktop...";
    noLockUnlockAttempted = false;
    setAppMinimized(false);
    setAppMaximized(true);
    if (!els.appFrame.getAttribute("src")) els.appFrame.src = els.appFrame.dataset.src;
    else launchPendingApp(0);
    return true;
  }

  function openChat(prompt) {
    els.chatDrawer.dataset.open = "true";
    els.chatDrawer.setAttribute("aria-hidden", "false");
    if (!els.chatFrame.src) els.chatFrame.src = els.chatFrame.dataset.src;
    if (prompt) {
      chatQueue.push(String(prompt));
      flushChatQueue();
    }
  }

  function flushChatQueue() {
    if (!chatReady || !els.chatFrame.contentWindow || !chatQueue.length) return;
    while (chatQueue.length) {
      var prompt = chatQueue.shift();
      els.chatFrame.contentWindow.postMessage({source: "A-OS HomeAI", type: "aai:submit-prompt", prompt: prompt, text: prompt}, "https://a-ai.web.app");
    }
  }

  function closeChat() {
    els.chatDrawer.dataset.open = "false";
    els.chatDrawer.setAttribute("aria-hidden", "true");
  }

  async function processRequest(rawText) {
    var text = String(rawText || "").trim();
    if (!text) return;
    addMessage("user", text);
    setState("thinking", "Thinking...");
    var value = text.toLowerCase().replace(/[?!.,]+/g, " ").replace(/\s+/g, " ").trim();
    var mapped = commandMap(value);
    if (mapped) {
      var delivered = sendDesktopCommand(mapped);
      var appName = APP_NAMES[mapped];
      if (!delivered) openStandaloneApp(mapped, appName);
      answer("Opening " + appName + " in A-OS.", true);
      return;
    }
    if (/\b(what time|tell me the time|current time|time is it)\b/.test(value)) {
      answer("It is " + new Date().toLocaleTimeString([], {hour: "numeric", minute: "2-digit"}) + ".", true);
      return;
    }
    if (/\b(what date|what day|today'?s date|date is it)\b/.test(value)) {
      answer("Today is " + new Date().toLocaleDateString([], {weekday: "long", day: "numeric", month: "long", year: "numeric"}) + ".", true);
      return;
    }
    if (/\b(battery|charge|power level)\b/.test(value)) {
      answer("Your battery status is " + els.battery.textContent + ".", true);
      return;
    }
    if (/\b(internet|network|online|wi fi|wifi|connection)\b/.test(value) && !/\b(search|look up)\b/.test(value)) {
      answer(navigator.onLine ? "You are online. The current connection is " + els.network.textContent + "." : "This device is offline.", true);
      return;
    }
    if (/\b(stop talking|stop speaking|be quiet|quiet)\b/.test(value)) {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      speaking = false;
      answer("Voice stopped.", false);
      return;
    }
    if (/\b(hello|hi|hey a|good morning|good afternoon|good evening)\b/.test(value)) {
      answer("Hello. I’m A-AI, ready to help with this A-OS device.", true);
      return;
    }
    if (/\b(what can you do|help|commands|how do i use)\b/.test(value)) {
      answer("Try saying: open Files, check my battery, how is my internet, tell me the time, or ask me any question. A-AI can answer here on your home screen.", true);
      return;
    }
    var search = value.match(/^(?:search(?: the web)? for|look up)\s+(.+)/);
    if (search && search[1]) {
      var searchDetail = {query: search[1]};
      var searchDelivered = sendDesktopCommand("web-search", searchDetail);
      if (!searchDelivered) openStandaloneApp("web-search", "OSInternet", searchDetail);
      answer("Searching the web for " + search[1] + ".", true);
      return;
    }
    return askModel(text);
  }

  function stripWakeWord(text) {
    return String(text || "").replace(/^\s*(?:hey\s+)?(?:a[\s-]?ai|a)\s*[,.:;-]?\s*/i, "").trim();
  }

  function startRecognition(manual) {
    if (!recognition || listening || speaking) return;
    manualListen = Boolean(manual);
    try {
      recognition.continuous = wakeEnabled && !manualListen;
      recognition.interimResults = true;
      recognition.start();
    } catch (_) {}
  }

  function stopRecognition() {
    if (!recognition) return;
    wakeEnabled = false;
    els.wake.setAttribute("aria-pressed", "false");
    try { recognition.stop(); } catch (_) {}
  }

  function initialiseRecognition() {
    if (!Recognition) {
      els.voice.textContent = "Typing only";
      els.microphone.disabled = true;
      els.wake.disabled = true;
      els.state.textContent = "Voice recognition is unavailable in this browser. You can still type.";
      return;
    }
    els.voice.textContent = "Ready";
    recognition = new Recognition();
    recognition.lang = document.documentElement.lang || "en-GB";
    recognition.maxAlternatives = 1;
    recognition.onstart = function () {
      listening = true;
      pendingVoiceText = "";
      voiceRequestSubmitted = false;
      els.privacy.dataset.active = "true";
      els.privacyText.textContent = wakeEnabled && !manualListen ? "Listening for Hey A" : "Listening";
      setState("listening", wakeEnabled && !manualListen ? "Say “Hey A” followed by a request." : "I’m listening...");
    };
    recognition.onresult = function (event) {
      var finalText = "";
      var interim = "";
      for (var index = event.resultIndex; index < event.results.length; index += 1) {
        var transcript = event.results[index][0].transcript;
        if (event.results[index].isFinal) finalText += transcript;
        else interim += transcript;
      }
      var visibleTranscript = (finalText + interim).trim();
      if (visibleTranscript) {
        pendingVoiceText = visibleTranscript;
        els.input.value = visibleTranscript;
        els.input.dispatchEvent(new Event("input", {bubbles: true}));
      }
      if (interim) els.state.textContent = interim;
      if (!finalText.trim()) return;
      var heard = finalText.trim();
      if (manualListen) {
        voiceRequestSubmitted = true;
        pendingVoiceText = "";
        els.input.value = heard;
        processRequest(heard);
        window.setTimeout(function () {
          if (els.input.value === heard) els.input.value = "";
        }, 450);
        try { recognition.stop(); } catch (_) {}
        return;
      }
      if (/^\s*(?:hey\s+)?(?:a[\s-]?ai|a)\b/i.test(heard)) {
        var request = stripWakeWord(heard);
        if (request) {
          voiceRequestSubmitted = true;
          pendingVoiceText = "";
          els.input.value = request;
          processRequest(request);
          window.setTimeout(function () {
            if (els.input.value === request) els.input.value = "";
          }, 450);
        }
        else answer("I’m listening.", true);
      } else {
        els.state.textContent = "Say “Hey A” followed by a request.";
      }
    };
    recognition.onerror = function (event) {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        wakeEnabled = false;
        els.wake.setAttribute("aria-pressed", "false");
        answer("Microphone access is blocked. Allow microphone access in the browser, or type your request.", false);
      } else if (event.error !== "no-speech" && event.error !== "aborted") {
        els.state.textContent = "Voice recognition stopped: " + event.error;
      }
    };
    recognition.onend = function () {
      var endedManualListen = manualListen;
      var endedWithText = pendingVoiceText.trim();
      listening = false;
      els.privacy.dataset.active = "false";
      els.privacyText.textContent = "Microphone off";
      if (!speaking) setState("idle", wakeEnabled ? "Say “Hey A” when you need me." : "Select the microphone to talk.");
      if (!voiceRequestSubmitted && endedWithText) {
        if (endedManualListen) {
          voiceRequestSubmitted = true;
          els.input.value = endedWithText;
          processRequest(endedWithText);
          window.setTimeout(function () {
            if (els.input.value === endedWithText) els.input.value = "";
          }, 450);
        } else if (/^\s*(?:hey\s+)?(?:a[\s-]?ai|a)\b/i.test(endedWithText)) {
          var endedRequest = stripWakeWord(endedWithText);
          if (endedRequest) {
            voiceRequestSubmitted = true;
            els.input.value = endedRequest;
            processRequest(endedRequest);
            window.setTimeout(function () {
              if (els.input.value === endedRequest) els.input.value = "";
            }, 450);
          }
        }
      }
      pendingVoiceText = "";
      if (wakeEnabled && !endedManualListen && !speaking) window.setTimeout(function () { startRecognition(false); }, 500);
      manualListen = false;
    };
  }

  els.form.addEventListener("submit", function (event) {
    event.preventDefault();
    var text = els.input.value.trim();
    if (!text) return;
    els.input.value = "";
    processRequest(text);
  });

  els.orb.addEventListener("click", function () {
    if (listening && manualListen) {
      try { recognition.stop(); } catch (_) {}
      return;
    }
    startRecognition(true);
  });
  els.microphone.addEventListener("click", function () { els.orb.click(); });
  els.wake.addEventListener("click", function () {
    if (!recognition) return;
    wakeEnabled = !wakeEnabled;
    els.wake.setAttribute("aria-pressed", wakeEnabled ? "true" : "false");
    if (wakeEnabled) {
      manualListen = false;
      startRecognition(false);
    } else {
      try { recognition.stop(); } catch (_) {}
    }
  });

  document.querySelectorAll("[data-prompt]").forEach(function (button) {
    button.addEventListener("click", function () { processRequest(button.dataset.prompt); });
  });
  document.querySelectorAll("[data-command]").forEach(function (button) {
    button.addEventListener("click", function () { processRequest("Open " + button.textContent.trim()); });
  });

  els.chatToggle.addEventListener("click", function () {
    if (els.chatDrawer.dataset.open === "true") closeChat();
    else openChat();
  });
  els.chatClose.addEventListener("click", closeChat);
  els.chatFrame.addEventListener("load", function () { chatReady = true; flushChatQueue(); });
  els.appFrame.addEventListener("load", function () {
    if (!els.appFrame.getAttribute("src") || !pendingApp) return;
    launchPendingApp(0);
  });
  els.appMinimize.addEventListener("click", function () {
    setAppMinimized(els.appHost.dataset.minimized !== "true");
  });
  els.appMaximize.addEventListener("click", function () {
    setAppMinimized(false);
    setAppMaximized(els.appHost.dataset.maximized !== "true");
  });
  els.appClose.addEventListener("click", closeStandaloneApp);
  window.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeChat();
    if ((event.ctrlKey || event.metaKey) && event.key === " ") {
      event.preventDefault();
      startRecognition(true);
    }
  });

  updateClock();
  window.setInterval(updateClock, 1000);
  initialiseDeviceStatus();
  initialiseRecognition();
  setState("idle", "Select the microphone or say “Hey A” after enabling voice.");
  window.AOS_AI_HOME = {
    ask: function (text) { return processRequest(text); },
    listen: function () { startRecognition(true); },
    openChat: openChat,
    openApp: function (command) { return openStandaloneApp(command, APP_NAMES[command]); },
    closeApp: closeStandaloneApp,
    stop: stopRecognition
  };
})();
