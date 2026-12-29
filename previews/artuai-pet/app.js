"use strict";
function mountAOSPet(root, options = {}) {
  const $ = id => root.querySelector("#" + id);
  const surface = root.host ? root.querySelector(".pet-surface") : document.body;
  const {pets, icons, model, facts} = AOS_PET_DATA;
  const STORAGE = "aos-pet-v4";
  const DEFAULT_SIZE = 50;
  const POSITION = options.desktop ? "aos-pet-desktop-position" : "aos-pet-room-position";
  let active = !options.desktop;
  let visible = true;
  let frame = 0;
  let waveTimer;
  let lastFact = "";
  let utterance = null;
  const accents = [
    {name: "Ocean", color: "#2678b7", soft: "#e8f3fc"},
    {name: "Mint", color: "#25836a", soft: "#e9f6f0"},
    {name: "Rose", color: "#b84d70", soft: "#fcecf2"},
    {name: "Amber", color: "#9a6a1b", soft: "#fff4df"},
    {name: "Plum", color: "#805ba0", soft: "#f3edf9"}
  ];
  const jokes = [
    "Why did the penguin bring a suitcase? It was going on an ice trip!",
    "What do you call a penguin with good manners? An ice person.",
    "Why did the computer wear a scarf? It left its Windows open.",
    "I tried to catch some fog yesterday. I mist.",
    "Why did the bicycle fall over? It was two-tired.",
    "What do you call a bear with no teeth? A gummy bear.",
    "Why do bees have sticky hair? They use honeycombs.",
    "What do you call a sleeping dinosaur? A dino-snore.",
    "Why did the cookie visit the doctor? It felt crummy.",
    "What is a cat's favourite colour? Purr-ple.",
    "Why did the banana visit the doctor? It wasn't peeling well.",
    "What do you call an alligator in a vest? An investigator.",
    "What kind of music do balloons dislike? Pop.",
    "Why couldn't the pony sing? It was a little horse.",
    "What do you call cheese that isn't yours? Nacho cheese.",
    "Why did the tomato turn red? It saw the salad dressing.",
    "What did the ocean say to the beach? Nothing. It just waved.",
    "Why do ducks have feathers? To cover their butt-quacks.",
    "Why was the maths book sad? It had too many problems.",
    "What do you call a fish wearing a bow tie? Sofishticated.",
    "Why did the teddy bear skip dessert? It was already stuffed.",
    "What does a cloud wear under its raincoat? Thunderwear.",
    "How do you organise a space party? You planet.",
    "Why did the picture go to jail? It was framed.",
    "What is a penguin's favourite relative? Aunt Arctica.",
    "I told my pet a joke about a wall. It never got over it.",
    "What do you call a tiny mum? A minimum."
  ];
  let saved = null;
  let persistent = true;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE) || "null");
    if (!saved) {
      const previous = JSON.parse(localStorage.getItem("aos-pet-v3") || "null") || JSON.parse(localStorage.getItem("aos-pet-v2") || "null");
      const legacy = previous || JSON.parse(localStorage.getItem("artuai-pet-v1") || "null");
      if (legacy) saved = {...legacy, size: DEFAULT_SIZE};
    }
  }
  catch (_) { persistent = false; }
  const defaults = {name: "", pet: "penguin", petName: "Penguin", model: "3.0", size: DEFAULT_SIZE, speed: 3, accent: 0, motion: !matchMedia("(prefers-reduced-motion: reduce)").matches, voice: false, custom: ""};
  let prefs = {...defaults};
  if (saved && typeof saved.name === "string" && saved.name.trim()) {
    prefs = {...defaults, name: saved.name.slice(0, 40), pet: pets.some(pet => pet.id === saved.pet) ? saved.pet : defaults.pet,
      petName: typeof saved.petName === "string" ? saved.petName.slice(0, 32) : defaults.petName,
      model: saved.model === "1.0" ? "1.0" : "3.0", size: Math.max(3, Math.min(153.6, Number(saved.size) || DEFAULT_SIZE)),
      speed: Math.max(1, Math.min(5, Number(saved.speed) || 3)), accent: Number.isInteger(saved.accent) && accents[saved.accent] ? saved.accent : 0,
      motion: saved.motion !== false, voice: saved.voice === true, custom: typeof saved.custom === "string" && /^data:image\/(png|jpeg|webp|gif);base64,/.test(saved.custom) && saved.custom.length < 1500000 ? saved.custom : ""};
  }
  let ready = false;
  let chosen = prefs.pet;
  let follow = false;
  let asleep = false;
  let dancing = false;
  let drag = null;
  let longPress;
  let bubbleTimer;
  let danceTimer;
  let lastJoke = -1;
  let x = 0, y = 0, targetX = 0, targetY = 0, lastTime = 0;
  let pointer = null;
  let draftCustom = "";
  let draftAccent = 0;
  let actualSize = Math.max(44, prefs.size);
  const stage = $("stage");
  const petElement = $("pet");
  const menu = $("pet-menu");

  root.querySelectorAll("[data-icon]").forEach(element => { element.innerHTML = icons[element.dataset.icon] || ""; });

  // Sandboxed A-OS apps cannot submit HTML forms; keep all actions in this document.
  function bindForm(formId, buttonId, action) {
    const form = $(formId);
    const run = () => { if (form.reportValidity()) action(); };
    $(buttonId).addEventListener("click", run);
    form.addEventListener("submit", event => { event.preventDefault(); run(); });
    form.addEventListener("keydown", event => {
      if (event.key === "Enter" && event.target.matches('input:not([type="range"]):not([type="file"]):not([type="radio"]):not([type="checkbox"])')) {
        event.preventDefault(); run();
      }
    });
  }

  function store() {
    try { localStorage.setItem(STORAGE, JSON.stringify(prefs)); persistent = true; }
    catch (_) { persistent = false; }
    $("storage-state").textContent = persistent ? "Saved on this device" : "Session only in this sandbox";
  }
  function savePosition() {
    if (!ready || !stage.clientWidth || !stage.clientHeight) return;
    try { localStorage.setItem(POSITION, JSON.stringify({x: x / Math.max(1, stage.clientWidth), y: y / Math.max(1, stage.clientHeight)})); } catch (_) {}
  }

  const petInfo = () => pets.find(pet => pet.id === prefs.pet) || pets[0];
  const clamp = (value, min, max) => Math.max(min, Math.min(Math.max(min, max), value));
  function bounds(px, py) {
    return {x: clamp(px, 8, stage.clientWidth - actualSize - 8), y: clamp(py, 12, stage.clientHeight - actualSize - 32)};
  }
  function placeBubble() {
    if ($("bubble").hidden) return;
    const bubble = $("bubble");
    bubble.style.left = clamp(x + actualSize / 2 - bubble.offsetWidth / 2, 10, stage.clientWidth - bubble.offsetWidth - 10) + "px";
    const above = y - bubble.offsetHeight - 18;
    bubble.style.top = clamp(above > 8 ? above : y + actualSize + 17, 10, stage.clientHeight - bubble.offsetHeight - 10) + "px";
  }
  function paintPosition() {
    petElement.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
    placeBubble();
  }
  function resize() {
    if (!ready || !active || !visible || !stage.clientWidth || !stage.clientHeight) return;
    const artSize = Math.min(prefs.size, Math.max(40, stage.clientWidth - 40), Math.max(40, stage.clientHeight - 65));
    // The artwork can be tiny while the transparent pointer/touch target stays usable.
    actualSize = Math.max(44, artSize);
    petElement.style.setProperty("--pet-art-size", artSize + "px");
    petElement.style.width = actualSize + "px";
    petElement.style.height = actualSize + 20 + "px";
    ({x, y} = bounds(x, y));
    const point = bounds(targetX, targetY);
    targetX = point.x; targetY = point.y;
    paintPosition();
    closeMenu();
  }
  function mood() {
    $("pet-mood").textContent = drag ? "On the move" : asleep ? "Sleeping" : dancing ? "Dancing" : follow ? "Following you" : "Happy";
    petElement.classList.toggle("sleeping", asleep);
    petElement.classList.toggle("dancing", dancing);
    $("follow-button").setAttribute("aria-pressed", String(follow));
    $("menu-follow").textContent = follow ? "Stop following" : "Follow pointer";
    $("menu-nap").textContent = asleep ? "Wake up" : "Take a nap";
    $("nap-button").setAttribute("aria-label", asleep ? "Wake up" : "Nap");
    $("nap-button").title = asleep ? "Wake up" : "Nap";
  }
  function applyPreferences() {
    const pet = petInfo();
    $("pet-image").src = prefs.custom || pet.image;
    $("pet-image").alt = prefs.petName;
    petElement.setAttribute("aria-label", prefs.petName + " pet");
    petElement.title = prefs.petName;
    $("pet-label").textContent = prefs.petName;
    $("mode-label").textContent = prefs.model === "3.0" ? "Smooth" : "Classic";
    surface.style.setProperty("--accent", accents[prefs.accent].color);
    surface.style.setProperty("--accent-soft", accents[prefs.accent].soft);
    surface.classList.toggle("no-motion", !prefs.motion);
    $("voice-button").setAttribute("aria-pressed", String(prefs.voice));
    resize();
    mood();
  }
  function stopSpeech() {
    try { if (utterance && "speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (_) {}
    utterance = null;
  }
  function speak(text, duration = 11000, source = null) {
    clearTimeout(bubbleTimer);
    stopSpeech();
    $("bubble-text").textContent = text;
    $("fact-source").hidden = !source;
    if (source) { $("fact-source").textContent = source.source; $("fact-source").href = source.url; }
    $("bubble").hidden = false;
    placeBubble();
    bubbleTimer = setTimeout(() => { $("bubble").hidden = true; }, duration);
    if (prefs.voice && active && visible && !document.hidden && "speechSynthesis" in window) {
      utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1;
      utterance.onend = utterance.onerror = () => { utterance = null; };
      try { window.speechSynthesis.speak(utterance); } catch (_) { utterance = null; }
    }
  }
  function wave() {
    clearTimeout(waveTimer);
    petElement.classList.remove("waving");
    void petElement.offsetWidth;
    petElement.classList.add("waving");
    waveTimer = setTimeout(() => petElement.classList.remove("waving"), 1600);
  }
  function hello() { speak(prefs.model === "3.0" ? `Hi ${prefs.name}! I'm ${prefs.petName}. Lovely to meet you.` : `Hello, ${prefs.name}!`); }
  function tellJoke() {
    let index = Math.floor(Math.random() * jokes.length);
    if (index === lastJoke) index = (index + 1) % jokes.length;
    lastJoke = index;
    speak(jokes[index], 18000);
  }
  function setFollow(value) {
    follow = value;
    if (value) asleep = false;
    if (!value) { targetX = x; targetY = y; }
    mood();
    speak(value ? `Right behind you, ${prefs.name}.` : "I'll stay right here.");
  }
  function setNap(value) {
    asleep = value;
    if (value) { follow = false; dancing = false; targetX = x; targetY = y; }
    mood();
    speak(value ? "A little nap. Back in a moment..." : `I'm awake, ${prefs.name}!`);
  }
  function dance() {
    asleep = false; dancing = true;
    clearTimeout(danceTimer);
    mood();
    speak("Tiny feet. Big moves.");
    danceTimer = setTimeout(() => { dancing = false; mood(); }, 4000);
  }
  function fact(key) {
    if (!facts[key]) {
      const choices = Object.keys(facts).filter(id => id !== lastFact);
      key = choices[Math.floor(Math.random() * choices.length)];
    }
    lastFact = key;
    speak(facts[key].text, 22000, facts[key]);
    wave();
  }
  function chat(open) {
    if (!options.desktop) return;
    surface.classList.toggle("chat-open", open);
    if (open) $("chat-input").focus({preventScroll: true});
  }
  function renderGrid(container, selected, choose) {
    container.replaceChildren(...pets.map(pet => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "pet-option";
      button.setAttribute("aria-pressed", String(pet.id === selected));
      button.setAttribute("aria-label", pet.name);
      button.dataset.pet = pet.id;
      const image = document.createElement("img");
      image.src = pet.image; image.alt = ""; image.draggable = false;
      const label = document.createElement("span"); label.textContent = pet.name;
      button.append(image, label);
      button.addEventListener("click", () => choose(pet));
      return button;
    }));
  }
  function showChooser() {
    closeMenu();
    pointer = null;
    renderGrid($("change-pets"), prefs.custom ? "" : prefs.pet, pet => {
      prefs.pet = pet.id; prefs.petName = pet.name; prefs.custom = "";
      store(); applyPreferences(); $("pet-dialog").close();
      speak(`It's ${pet.name} time!`);
    });
    $("pet-dialog").showModal();
  }
  function renderSwatches() {
    $("swatches").replaceChildren(...accents.map((accent, index) => {
      const button = document.createElement("button");
      button.type = "button"; button.className = "swatch";
      button.style.background = accent.color;
      button.title = accent.name;
      button.setAttribute("aria-label", accent.name);
      button.setAttribute("aria-pressed", String(draftAccent === index));
      button.addEventListener("click", () => { draftAccent = index; renderSwatches(); });
      return button;
    }));
  }
  function showEdit() {
    closeMenu(); pointer = null;
    $("edit-name").value = prefs.name;
    $("edit-pet-name").value = prefs.petName;
    $("edit-form").elements.model.value = prefs.model;
    $("pet-size").value = prefs.size; $("size-output").value = Number(prefs.size.toFixed(2)) + " px";
    $("pet-speed").value = prefs.speed; $("speed-output").value = prefs.speed;
    $("pet-motion").checked = prefs.motion;
    $("pet-voice").checked = prefs.voice;
    $("pet-voice").disabled = !("speechSynthesis" in window);
    draftCustom = prefs.custom; draftAccent = prefs.accent;
    $("custom-name").textContent = draftCustom ? "Custom image selected" : "";
    $("edit-error").hidden = true;
    $("storage-state").textContent = persistent ? "Saved on this device" : "Session only in this sandbox";
    renderSwatches();
    $("edit-dialog").showModal();
  }
  function closeMenu() { menu.hidden = true; }
  function showMenu(clientX, clientY) {
    if (!ready) return;
    mood();
    menu.hidden = false;
    menu.style.left = clamp(clientX, 8, innerWidth - menu.offsetWidth - 8) + "px";
    menu.style.top = clamp(clientY, 8, innerHeight - menu.offsetHeight - 8) + "px";
    menu.querySelector("button").focus({preventScroll: true});
  }
  function start() {
    active = true;
    ready = true;
    store();
    $("setup").hidden = true; $("room").hidden = false;
    applyPreferences();
    ({x, y} = bounds(stage.clientWidth / 2 - actualSize / 2, stage.clientHeight * .55 - actualSize / 2));
    try {
      const point = JSON.parse(localStorage.getItem(POSITION) || "null");
      if (point && Number.isFinite(point.x) && Number.isFinite(point.y)) ({x, y} = bounds(point.x * stage.clientWidth, point.y * stage.clientHeight));
    } catch (_) {}
    targetX = x; targetY = y;
    paintPosition();
    hello(); wave(); syncAnimation();
    options.onReady?.();
  }
  function chooseSetup(pet) {
    chosen = pet.id;
    $("setup-choice").textContent = pet.name;
    $("setup-pets").querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.pet === pet.id)));
  }
  renderGrid($("setup-pets"), chosen, chooseSetup);
  bindForm("setup-form", "start-button", () => {
    const name = $("your-name").value.trim();
    if (!name) { $("your-name").focus(); return; }
    prefs.name = name; prefs.pet = chosen; prefs.petName = pets.find(pet => pet.id === chosen).name;
    store(); start();
  });

  petElement.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    event.preventDefault(); closeMenu();
    const rect = stage.getBoundingClientRect();
    drag = {id: event.pointerId, offsetX: event.clientX - rect.left - x, offsetY: event.clientY - rect.top - y,
      startX: event.clientX, startY: event.clientY, moved: false, held: false};
    petElement.setPointerCapture(event.pointerId);
    if (event.pointerType === "touch") longPress = setTimeout(() => {
      if (drag && !drag.moved) { drag.held = true; showMenu(event.clientX, event.clientY); }
    }, 550);
  });
  petElement.addEventListener("pointermove", event => {
    if (!drag || drag.id !== event.pointerId || drag.held) return;
    if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 4) drag.moved = true;
    if (!drag.moved) return;
    clearTimeout(longPress);
    follow = false; asleep = false;
    const rect = stage.getBoundingClientRect();
    ({x, y} = bounds(event.clientX - rect.left - drag.offsetX, event.clientY - rect.top - drag.offsetY));
    targetX = x; targetY = y;
    petElement.classList.add("dragging");
    paintPosition(); mood();
  });
  function finishDrag(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const tapped = !drag.moved && !drag.held && event.type === "pointerup";
    clearTimeout(longPress);
    if (petElement.hasPointerCapture(event.pointerId)) petElement.releasePointerCapture(event.pointerId);
    drag = null; petElement.classList.remove("dragging"); mood();
    savePosition();
    if (tapped) { if (asleep) setNap(false); else { hello(); wave(); } chat(true); }
  }
  petElement.addEventListener("pointerup", finishDrag);
  petElement.addEventListener("pointercancel", finishDrag);
  petElement.addEventListener("lostpointercapture", finishDrag);
  petElement.addEventListener("contextmenu", event => { event.preventDefault(); showMenu(event.clientX, event.clientY); });
  petElement.addEventListener("keydown", event => {
    if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) {
      event.preventDefault(); const rect = petElement.getBoundingClientRect(); showMenu(rect.right, rect.top); return;
    }
    const move = {ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12]}[event.key];
    if (move) {
      event.preventDefault(); follow = false;
      ({x, y} = bounds(x + move[0], y + move[1])); targetX = x; targetY = y; paintPosition(); mood(); savePosition();
    } else if (event.key === "Enter" || event.key === " ") { event.preventDefault(); hello(); wave(); chat(true); }
  });
  (options.desktop ? document : stage).addEventListener("pointermove", event => {
    if (!active || !visible || event.pointerType === "touch" || event.buttons || !menu.hidden) return;
    const rect = stage.getBoundingClientRect();
    pointer = {x: event.clientX - rect.left, y: event.clientY - rect.top};
  });
  (options.desktop ? document.documentElement : stage).addEventListener("pointerleave", () => { pointer = null; });
  window.addEventListener("blur", () => { pointer = null; });
  function animate(time) {
    frame = 0;
    if (!active || !visible || document.hidden) return;
    const dt = Math.min(.04, (time - lastTime) / 1000 || .016); lastTime = time;
    const paused = !ready || drag || !menu.hidden || root.querySelector("dialog[open]");
    if (!paused) {
      if (follow && pointer && !asleep) {
        const point = bounds(pointer.x + (pointer.x > stage.clientWidth - actualSize - 65 ? -actualSize - 28 : 28), pointer.y + 22);
        targetX = point.x; targetY = point.y;
      }
      const dx = targetX - x, dy = targetY - y;
      const distance = Math.hypot(dx, dy);
      const moving = distance > 1;
      petElement.classList.toggle("walking", moving && !asleep);
      if (moving) {
        const factor = prefs.model === "3.0" ? 1 - Math.exp(-dt * (2 + prefs.speed)) : Math.min(1, dt * (90 + prefs.speed * 35) / distance);
        x += dx * factor; y += dy * factor; paintPosition();
      }
    } else petElement.classList.remove("walking");
    frame = requestAnimationFrame(animate);
  }
  function syncAnimation() {
    cancelAnimationFrame(frame); frame = 0;
    surface.classList.toggle("paused", !active || !visible || document.hidden);
    if (active && visible && !document.hidden) { lastTime = 0; frame = requestAnimationFrame(animate); }
    else { pointer = null; stopSpeech(); }
  }
  document.addEventListener("visibilitychange", syncAnimation);

  menu.addEventListener("click", event => {
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (!action) return;
    closeMenu();
    if (action === "follow") setFollow(!follow);
    if (action === "joke") tellJoke();
    if (action === "choose") showChooser();
    if (action === "edit") showEdit();
    if (action === "nap") setNap(!asleep);
  });
  menu.addEventListener("keydown", event => {
    const options = Array.from(menu.querySelectorAll("button"));
    const index = options.indexOf(root.activeElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault(); options[(index + (event.key === "ArrowDown" ? 1 : options.length - 1)) % options.length].focus();
    }
    if (event.key === "Tab") closeMenu();
  });
  document.addEventListener("pointerdown", event => { if (!menu.hidden && !event.composedPath().includes(menu)) closeMenu(); });
  root.addEventListener("pointerdown", event => { if (!menu.hidden && !menu.contains(event.target)) closeMenu(); });
  root.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (!menu.hidden) { closeMenu(); petElement.focus(); }
    else if (surface.classList.contains("chat-open")) { chat(false); petElement.focus(); }
  });
  root.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => $(button.dataset.close).close()));
  root.querySelectorAll("dialog").forEach(dialog => dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }));
  $("choose-button").addEventListener("click", showChooser);
  $("edit-button").addEventListener("click", showEdit);
  $("joke-button").addEventListener("click", tellJoke);
  $("fact-button").addEventListener("click", () => fact());
  $("close-chat").addEventListener("click", () => chat(false));
  $("voice-button").disabled = !("speechSynthesis" in window);
  $("voice-button").addEventListener("click", () => {
    prefs.voice = !prefs.voice; store(); applyPreferences();
    if (prefs.voice) speak("Hello! Spoken replies are on."); else stopSpeech();
  });
  $("follow-button").addEventListener("click", () => setFollow(!follow));
  $("nap-button").addEventListener("click", () => setNap(!asleep));
  $("dismiss-bubble").addEventListener("click", () => { $("bubble").hidden = true; clearTimeout(bubbleTimer); stopSpeech(); });
  $("pet-size").addEventListener("input", event => { $("size-output").value = Number(Number(event.target.value).toFixed(2)) + " px"; });
  $("pet-speed").addEventListener("input", event => { $("speed-output").value = event.target.value; });
  bindForm("edit-form", "done-button", () => {
    const name = $("edit-name").value.trim(), petName = $("edit-pet-name").value.trim();
    if (!name || !petName) { $("edit-error").hidden = false; $("edit-error").textContent = "Please enter both names."; return; }
    prefs = {...prefs, name, petName, model: $("edit-form").elements.model.value, size: Number($("pet-size").value),
      speed: Number($("pet-speed").value), accent: draftAccent, custom: draftCustom, motion: $("pet-motion").checked, voice: $("pet-voice").checked};
    store(); applyPreferences(); $("edit-dialog").close(); speak(`Looking good, ${prefs.name}.`);
  });
  $("custom-button").addEventListener("click", () => $("custom-image").click());
  $("custom-image").addEventListener("change", async event => {
    const file = event.target.files[0]; event.target.value = "";
    if (!file) return;
    try {
      if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type) || file.size > 1024 * 1024) throw new Error("Choose a PNG, JPG, WebP or GIF up to 1 MB.");
      const data = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(file); });
      const image = new Image(); image.src = data; await image.decode();
      draftCustom = data;
      $("custom-name").textContent = file.name;
      $("edit-error").hidden = true;
    } catch (_) { $("edit-error").textContent = "Choose a readable PNG, JPG, WebP or GIF up to 1 MB."; $("edit-error").hidden = false; }
  });
  bindForm("chat-form", "send-button", () => {
    const text = $("chat-input").value.trim();
    if (!text) return;
    $("chat-input").value = "";
    const lower = text.toLowerCase();
    const result = AOSPetAI.classify(text, model);
    const intent = result.intent;
    if (facts[intent]) return fact(intent);
    if (intent === "joke") return tellJoke();
    if (intent === "fact") return fact();
    if (intent === "stay") return setFollow(false);
    if (intent === "follow") return setFollow(true);
    if (intent === "wake") return setNap(false);
    if (intent === "sleep") return setNap(true);
    if (intent === "dance") return dance();
    if (intent === "wave") { wave(); return speak(`A little wave for you, ${prefs.name}!`); }
    if (intent === "edit") return showEdit();
    if (intent === "choose" || /\b(become|be a|be an|switch to)\b/.test(lower)) {
      const pet = pets.find(item => lower.includes(item.name.toLowerCase()));
      if (!pet) return showChooser();
      prefs.pet = pet.id; prefs.petName = pet.name; prefs.custom = ""; store(); applyPreferences(); return speak(`Hello from your ${pet.name.toLowerCase()}!`);
    }
    if (intent === "time") return speak("It's " + new Date().toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"}) + ".");
    if (intent === "date") return speak(new Date().toLocaleDateString([], {weekday: "long", year: "numeric", month: "long", day: "numeric"}) + ".");
    if (intent === "myname") return speak(`You're ${prefs.name}!`);
    if (intent === "identity") return speak(`I'm ${prefs.petName}, your A-OS Pet. A-OS AI Mini is a small trained intent model with a built-in fact collection, not a general-purpose AI.`, 18000);
    if (intent === "hello") { wave(); return hello(); }
    if (intent === "thanks") return speak(`You're welcome, ${prefs.name}.`);
    if (intent === "comfort") return speak(`I'm here for a little company, ${prefs.name}. Want a gentle joke?`);
    if (intent === "compliment") { wave(); return speak("That made my day. Sending a tiny wave back!"); }
    speak("I don't know that one yet. I can share facts about Earth, sunlight, seasons, planets, octopuses and the water cycle, or tell a joke.", 18000);
  });
  window.addEventListener("resize", resize);
  new ResizeObserver(resize).observe(stage);
  if (!options.desktop && prefs.name) start();
  return {
    open() {
      active = true;
      if (!ready && prefs.name) start();
      else if (ready) { resize(); hello(); wave(); syncAnimation(); }
      else { $("setup").hidden = false; $("your-name").focus(); }
    },
    disable() {
      savePosition(); active = false; follow = false; pointer = null;
      closeMenu(); chat(false); clearTimeout(bubbleTimer); clearTimeout(danceTimer); clearTimeout(waveTimer);
      dancing = false; petElement.classList.remove("waving");
      root.querySelectorAll("dialog[open]").forEach(dialog => dialog.close());
      $("bubble").hidden = true; mood(); syncAnimation();
    },
    setVisible(value) {
      if (visible === value) return;
      visible = value;
      if (!value) { savePosition(); closeMenu(); root.querySelectorAll("dialog[open]").forEach(dialog => dialog.close()); }
      else resize();
      syncAnimation();
    },
    resize
  };
}
