<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#f5f8fb">
<title>A-OS Pet</title>
<link rel="icon" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iI0ZGQUMzMyIgZD0iTTI4LjA2OCAzMS4zNTVjLTIuMjI5IDAtOC40NjguNzg1LTEwLjA2OCAxLjgzMi0xLjYwMS0xLjA0Ny03Ljg0LTEuODMyLTEwLjA2OS0xLjgzMi0yLjU2NCAwLTEuMTYxIDEuMDM5LTEuMTYxIDIuMzIyQzYuNzcgMzQuOTYgNS4zNjcgMzYgNy45MzEgMzZjMi4yMjkgMCA4LjQ2OC0uNzg1IDEwLjA2OS0xLjgzMkMxOS42MDEgMzUuMjE1IDI1Ljg0IDM2IDI4LjA2OCAzNmMyLjU2NSAwIDEuMTYxLTEuMDQgMS4xNjEtMi4zMjIgMC0xLjI4MyAxLjQwNS0yLjMyMy0xLjE2MS0yLjMyM3oiLz48cGF0aCBmaWxsPSIjMjkyRjMzIiBkPSJNMzEuNzMgMTUuODY2Yy0xLjI1LTIuNDk5LTMuMTUyLTQuOTk1LTQuOTQyLTYuNzIzQzI0LjMzNyAzLjcxMSAyMC43NTkgMCAxOCAwcy02LjMzNyAzLjcxLTguNzg4IDkuMTQzYy0xLjc5MSAxLjcyOS0zLjY5MyA0LjIyNC00Ljk0MyA2LjcyNC0yLjQzOCA0Ljg3Ni0zLjExNiAxMS40MjYtMi4wNzggMTEuOTQ0Ljg3My40MzcgMi4zMjQtMS41NTIgNC4yMDgtNS4wODJDNi42NjcgMzMuNjA0IDEzLjQ0NiAzMy42NzggMTggMzMuNjc4YzQuNTUzIDAgMTEuMzMzLS4wNzMgMTEuNjAxLTEwLjk0NyAxLjg4NCAzLjUyOCAzLjMzNSA1LjUxNyA0LjIwNyA1LjA4IDEuMDM4LS41MTkuMzYxLTcuMDY5LTIuMDc4LTExLjk0NXoiLz48cGF0aCBmaWxsPSIjRjVGOEZBIiBkPSJNMjEuNjc1IDYuOTQzYy0uODUuNjA3LTIuMTcyIDEuMTg2LTMuNjc1IDEuMTg2cy0yLjgyNS0uNTc4LTMuNjc1LTEuMTg1Yy0zLjMwMiAyLjEzNy01LjYxNSA3LjA2LTUuNjE1IDEyLjc5OCAwIDcuNjk1IDQuMTU5IDEzLjkzNiA5LjI5IDEzLjkzNiA1LjEzMiAwIDkuMjkxLTYuMjQgOS4yOTEtMTMuOTM2IDAtNS43MzgtMi4zMTMtMTAuNjYyLTUuNjE2LTEyLjc5OXoiLz48cGF0aCBmaWxsPSIjRkZBQzMzIiBkPSJNMjguNDUyIDZoLTUuODA4QzE4Ljc5NyA2IDE4IDUuMjIgMTggNC4yNTdjMC0uOTYyLS4zNjQtMS43NDIgMy40ODMtMS43NDJDMjcuMjkxIDIuNTE2IDI5LjYxMyA2IDI4LjQ1MiA2eiIvPjxwYXRoIGZpbGw9IiNGNUY4RkEiIGQ9Ik0xNi44MzkgMy40ODNjMCAuNjQyLS41MiAxLjE2Mi0xLjE2MSAxLjE2Mi0uNjQyIDAtMS4xNjEtLjUyMS0xLjE2MS0xLjE2MiAwLS42NDEuNTItMS4xNjEgMS4xNjEtMS4xNjFzMS4xNjEuNTIgMS4xNjEgMS4xNjF6Ii8+PC9zdmc+">
<style>:root { font-family: "Segoe UI", system-ui, sans-serif; color: #24334a; background: #f5f8fb; --accent: #2678b7; --accent-soft: #e8f3fc; color-scheme: light; }
* { box-sizing: border-box; letter-spacing: 0; }
[hidden] { display: none !important; }
body { margin: 0; min-height: 100dvh; }
button, input { font: inherit; }
button { cursor: pointer; color: inherit; }
button, input, dialog { -webkit-tap-highlight-color: transparent; }
button:focus-visible, input:focus-visible, a:focus-visible, summary:focus-visible { outline: 3px solid #f7ae64; outline-offset: 3px; }
button:disabled { opacity: .5; cursor: default; }
button svg, .brand-icon svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; display: block; }
[data-icon] { display: inline-flex; flex: 0 0 auto; }
.wordmark { display: flex; align-items: center; gap: 10px; font-size: 20px; font-weight: 750; white-space: nowrap; }
.brand-icon { color: var(--accent); }
.brand-icon svg { width: 26px; height: 26px; }
.edition { font-size: 10px; color: #8998aa; font-weight: 600; padding-left: 3px; }
#setup { min-height: 100dvh; padding: 34px 24px; background: #fff; display: flex; justify-content: center; }
.setup-inner { width: min(100%, 670px); }
#setup .wordmark { margin-bottom: 30px; }
h1 { font-size: 30px; line-height: 1.25; font-weight: 700; margin: 0 0 27px; }
h2 { font-size: 17px; margin: 0; font-weight: 650; }
.field-label { display: block; margin-bottom: 8px; font-size: 13px; font-weight: 600; }
input:not([type="range"]):not([type="checkbox"]):not([type="radio"]):not([type="file"]) { border: 1px solid #dbe3ec; border-radius: 6px; padding: 12px 14px; width: 100%; min-width: 0; background: #fff; color: #24334a; }
input::placeholder { color: #91a0b1; }
.section-label { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin: 24px 0 12px; }
.section-label span { font-size: 13px; color: var(--accent); }
.pet-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; }
.pet-option { border: 1px solid #e3e9f0; background: #fbfcfd; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 10px 4px; gap: 5px; min-width: 0; height: 91px; position: relative; }
.pet-option img { width: 45px; height: 45px; object-fit: contain; pointer-events: none; }
.pet-option span { font-size: 11px; max-width: 100%; overflow-wrap: anywhere; }
.pet-option:hover { background: #f0f5fa; border-color: #bccbdd; }
.pet-option[aria-pressed="true"] { border: 2px solid var(--accent); padding: 9px 3px; background: var(--accent-soft); }
.pet-option[aria-pressed="true"]::after { content: ""; width: 6px; height: 6px; border-radius: 50%; position: absolute; top: 7px; right: 7px; background: var(--accent); }
.primary, .soft-button, .icon-button, .send-button { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border-radius: 6px; border: 1px solid transparent; font-weight: 600; font-size: 13px; min-height: 40px; padding: 9px 15px; }
.primary, .send-button { background: var(--accent); color: #fff; }
.primary:hover, .send-button:hover { filter: brightness(.93); }
.soft-button { background: #fff; border-color: #dfe6ed; }
.soft-button:hover, .icon-button:hover { background: var(--accent-soft); }
.soft-button[aria-pressed="true"] { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }
.start-button { width: 100%; margin-top: 22px; min-height: 46px; }
.icon-button { width: 40px; height: 40px; padding: 9px; background: transparent; flex-shrink: 0; }
#room { height: 100dvh; min-height: 420px; display: flex; flex-direction: column; overflow: hidden; }
.room-header { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 18px 28px; border-bottom: 1px solid #e2e9f1; background: #fff; }
.header-actions { display: flex; align-items: center; gap: 8px; }
#mode-label { font-size: 12px; color: #8190a5; margin-right: 10px; }
#stage { position: relative; flex: 1; min-height: 260px; overflow: hidden; touch-action: none; background-color: #f5f8fb; background-image: linear-gradient(#e8eef52b 1px, transparent 1px), linear-gradient(90deg, #e8eef52b 1px, transparent 1px); background-size: 36px 36px; }
.room-caption { position: absolute; top: 24px; left: 28px; display: flex; flex-direction: column; gap: 6px; pointer-events: none; }
#pet-label { color: #667b93; font-size: 14px; font-weight: 600; }
#pet-mood { color: #98a8ba; font-size: 12px; }
#pet { --pet-art-size: 50px; position: absolute; top: 0; left: 0; display: grid; place-items: center; width: 50px; height: 70px; padding: 0 0 20px; background: transparent; border: 0; touch-action: none; user-select: none; cursor: grab; will-change: transform; }
#pet.dragging { cursor: grabbing; }
.pet-art { display: block; width: var(--pet-art-size); height: var(--pet-art-size); transform-origin: 50% 95%; animation: breathe 3.2s ease-in-out infinite; }
.pet-art img { width: 100%; height: 100%; object-fit: contain; pointer-events: none; -webkit-user-drag: none; filter: drop-shadow(0 5px 2px #42536a12); }
.pet-shadow { position: absolute; width: calc(var(--pet-art-size) * .65); height: clamp(1px, calc(var(--pet-art-size) * .09), 9px); left: calc(50% - var(--pet-art-size) * .325); top: calc(50% + var(--pet-art-size) * .5 - 7px); border-radius: 50%; background: #c5d1df6b; }
.sleep-mark { position: absolute; right: -4px; top: -16px; color: var(--accent); font-size: 16px; font-weight: 700; display: none; }
#pet.sleeping .sleep-mark { display: block; }
#pet.sleeping .pet-art { transform: rotate(10deg) scaleY(.94); animation: sleepy 4s ease-in-out infinite; }
#pet.walking .pet-art { animation: walk .38s ease-in-out infinite; }
#pet.dragging .pet-art { animation: none; transform: rotate(-7deg) scale(1.06); }
#pet.dancing .pet-art { animation: dance .55s ease-in-out infinite; }
body.no-motion .pet-art { animation: none !important; }
#pet.waving:not(.dragging):not(.sleeping):not(.dancing) .pet-art { animation: wave .8s ease-in-out 2; }
.paused *, .paused *::before, .paused *::after { animation-play-state: paused !important; }
#fact-source { display: block; margin-top: 8px; font-size: 11px; color: var(--accent); }
.bubble { animation: reply-in .18s ease-out; }
.chat-heading { display: none; }
.icon-button[aria-pressed="true"] { color: var(--accent); background: var(--accent-soft); }
.bubble { position: absolute; width: min(290px, calc(100% - 20px)); padding: 16px 36px 16px 17px; background: #fff; border: 1px solid #dce5ee; box-shadow: 0 5px 18px #3145610b; border-radius: 8px; font-size: 14px; line-height: 1.55; overflow-wrap: anywhere; pointer-events: auto; z-index: 2; }
#dismiss-bubble { position: absolute; top: 5px; right: 4px; width: 28px; height: 28px; display: grid; place-items: center; border: 0; background: transparent; color: #9aa9ba; padding: 5px; }
#dismiss-bubble svg { width: 14px; height: 14px; }
.composer-wrap { background: #fff; border-top: 1px solid #e2e9f1; padding: 16px 28px; display: flex; flex-wrap: wrap; align-items: center; gap: 18px; }
.quick-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
.composer { display: flex; align-items: center; gap: 8px; width: 100%; max-width: 600px; margin-left: auto; }
.composer input { font-size: 14px; height: 44px; }
.send-button { width: 44px; height: 44px; padding: 11px; flex: 0 0 44px; }
#pet-menu { position: fixed; z-index: 10; width: 218px; background: #fff; border: 1px solid #dce3eb; box-shadow: 0 10px 35px #1e345924; border-radius: 8px; padding: 5px; }
#pet-menu button { border: 0; background: transparent; display: flex; align-items: center; gap: 12px; padding: 10px; min-height: 40px; width: 100%; border-radius: 5px; font-size: 13px; text-align: left; }
#pet-menu button:hover, #pet-menu button:focus-visible { background: var(--accent-soft); }
#pet-menu svg { width: 17px; height: 17px; color: var(--accent); }
dialog { border: 1px solid #dce5ef; padding: 24px; border-radius: 8px; width: min(620px, calc(100% - 28px)); max-height: calc(100dvh - 28px); overflow-y: auto; color: #24334a; background: #fff; box-shadow: 0 18px 80px #223b6233; }
dialog::backdrop { background: #1c31423d; }
.dialog-heading { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 18px; }
.dialog-heading h2 { font-size: 19px; }
.quiet { display: inline-block; color: #91a0af; font-size: 11px; line-height: 1.5; }
.dialog-heading .quiet { margin-top: 6px; }
.two-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.two-fields label { font-size: 13px; }
.two-fields input { margin-top: 7px; }
fieldset { border: 0; padding: 0; margin: 20px 0; min-width: 0; }
legend { font-size: 13px; margin-bottom: 9px; padding: 0; }
.segmented { display: flex; background: #f1f5f8; padding: 4px; border-radius: 6px; }
.segmented label { flex: 1; position: relative; cursor: pointer; }
.segmented input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.segmented span { display: block; border-radius: 4px; padding: 10px; text-align: center; font-size: 13px; border: 1px solid transparent; }
.segmented input:checked + span { background: #fff; border-color: #d4e0e9; color: var(--accent); }
.segmented input:focus-visible + span { outline: 3px solid #f7ae64; }
.slider-label { display: flex; justify-content: space-between; align-items: center; font-size: 13px; margin: 17px 0 7px; }
.slider-label output { color: #8192a5; font-size: 12px; }
input[type="range"] { width: 100%; accent-color: var(--accent); }
.swatches { display: flex; flex-wrap: wrap; gap: 12px; }
.swatch { width: 29px; height: 29px; border: 3px solid white; outline: 1px solid #dce5ed; border-radius: 50%; }
.swatch[aria-pressed="true"] { outline: 2px solid #28425a; }
.toggle-row { display: flex; align-items: center; justify-content: space-between; font-size: 13px; margin: 22px 0; }
.toggle-row input { width: 19px; height: 19px; accent-color: var(--accent); }
.custom-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
#custom-name { overflow-wrap: anywhere; }
.edit-footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 24px; }
#edit-error { color: #b1394d; font-size: 12px; margin-top: 12px; }
.credits { border-top: 1px solid #ecf0f4; padding-top: 14px; margin-top: 22px; color: #9aa6b4; font-size: 10px; }
.credits summary { cursor: pointer; }
.credits a { color: #71859c; }
@keyframes breathe { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-4px) scale(1.015,.99); } }
@keyframes walk { 0%,100% { transform: rotate(-4deg) translateY(0); } 50% { transform: rotate(4deg) translateY(-6px); } }
@keyframes dance { 0%,100% { transform: rotate(-12deg) translateY(0); } 50% { transform: rotate(12deg) translateY(-17px); } }
@keyframes sleepy { 0%,100% { transform: rotate(10deg) scale(1,.94); } 50% { transform: rotate(10deg) scale(1.03,.91); } }
@keyframes wave { 0%,100% { transform: rotate(0); } 25% { transform: rotate(-11deg) translateY(-5px); } 65% { transform: rotate(12deg) translateY(-7px); } }
@keyframes reply-in { from { opacity: 0; translate: 0 5px; } to { opacity: 1; translate: 0 0; } }
body.no-motion * { animation: none !important; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
@media (max-width: 600px) {
  #setup { padding: 26px 18px; }
  #setup .wordmark { margin-bottom: 25px; }
  h1 { font-size: 24px; margin-bottom: 22px; }
  .pet-grid { gap: 6px; }
  .pet-option { height: 76px; padding: 7px 2px; gap: 5px; }
  .pet-option[aria-pressed="true"] { padding: 6px 1px; }
  .pet-option img { width: 35px; height: 35px; }
  .pet-option span { font-size: 10px; }
  .room-header { padding: 12px 16px; gap: 8px; }
  .wordmark { font-size: 18px; gap: 7px; }
  .header-actions { gap: 2px; }
  #mode-label { font-size: 10px; margin-right: 4px; }
  .edition { display: none; }
  .room-caption { top: 18px; left: 18px; }
  .composer-wrap { padding: 12px 16px 16px; flex-wrap: wrap; gap: 10px; }
  .composer { max-width: none; }
  .quick-actions { gap: 6px; }
  .soft-button { min-height: 36px; }
  dialog { padding: 18px; }
  .two-fields { grid-template-columns: 1fr; gap: 12px; }
  .dialog-heading h2 { font-size: 17px; }
}
@media (max-width: 350px) { .pet-grid { grid-template-columns: repeat(4,minmax(0,1fr)); } #mode-label { display: none; } }
</style>
</head>
<body>
<section id="setup" aria-labelledby="setup-title">
  <div class="setup-inner">
    <div class="wordmark"><span class="brand-icon" data-icon="paw"></span>A-OS Pet</div>
    <h1 id="setup-title">Meet your little companion.</h1>
    <form id="setup-form">
      <label class="field-label" for="your-name">Your name</label>
      <input id="your-name" name="name" placeholder="Your name" maxlength="40" autocomplete="given-name" required>
      <div class="section-label"><h2>Choose your pet</h2><span id="setup-choice">Penguin</span></div>
      <div id="setup-pets" class="pet-grid" aria-label="Choose your pet"></div>
      <button id="start-button" class="primary start-button" type="button">Let's go<span data-icon="arrow"></span></button>
    </form>
  </div>
</section>

<main id="room" hidden>
  <header class="room-header">
    <div class="wordmark"><span class="brand-icon" data-icon="paw"></span>A-OS Pet</div>
    <div class="header-actions"><span id="mode-label">Smooth</span><button class="icon-button" id="choose-button" title="Choose pet" aria-label="Choose pet"><span data-icon="paw"></span></button><button class="icon-button" id="edit-button" title="Edit pet" aria-label="Edit pet"><span data-icon="sliders"></span></button></div>
  </header>
  <div id="stage" aria-label="Pet room">
    <div class="room-caption"><span id="pet-label">Penguin</span><span id="pet-mood">Happy</span></div>
    <button id="pet" aria-label="Penguin pet" title="Penguin" type="button">
      <span class="pet-shadow"></span><span class="pet-art"><img id="pet-image" alt="Penguin" draggable="false"></span><span class="sleep-mark" aria-hidden="true">z z z</span>
    </button>
    <div id="bubble" class="bubble" role="status" aria-live="polite" hidden><span id="bubble-text"></span><a id="fact-source" target="_blank" rel="noopener noreferrer" hidden></a><button id="dismiss-bubble" aria-label="Dismiss reply" title="Dismiss reply"><span data-icon="x"></span></button></div>
  </div>
  <footer class="composer-wrap">
    <div class="chat-heading"><strong>A-OS AI</strong><span>Mini 1.0</span><button id="close-chat" class="icon-button" title="Close chat" aria-label="Close chat"><span data-icon="x"></span></button></div>
    <div class="quick-actions"><button id="joke-button" class="soft-button"><span data-icon="smile"></span>Joke</button><button id="fact-button" class="soft-button"><span data-icon="book"></span>Fact</button><button id="follow-button" class="icon-button" aria-label="Follow pointer" title="Follow pointer" aria-pressed="false"><span data-icon="pointer"></span></button><button id="voice-button" class="icon-button" aria-label="Spoken replies" title="Spoken replies" aria-pressed="false"><span data-icon="volume"></span></button><button id="nap-button" class="icon-button" title="Nap" aria-label="Nap"><span data-icon="moon"></span></button></div>
    <form id="chat-form" class="composer"><input id="chat-input" aria-label="Talk to A-OS AI" placeholder="Ask A-OS AI..." maxlength="240" autocomplete="off"><button id="send-button" type="button" class="send-button" aria-label="Send" title="Send"><span data-icon="arrow"></span></button></form>
  </footer>
</main>

<div id="pet-menu" role="menu" aria-label="Pet actions" hidden>
  <button role="menuitem" data-action="follow"><span data-icon="pointer"></span><span id="menu-follow">Follow pointer</span></button>
  <button role="menuitem" data-action="joke"><span data-icon="smile"></span>Tell a joke</button>
  <button role="menuitem" data-action="choose"><span data-icon="paw"></span>Choose pet</button>
  <button role="menuitem" data-action="edit"><span data-icon="sliders"></span>Edit</button>
  <button role="menuitem" data-action="nap"><span data-icon="moon"></span><span id="menu-nap">Take a nap</span></button>
</div>

<dialog id="pet-dialog" aria-labelledby="pet-dialog-title">
  <div class="dialog-heading"><h2 id="pet-dialog-title">Choose your pet</h2><button class="icon-button" data-close="pet-dialog" title="Close" aria-label="Close pet chooser"><span data-icon="x"></span></button></div>
  <div id="change-pets" class="pet-grid" aria-label="Pet collection"></div>
</dialog>

<dialog id="edit-dialog" aria-labelledby="edit-title">
  <div class="dialog-heading"><div><h2 id="edit-title">Edit your companion</h2><span class="quiet">A-OS AI Mini 1.0</span></div><button class="icon-button" data-close="edit-dialog" title="Close" aria-label="Close editor"><span data-icon="x"></span></button></div>
  <form id="edit-form">
    <div class="two-fields"><label>Your name<input id="edit-name" maxlength="40" required></label><label>Pet name<input id="edit-pet-name" maxlength="32" required></label></div>
    <fieldset><legend>Movement</legend><div class="segmented"><label><input type="radio" name="model" value="1.0"><span>Classic</span></label><label><input type="radio" name="model" value="3.0"><span>Smooth</span></label></div></fieldset>
    <label class="slider-label" for="pet-size">Size<output id="size-output">50 px</output></label><input id="pet-size" type="range" min="3" max="153.6" step="any" value="50">
    <label class="slider-label" for="pet-speed">Follow speed<output id="speed-output">3</output></label><input id="pet-speed" type="range" min="1" max="5" step="1" value="3">
    <fieldset><legend>Accent</legend><div id="swatches" class="swatches"></div></fieldset>
    <label class="toggle-row">Animations<input id="pet-motion" type="checkbox" role="switch" checked></label>
    <label class="toggle-row">Spoken replies<input id="pet-voice" type="checkbox" role="switch"></label>
    <div class="custom-row"><button id="custom-button" class="soft-button" type="button"><span data-icon="image"></span>Custom pet image</button><span id="custom-name" class="quiet"></span></div>
    <input id="custom-image" type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden data-aos-allowed-picker="true" aria-label="Choose custom pet image">
    <div id="edit-error" role="alert" hidden></div>
    <div class="edit-footer"><span id="storage-state" class="quiet">Saved on this device</span><button id="done-button" class="primary" type="button"><span data-icon="check"></span>Done</button></div>
  </form>
  <details class="credits"><summary>Credits</summary><p>Pet artwork: Twemoji, by Twitter and contributors, licensed under CC BY 4.0. Icons: Lucide, ISC license.</p><p><a href="https://github.com/twitter/twemoji" target="_blank" rel="noopener noreferrer">Twemoji</a> &middot; <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> &middot; <a href="https://lucide.dev/license" target="_blank" rel="noopener noreferrer">Lucide license</a></p></details>
</dialog>
<script>const AOS_PET_DATA={"pets":[{"id":"penguin","name":"Penguin","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iI0ZGQUMzMyIgZD0iTTI4LjA2OCAzMS4zNTVjLTIuMjI5IDAtOC40NjguNzg1LTEwLjA2OCAxLjgzMi0xLjYwMS0xLjA0Ny03Ljg0LTEuODMyLTEwLjA2OS0xLjgzMi0yLjU2NCAwLTEuMTYxIDEuMDM5LTEuMTYxIDIuMzIyQzYuNzcgMzQuOTYgNS4zNjcgMzYgNy45MzEgMzZjMi4yMjkgMCA4LjQ2OC0uNzg1IDEwLjA2OS0xLjgzMkMxOS42MDEgMzUuMjE1IDI1Ljg0IDM2IDI4LjA2OCAzNmMyLjU2NSAwIDEuMTYxLTEuMDQgMS4xNjEtMi4zMjIgMC0xLjI4MyAxLjQwNS0yLjMyMy0xLjE2MS0yLjMyM3oiLz48cGF0aCBmaWxsPSIjMjkyRjMzIiBkPSJNMzEuNzMgMTUuODY2Yy0xLjI1LTIuNDk5LTMuMTUyLTQuOTk1LTQuOTQyLTYuNzIzQzI0LjMzNyAzLjcxMSAyMC43NTkgMCAxOCAwcy02LjMzNyAzLjcxLTguNzg4IDkuMTQzYy0xLjc5MSAxLjcyOS0zLjY5MyA0LjIyNC00Ljk0MyA2LjcyNC0yLjQzOCA0Ljg3Ni0zLjExNiAxMS40MjYtMi4wNzggMTEuOTQ0Ljg3My40MzcgMi4zMjQtMS41NTIgNC4yMDgtNS4wODJDNi42NjcgMzMuNjA0IDEzLjQ0NiAzMy42NzggMTggMzMuNjc4YzQuNTUzIDAgMTEuMzMzLS4wNzMgMTEuNjAxLTEwLjk0NyAxLjg4NCAzLjUyOCAzLjMzNSA1LjUxNyA0LjIwNyA1LjA4IDEuMDM4LS41MTkuMzYxLTcuMDY5LTIuMDc4LTExLjk0NXoiLz48cGF0aCBmaWxsPSIjRjVGOEZBIiBkPSJNMjEuNjc1IDYuOTQzYy0uODUuNjA3LTIuMTcyIDEuMTg2LTMuNjc1IDEuMTg2cy0yLjgyNS0uNTc4LTMuNjc1LTEuMTg1Yy0zLjMwMiAyLjEzNy01LjYxNSA3LjA2LTUuNjE1IDEyLjc5OCAwIDcuNjk1IDQuMTU5IDEzLjkzNiA5LjI5IDEzLjkzNiA1LjEzMiAwIDkuMjkxLTYuMjQgOS4yOTEtMTMuOTM2IDAtNS43MzgtMi4zMTMtMTAuNjYyLTUuNjE2LTEyLjc5OXoiLz48cGF0aCBmaWxsPSIjRkZBQzMzIiBkPSJNMjguNDUyIDZoLTUuODA4QzE4Ljc5NyA2IDE4IDUuMjIgMTggNC4yNTdjMC0uOTYyLS4zNjQtMS43NDIgMy40ODMtMS43NDJDMjcuMjkxIDIuNTE2IDI5LjYxMyA2IDI4LjQ1MiA2eiIvPjxwYXRoIGZpbGw9IiNGNUY4RkEiIGQ9Ik0xNi44MzkgMy40ODNjMCAuNjQyLS41MiAxLjE2Mi0xLjE2MSAxLjE2Mi0uNjQyIDAtMS4xNjEtLjUyMS0xLjE2MS0xLjE2MiAwLS42NDEuNTItMS4xNjEgMS4xNjEtMS4xNjFzMS4xNjEuNTIgMS4xNjEgMS4xNjF6Ii8+PC9zdmc+"},{"id":"cat","name":"Cat","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iI0YxOEYyNiIgZD0iTTEwLjQ3OCAyMi40MzlzLjcwMiAyLjI4MS0uMzM3IDcuOTkzYy0uMTg2IDEuMDI1LS40NiAyLjA3Mi0uNTk5IDIuOTMtMS43NTcgMC0xLjg1MSAyLjAwMi0xLjQ3OCAyLjAwMmgyLjA5NGMxLjMzNyAwIDIuOTcxLTMuMzM0IDMuODU0LTcuOTYxcy0zLjUzNC00Ljk2NC0zLjUzNC00Ljk2NHptMTMuMDQyIDMuNzAyczIuMjcyIDEuMjIgMi4xODggNC4wODFjLS4wMzMgMS4xMzEtLjI0OSAyLjA5MS0uMzU1IDMuMDI0LTEuODMyIDAtMS44MzkgMS45ODUtMS4zMDUgMS45ODVoMS44NTZjLjkyMyAwIDMuMDAxLTMuMTU4IDMuMzc5LTcuMjgxLjM3OS00LjEyMi01Ljc2My0xLjgwOS01Ljc2My0xLjgwOXoiLz48cGF0aCBmaWxsPSIjRkZDQzRFIiBkPSJNMzYgOC40NDdDMzYgMy41MjUgMzEuODU5IDEgMjcgMWMtLjU1MyAwLTEgLjQ0OC0xIDFzLjQ0NyAxIDEgMWMxLjgwNCAwIDYuNzE3LjkzNCA2LjcxNyA1LjQ0NyAwIDIuODgxLTEuNTY3IDUuNDYyLTMuNzcgNS45ODItLjE2NC0uMDczLS4zNDUtLjEwNC0uNTA5LS4xOTItNy4yMzktMy45MTctMTMuNDU3LjkwMi0xNS4yMjYtLjI5LTEuNzUyLTEuMTgyLS41MzktMy4yNTUtMi44MjQtNS4yNDMtLjMzLTEuODQxLTEuMDczLTQuNDc3LTEuNzk0LTQuNDc3LS41NDkgMC0xLjI2NSAxLjgyNS0xLjc0IDMuNjU2LS41OTEtMS4zODEtMS4zNjMtMi43NTYtMS44Ni0yLjc1Ni0uNjQgMC0xLjI3OCAyLjI3My0xLjU5NCA0LjIzNS0xLjY4IDEuMTQ3LTIuOTA2IDIuODA5LTIuOTA2IDQuNzY1IDAgMi43IDQuMDUgMy4zNTcgNS40IDMuNDExIDEuMzUuMDU0IDMuMDIzIDMuNTYyIDMuNTg1IDUuMDcyIDEuMjQyIDQuMzY3IDIuMDUxIDguNjk5IDIuNjk4IDExLjE4My0xLjY0OSAwLTEuODA0IDIuMTExLTEuMzQ4IDIuMTExLjcxMyAwIDEuOTUzLS4wMDMgMi4yMjUgMCAxLjM4MS4wMTQgMi4wMjYtNC43MDYgMi4wMjYtOC44NDkgMC0uMjEyLS4wMTEtLjYyNy0uMDExLS42MjdzMS45My41MDUgNi4wMzgtLjIwOGMyLjQ0NC0uNDI0IDUuMDMuODQ5IDUuNzQ2IDMuMTYzLjUyNyAxLjcwNCAxLjM5OSAzLjMwNSAxLjg2OCA0LjQ4NC0xLjU4OSAwLTEuNTQ1IDIuMDM3LTEuMDg0IDIuMDM3Ljc4NyAwIDEuODAxLjAxNCAyLjE4MyAwIDEuNDY4LS4wNTUuNjQzLTcuNTc0IDEuMDMtMTAuMDk3czEuMjY3LTUuNTc4LS4yMjktOC43OTdDMzQuODU3IDE1LjIzNiAzNiAxMS41MDUgMzYgOC40NDd6Ii8+PGNpcmNsZSBmaWxsPSIjMjkyRjMzIiBjeD0iNS45OTQiIGN5PSIxMS43NjgiIHI9Ii45Ii8+PHBhdGggZmlsbD0iI0U3NUE3MCIgZD0iTTIuOTg0IDEyLjg2Yy0uNjc3LjQyMy0uNjc3IDEuNzc3LTEuMDE1IDEuNzc3Uy45NTQgMTMuODQxLjk1NCAxMi44NmMtLjAwMS0uOTgxIDIuODYyLS41MiAyLjAzIDB6Ii8+PHBhdGggZmlsbD0iI0ZFRTdCOCIgZD0iTTYuNTc4IDE0LjM0M2MtLjA0MS4wMjYtLjA5LjAzNi0uMTQyLjAyNi0uMDE4LS4wMDQtMS41NDgtLjI0MS0yLjU0NS4xNDYtLjEyOS4wNS0uMzQxLS4wMjMtLjQxMy0uMTkxcy4wMjMtLjM2NS4xNTItLjQxNWMxLjQ0LS41NjkgMi44NTctLjIzNCAyLjkzNC0uMjE4LjEzOS4wMjkuMTk1LjE5LjE4OC4zNzItLjAwNC4xMTQtLjEwNC4yMzUtLjE3NC4yOHptLS40NzIgMi4zMzljLS4wNDguMDA5LS4wOTctLjAwMS0uMTQxLS4wMzEtLjAxNS0uMDEtMS4zMzEtLjgzLTIuNDAyLS44NTMtLjEzOC0uMDAzLS4zMDUtLjE1NC0uMzA1LS4zNDEgMC0uMTg2LjE2NS0uMzM1LjMwNC0uMzMzIDEuNTUyLjAyNCAyLjcyNC44OTEgMi43ODkuOTM3LjExNy4wODIuMTA0LjI1NS4wMjcuNDI0LS4wNDkuMTA3LS4xODkuMTgyLS4yNzIuMTk3eiIvPjxwYXRoIGZpbGw9IiNGMThGMjYiIGQ9Ik03Ljg1NCA3Ljg4MXMuMzcyLS4wMzkuODU5LjAzM2MuMjE3LS40Ni41ODUtLjg4Ny41ODUtLjg4N3MuMjgxLjY2OC4zODYgMS4xNzljLjAyNS4xMi4yMTguMTE3LjMyMi4xODkgMCAwIC4wMzgtMy40NjMtLjg2My0zLjgzNi4wMDEtLjAwMi0uNzU1IDEuMTI0LTEuMjg5IDMuMzIyek00LjM5OSA5LjM2cy4zODQtLjI2Ny44ODMtLjU3NGMuMjE3LS42MjQuNTY4LTEuMzMzLjU2OC0xLjMzM3MuMzA3LjYwMi4zNDUuODFjLjIxLS4xMTQuMjEtLjEwNi40MDMtLjE5IDAgMC0uMTE0LTIuMjg2LTEuMDk5LTIuNTI3IDAgMC0uNzMyIDEuMzcyLTEuMSAzLjgxNHoiLz48cGF0aCBmaWxsPSIjRkQ5IiBkPSJNMTguNDUgMjMuNjQ0Yy0yLjY0OS41Ny0yLjM4IDIuNzgyLTIuMzggMi43ODJzMS45My41MDUgNi4wMzgtLjIwOGMxLjA2Ny0uMTg1IDIuMTUzLS4wMyAzLjEwNy4zNzctMS42MDctMy4wNDctNC4zMTUtMy40NzktNi43NjUtMi45NTF6Ii8+PHBhdGggZmlsbD0iI0YxOEYyNiIgZD0iTTE0LjY4NiAxNC4xMDljLjQ3Ni42NzYgMi4zOTcgMi4zNjggMi43NDUgMi4xNTkuMzM4LS4yMDMuNTktMi4wNTUuMzQyLTIuNzA2LTEuMzI5LjM1OS0yLjM4NS42NTgtMy4wODcuNTQ3em03LjAyNCAyLjY4OWMuNjIzLjEzOCAxLjUwNy0yLjk3OSAxLjQxLTQuMTIzLTEuNDQ5LjAxNy0yLjc4LjI1Ni0zLjk2NS41MzcuMzM1IDEuMDggMS45NTMgMy40NTIgMi41NTUgMy41ODZ6bTIuNjI3LTQuMDgyYy4wNDIuNzIzLjk4MiAyLjYwMyAxLjI4NSAyLjczNy4zMDcuMTM3IDEuNjg1LTEuMzE5IDEuODY2LTIuMDYxLTEuMDg2LS4zNzgtMi4xNDItLjU5Ny0zLjE1MS0uNjc2eiIvPjwvc3ZnPg=="},{"id":"dog","name":"Dog","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iI0Q5OUU4MiIgZD0iTTMxLjAzNCAxNC4zNzRjMy41MDgtLjY1IDMuNTg3LTYuMjk3LS4wNTEtNi4yNTQtMi44NDcuMDM0LTIuNTYgMi43OTUtMi45NDUgMi4yNTItLjc0OC0xLjA1NS0uOTg5LTMuNzY5IDEuODYyLTQuODk0IDIuNDYxLS45NzEgNS44NDYuOTk2IDYuMDYzIDQuNTkxLjEzOSAyLjMwMi0xLjI5NyA2LjU1NC02LjQ1MyA1Ljg0Ni03LjIyMi0uOTkxLTEuOTgzLS44OTIgMS41MjQtMS41NDF6Ii8+PHBhdGggZmlsbD0iI0MxNjk0RiIgZD0iTTEwLjMyMSAyMS45MzVzMS4wMTYgMi4zNTIuNjc2IDguMjQyYy0uMDYxIDEuMDU3LS4yMDkgMi4xMzYtLjI0MiAzLjAyMi0xLjgxMiAwLTEuNjUyIDIuMDY0LTEuMjY4IDIuMDY0aDIuOTAyYy42ODMgMCAxLjg5My0zLjQzOCAyLjIxMi04LjIwOS4zMTktNC43NzItNC4yOC01LjExOS00LjI4LTUuMTE5em0xMS44OS0uMzMxcy41NzUgMy41MjggMy42NTEgNi40MTNjLjI1NyAxLjE2My43NjkgNC4yMzIuOTQ5IDUuMTk1LTEuODg5IDAtMS4yODIgMi4wNDctLjczMSAyLjA0N2gyLjY0NmMuOTUxIDAgMS4wOTItMy40NDIuMjA2LTcuNjk0LS44ODUtNC4yNTEtNi43MjEtNS45NjEtNi43MjEtNS45NjF6Ii8+PHBhdGggZmlsbD0iI0Q5OUU4MiIgZD0iTTMyLjIwMiAxNS42NTRjLTEuMjUzLTMuNzUyLTcuMjE0LTMuNjI4LTEzLjk5Ny0yLjc2NS0zLjA1NS4zODktMy42NC00LjQ1My0zLjY0LTUuMjg2IDAtMy42MjYtMy4yNDQtNS40NTUtNi40OTYtNC4yMjktLjc3OS4yOTMtMS40MDIgMS4zMy0xLjc1NCAxLjg3Mi0xLjk3NyAzLjAzNy00LjY1OC4wMTUtNC45MTcgMi44MjItLjMxMyAzLjM5NSAxLjcyMSA0LjUzNCA1LjA1MSA0LjgyMSAxLjg5Mi4xNjMgMy40NTkgMS4wOTUgMy44NzEgNS4wNDQuMTU0IDEuNDcyLS4yOTUgNS42NDQgMi4zODggNy4wNzYuNzggMi45NTkgMS44MzYgNi42MTUgMi4yNSA4LjQ3NS0yLjI1Mi40NzYtMS4zNDEgMi4xNzktMS4zNDEgMi4xNzlzMy4xNTEtLjA0MyAzLjgzNi0uMDQzYy44MTQgMCAuMTkxLTUuOTc2LS45MzUtOS43ODcgNC43NjQuMDQzIDcuODI4LTEuMzM3IDguNzk5LTEuNzYyIDEuMDI4IDIuOTYgNC4xNTIgMy42MzMgNC44NTEgNC44OTIuNDMzLjc4IDEuODc4IDMuMzgzIDIuMDAxIDQuNDk2LTEuNjAyLjUyLTEuMDkxIDEuNzMyLS45MDkgMi4xMjIgMS4wODMtLjA0MyAzLjIyLS4wNDMgMy40OTgtLjA0MyAxLjExIDAtMS4xMzctNi45MDQtMi4wODMtOC43MTMtMS4wODItMi4wNzEuNzgxLTcuNDE5LS40NzMtMTEuMTcxeiIvPjxwYXRoIGZpbGw9IiNGNEM3QjUiIGQ9Ik0xNi4yNjYgMjQuNDY0Yy4wNDQuMzcxLjE0MS44OTEuMjUzIDEuMzY5IDQuNzY0LjA0MyA3LjgyOC0xLjMzNyA4Ljc5OS0xLjc2Mi0uMjE1LS43OC0uMjMtMS4yNy0uMTcxLTEuNTM4LTMuMzk0LjU1Ny00LjU0OCAyLjIwNS04Ljg4MSAxLjkzMXpNNi40NDkgMTIuODg5YzEuODkyLjE2MyAyLjQyNSAxLjA2OSAyLjgzOCA1LjAxOC4xNTQgMS40NzIuNzM5IDUuNjcgMy40MjEgNy4xMDItLjcyLTIuNzg4LTEuOTU5LTEyLjM4OC02LjI1OS0xMi4xMnoiLz48cGF0aCBmaWxsPSIjRjRDN0I1IiBkPSJNMy4xNTMgNi42NjVjLTIuNzkzIDAtMS45MDkuNTI2LTIuMDAyIDEuNjkyLS4wOTMgMS4xNjYtLjA3NCAyLjk3Ni43NzYgMy45MjkgMS4xMjcgMS4yNjIgMy44NTggMS4yNjYgNS4yMTUuMjc3cy0uNDI0LTUuODk4LTMuOTg5LTUuODk4eiIvPjxwYXRoIGZpbGw9IiMyNzJCMkIiIGQ9Ik0yLjUwMyA4LjMyNmMtLjEwOS43NjItLjQ5NCAxLjE5Mi0uODc5IDEuMTMzQy44NjQgOS4zNDIuMjMyIDguMzcyLjIzMiA3LjYwM3MuNjI0LS45NjMgMS4zOTItLjkyOGMxLjA0My4wNDggMS4wMDIuNzg4Ljg3OSAxLjY1MXoiLz48cGF0aCBmaWxsPSIjNjYyMTEzIiBkPSJNMTUuMTY3IDkuMDI2Yy4zNDggMi41MTUtMS4xNTcgMi44OTgtMi4zODMgMi44OThzLTMuMDU0LTEuMjUtMi43NDgtMy43N2MuMTM0LTEuMTA3LjU1NS0yLjE5My44MDktMy4xNzUuMzM2LTEuMzAzIDEuMTk5LTEuNzMyIDEuODk0LTEuMzY3IDEuNjY1Ljg3NCAyLjIwMyAzLjc5NyAyLjQyOCA1LjQxNHoiLz48Y2lyY2xlIGZpbGw9IiMyOTJGMzMiIGN4PSI4LjA2OSIgY3k9IjYuNjc1IiByPSIuOTI4Ii8+PHBhdGggZmlsbD0iI0MxNjk0RiIgZD0iTTE5LjAzNSAxMi43ODljLjA3MyAxLjUzMi45MDYgMy4xNzggMi43MzMgMy42NjMgMS45MDEuNTA1IDQuMTIuMTI3IDQuNjctMi40NzUuMDkxLS40My4xMy0xLjIyNC4wNzMtMS41MTQtMi4xNTEtLjE3OS00LjczIDAtNy40NzYuMzI2eiIvPjxjaXJjbGUgZmlsbD0iI0Q5OUU4MiIgY3g9IjMuMDUzIiBjeT0iMTAuNTAzIiByPSIuNDg4Ii8+PGNpcmNsZSBmaWxsPSIjRDk5RTgyIiBjeD0iMy42OTUiIGN5PSI5LjgwNCIgcj0iLjI2OSIvPjxjaXJjbGUgZmlsbD0iI0Q5OUU4MiIgY3g9IjQuMSIgY3k9IjEwLjUwMyIgcj0iLjI2OSIvPjwvc3ZnPg=="},{"id":"fox","name":"Fox","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iI0Y0OTAwQyIgZD0iTTEzLjQzMSA5LjgwMmMuNjU4IDIuNjM4LTguNjczIDEwLjQ4OS0xMS4yNDQgNC4wOThDLjY5NiAxMC4xOTctLjYwNiAyLjQzNC44NzQgMi4wNjVjMS40OC0uMzY4IDExLjkgNS4wOTggMTIuNTU3IDcuNzM3eiIvPjxwYXRoIGZpbGw9IiNBMDA0MUUiIGQ9Ik0xMS40MzcgMTAuMzU1Yy45NiAxLjUzOC0xLjgzMSA0LjU2MS0zLjM2OCA1LjUyMi0xLjUzOC45NjEtMi44OTktLjU1Mi00LjQxNC00LjQxNC0uNjYyLTEuNjg5LTEuNjY2LTYuMjctMS4xMDMtNi42MjIuNTYyLS4zNTEgNy45MjQgMy45NzYgOC44ODUgNS41MTR6Ii8+PHBhdGggZmlsbD0iI0Y0OTAwQyIgZD0iTTIyLjU1NyA5LjgwMkMyMS45IDEyLjQ0MSAzMS4yMyAyMC4yOTEgMzMuODAyIDEzLjljMS40OS0zLjcwMyAyLjc5Mi0xMS40NjYgMS4zMTItMTEuODM1LTEuNDgtLjM2OC0xMS44OTkgNS4wOTgtMTIuNTU3IDcuNzM3eiIvPjxwYXRoIGZpbGw9IiNBMDA0MUUiIGQ9Ik0yNC41NTIgMTAuMzU1Yy0uOTYgMS41MzggMS44MzEgNC41NjEgMy4zNjggNS41MjIgMS41MzcuOTYxIDIuODk4LS41NTIgNC40MTMtNC40MTQuNjYyLTEuNjg4IDEuNjY2LTYuMjY5IDEuMTA0LTYuNjIxLS41NjMtLjM1Mi03LjkyNCAzLjk3NS04Ljg4NSA1LjUxM3oiLz48cGF0aCBmaWxsPSIjRjE4RjI2IiBkPSJNMzIuMzQ3IDI2LjkxMmMwLS40NTQtLjE4OC0xLjA5MS0uNDA3LTEuNjg3LjU4NS4wMjggMS41MTkuMTkxIDIuNzcuODE3LS4wMDgtLjUzNi0uMTE4LS45ODQtLjI3My0xLjM5My4wNDEuMDIuMDc1LjAzNC4xMTYuMDU1LTEuMTAzLTMuMzEtMy4zMDktNS41MTctMy4zMDktNS41MTdoMi4yMDZjLTIuMzMxLTQuNjYzLTQuOTY1LTguMDE1LTguMDc1LTkuNTU5LTEuMzktLjg3My0zLjY4OC0xLjMzOC03LjM3My0xLjMzOWgtLjAwM2MtMy42OTUgMC01Ljk5Ni40NjgtNy4zODUgMS4zNDYtMy4xMDQgMS41NDctNS43MzQgNC44OTYtOC4wNjEgOS41NTJINC43NnMtMi4yMDcgMi4yMDYtMy4zMTEgNS41MTdjLjAzLS4wMTUuMDU1LS4wMjUuMDg0LS4wNC0uMjAxLjM5Mi0uMzA3Ljg0Ny0uMjgyIDEuMzc3IDEuMjYzLS42MzIgMi4yMTctLjc5MiAyLjgxMy0uODE4LS4xODkuNTEzLS4zNDMgMS4wNDQtLjM4NiAxLjQ3NS0uMTIzLjM3MS0uMTkxLjgxMi0uMTM1IDEuMzQzQzYuNzUgMjYuNTg0IDguMjUgMjYuNzkyIDEwIDI3LjY2NyAxMS4yMTMgMzEuMjkgMTQuMjA2IDM0IDE4LjAwMSAzNGMzLjc5MyAwIDYuNzQ2LTIuNzk0IDcuOTU4LTYuNDE2IDEuNDU4LTEuMjUgMy43MDgtLjg3NSA2LjQxNi40MTYuMDY2LS40MTQuMDM2LS43NzMtLjAzNi0xLjA5M2wuMDA4LjAwNXoiLz48cGF0aCBmaWxsPSIjRkZEOTgzIiBkPSJNMzEuMjQzIDIzLjYwMWMuMDA2IDAgMS4xMDguMDAzIDMuMzA5IDEuMTAzLTEuMjQ5LTIuODM5LTcuNTI1LTQuMDctOS45MzEtMy4yOTEtMS4xNzEgMS45NTQtMS4yODEgNS4wMDMtMy4zODMgNi42MjItMS43NDEgMS40MzEtNC43MTMgMS40NTgtNi40NzkgMC0yLjM0NS0xLjkyNC0yLjU1OS01LjgxMy0zLjM4Mi02LjYyMi0yLjQwNy0uNzgxLTguNjgxLjQ1NC05LjkzMSAzLjI5MSAyLjIwMS0xLjEwMSAzLjMwNC0xLjEwMyAzLjMwOS0xLjEwMyAwIC4wMDEtMS4xMDMgMi4yMDgtMS4xMDMgMy4zMTFsLjAwMS0uMDAxdi4wMDFjMi4zOTgtMS41NzMgNS4xMTYtMi4yNzEgNy40MjktLjQ1MiAxLjY2NiA3LjkyMSAxMi4yOTMgNy41NDUgMTMuODMzIDAgMi4zMTQtMS44MTggNS4wMy0xLjEyMiA3LjQyOS40NTJ2LS4wMDFsLjAwMS4wMDFjLjAwMi0xLjEwMy0xLjEwMS0zLjMxMS0xLjEwMi0zLjMxMXoiLz48cGF0aCBmaWxsPSIjMjcyQjJCIiBkPSJNMTEgMTdzMC0xLjUgMS41LTEuNVMxNCAxNyAxNCAxN3YxLjVzMCAxLjUtMS41IDEuNS0xLjUtMS41LTEuNS0xLjVWMTd6bTExIDBzMC0xLjUgMS41LTEuNVMyNSAxNyAyNSAxN3YxLjVzMCAxLjUtMS41IDEuNS0xLjUtMS41LTEuNS0xLjVWMTd6bS03LjA2MSAxMC44MDhjLTEuMDIxLjIwOCAyLjA0MSAzLjk2OCAzLjA2MiAzLjk2OCAxLjAyIDAgNC4wODItMy43NiAzLjA2Mi0zLjk2OC0xLjAyMS0uMjA4LTUuMTAzLS4yMDgtNi4xMjQgMHoiLz48L3N2Zz4="},{"id":"panda","name":"Panda","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PGNpcmNsZSBmaWxsPSIjMjcyQjJCIiBjeD0iNyIgY3k9IjYiIHI9IjYiLz48Y2lyY2xlIGZpbGw9IiMyNzJCMkIiIGN4PSIyOSIgY3k9IjYiIHI9IjYiLz48Y2lyY2xlIGZpbGw9IiM2Njc1N0YiIGN4PSI3IiBjeT0iNiIgcj0iNCIvPjxjaXJjbGUgZmlsbD0iIzY2NzU3RiIgY3g9IjI5IiBjeT0iNiIgcj0iNCIvPjxwYXRoIGZpbGw9IiNFRUUiIGQ9Ik0zNSAyMmMwIDctNi4zNzUgMTItMTcgMTJTMSAyOSAxIDIyQzEgMjIgMi4zMDggMCAxOCAwczE3IDIyIDE3IDIyeiIvPjxjaXJjbGUgZmlsbD0iI0NDRDZERCIgY3g9IjE4IiBjeT0iMzAiIHI9IjYiLz48Y2lyY2xlIGZpbGw9IiNERDJFNDQiIGN4PSIxOCIgY3k9IjMwIiByPSI0Ii8+PHBhdGggZmlsbD0iIzI3MkIyQiIgZD0iTTIwLjcwOSAxMi42NTRDMjUuMTYzIDkuODc4IDMyIDE3IDI2Ljk1MiAyMi42NyAyMy40NjMgMjYuNTkxIDIwIDI1IDIwIDI1cy0yLjYzNi0xMC4yNi43MDktMTIuMzQ2em0tNS40NDIuMDExQzEwLjgxMyA5Ljg4OCAzLjk3NiAxNy4wMSA5LjAyMyAyMi42ODFjMy40OSAzLjkyIDYuOTUzIDIuMzI5IDYuOTUzIDIuMzI5czIuNjM2LTEwLjI2LS43MDktMTIuMzQ1eiIvPjxwYXRoIGZpbGw9IiM2Njc1N0YiIGQ9Ik0xMSAxN3MwLTIgMi0yIDIgMiAyIDJ2MnMwIDItMiAyLTItMi0yLTJ2LTJ6Ii8+PHBhdGggZmlsbD0iI0ZGRiIgZD0iTTE4IDIwUzcgMjMuNjg3IDcgMjdzMi42ODcgNiA2IDZjMi4wODggMCAzLjkyNS0xLjA2NyA1LTIuNjg1QzE5LjA3NCAzMS45MzMgMjAuOTEyIDMzIDIzIDMzYzMuMzEzIDAgNi0yLjY4NyA2LTZzLTExLTctMTEtN3oiLz48cGF0aCBmaWxsPSIjNjY3NTdGIiBkPSJNMjEgMTdzMC0yIDItMiAyIDIgMiAydjJzMCAyLTIgMi0yLTItMi0ydi0yeiIvPjxwYXRoIGZpbGw9IiMyNzJCMkIiIGQ9Ik0xMy4xMjUgMjVjLTEuNjI0IDEgMy4yNSA0IDQuODc1IDRzNi40OTktMyA0Ljg3NC00LTguMTI0LTEtOS43NDkgMHoiLz48L3N2Zz4="},{"id":"rabbit","name":"Rabbit","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzk5QUFCNSIgZD0iTTkgMTFDOSA2Ljg1OCA3IDAgOCAwczcgNCA1IDExYy0xLjEzOCAzLjk4My0uODk2IDQtMiA0cy0yIC4xNDItMi00eiIvPjxwYXRoIGZpbGw9IiNGNEFCQkEiIGQ9Ik05LjU1IDExLjcwNGMwLTMuNDE0LTEuMjk3LTkuMDY1LS42NDgtOS4wNjUuNjQ4IDAgNC41MzggMy4yOTYgMy4yNDEgOS4wNjUtLjczOCAzLjI4Mi0uNTgxIDMuMjk2LTEuMjk3IDMuMjk2cy0xLjI5Ni4xMTctMS4yOTYtMy4yOTZ6Ii8+PHBhdGggZmlsbD0iIzk5QUFCNSIgZD0iTTQuNzg5IDEyLjM3NUMzLjcyNiA4LjM3Mi4wMzMgMi4yNTYgMSAyYy45NjYtLjI1NyA3Ljc5MiAyLjA3IDcuNjU1IDkuMzQ5LS4wNzggNC4xNDIuMTYxIDQuMDk2LS45MDcgNC4zNzktMS4wNjguMjgzLTEuODk3LjY1LTIuOTU5LTMuMzUzeiIvPjxwYXRoIGZpbGw9IiNGNEFCQkEiIGQ9Ik01LjUgMTIuOTE0Yy0uODc1LTMuMjk5LTMuNTc5LTguNDI5LTIuOTUyLTguNTk1LjYyNy0uMTY3IDUuMjMyIDIuMDIyIDUuNDU4IDcuOTMuMTI5IDMuMzYxLjI4NSAzLjMzNS0uNDA3IDMuNTE5LS42OTIuMTgzLTEuMjIzLjQ0NS0yLjA5OS0yLjg1NHoiLz48Y2lyY2xlIGZpbGw9IiNDQ0Q2REQiIGN4PSIzMi41IiBjeT0iMjguNSIgcj0iMy41Ii8+PHBhdGggZmlsbD0iIzk5QUFCNSIgZD0iTTMwLjczMyAzMS43MzZDMzIuMjI3IDMwLjM1NCAzMyAyOC4yMTggMzMgMjVjMC03LjE4LTYuODItMTEtMTQtMTEtMi4wNTcgMC0zLjgyOS4xNTctNS4zMjMuNTRDMTIuNTkyIDEzLjQxIDEwLjgxNyAxMyA4LjQgMTMgNC4xMzYgMTMgMCAxNy4wNjkgMCAyMS4zMzNjMCA0LjEzIDMuODggNC42MzcgNy45OTkgNC42NjRMOCAyNmMzIDUgMSAxMCAzIDEwIDEuNTg4IDAgMS45MTQtMi4yMTcgMS45ODEtNC4zNzUgMS4wNjguNjYzIDIuMjU4IDEuMTkxIDMuNTMxIDEuNTc3QzE1LjYzNSAzMy43MjYgMTUgMzQuMjcxIDE1IDM0LjVjMCAxLjM4MSAyIDEuNSA1IDEuNSA1LjUyMiAwIDEzIDAgMTEtNC0uMDU0LS4xMDctLjE1MS0uMTktLjI2Ny0uMjY0eiIvPjxjaXJjbGUgZmlsbD0iIzI5MkYzMyIgY3g9IjYiIGN5PSIxOCIgcj0iMSIvPjxwYXRoIGZpbGw9IiNGNEFCQkEiIGQ9Ik0yIDIxYzAgMS4xMDQtLjUgMi0xIDJzLTEtLjg5Ni0xLTIgLjQ0OC0xIDEtMSAxLS4xMDQgMSAxeiIvPjwvc3ZnPg=="},{"id":"koala","name":"Koala","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzk5QUFCNSIgZD0iTTM2IDEzLjUzM0MzNiA4Ljg2NyAzMi44NjYgNyAyOSA3Yy0xLjYyMSAwLTMuMjg1LjM1NC00LjY3NiAxLjAyN0MyMi41MjMgNi43OTggMjAuNDA1IDYuMDYyIDE4IDYuMDYycy00LjUyMy43MzYtNi4zMjQgMS45NjVDMTAuMjg1IDcuMzU0IDguNjIxIDcgNyA3Yy0zLjg2NiAwLTcgMS44NjctNyA2LjUzMyAwIDMuODQ0IDIuMTI4IDYuNDE3IDUuMDM4IDcuMjA2LS4wNDMuNTM2LS4wNjggMS4wNzMtLjA2OCAxLjYxMSAwIDUuNzI5IDQuNTIgNy42NzUgOC41ODEgOC4zMjZDMTQuNjQ5IDMxLjQ4NyAxNi4yMzIgMzIgMTggMzJzMy4zNTEtLjUxMyA0LjQ0OS0xLjMyM2M0LjA2Mi0uNjUxIDguNTgxLTIuNTk3IDguNTgxLTguMzI2IDAtLjUzOC0uMDI1LTEuMDc1LS4wNjgtMS42MTEgMi45MS0uNzkgNS4wMzgtMy4zNjMgNS4wMzgtNy4yMDd6Ii8+PHBhdGggZmlsbD0iIzY2NzU3RiIgZD0iTTkuNTU0IDkuODU0QzkuMjM2IDkuODIxIDguOTE3IDkuOCA4LjYgOS44IDUuNTA3IDkuOCAzIDExLjI5MyAzIDE1LjAyNmMwIDIuMTU0LjgzOCAzLjgwOCAyLjEzOCA0LjgyNC40NzMtMy43OTcgMi4wMDUtNy40MTYgNC40MTYtOS45OTZ6TTI3LjQgOS44Yy0uMzE3IDAtLjYzNy4wMjEtLjk1NS4wNTQgMi40MTIgMi41OCAzLjk0MyA2LjE5OSA0LjQxNiA5Ljk5N0MzMi4xNjIgMTguODM0IDMzIDE3LjE4MSAzMyAxNS4wMjZjMC0zLjczMy0yLjUwNy01LjIyNi01LjYtNS4yMjZ6Ii8+PHBhdGggZmlsbD0iIzI5MkYzMyIgZD0iTTIxLjcyOCAyNC44MDdDMjEuNzI4IDI4LjE1MiAyMCAyOSAxOCAyOXMtMy43MjctLjg0OC0zLjcyNy00LjE5M2MwLTMuMzQ1IDEuNzI3LTYuMDU3IDMuNzI3LTYuMDU3czMuNzI4IDIuNzEyIDMuNzI4IDYuMDU3eiIvPjxjaXJjbGUgZmlsbD0iIzI5MkYzMyIgY3g9IjEyLjUiIGN5PSIxOS44NzUiIHI9IjEuNSIvPjxjaXJjbGUgZmlsbD0iIzI5MkYzMyIgY3g9IjIzLjUiIGN5PSIxOS44NzUiIHI9IjEuNSIvPjwvc3ZnPg=="},{"id":"bear","name":"Bear","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PGNpcmNsZSBmaWxsPSIjQzE2OTRGIiBjeD0iNyIgY3k9IjYiIHI9IjYiLz48Y2lyY2xlIGZpbGw9IiNDMTY5NEYiIGN4PSIyOSIgY3k9IjYiIHI9IjYiLz48Y2lyY2xlIGZpbGw9IiNFNkFBQUEiIGN4PSI3IiBjeT0iNiIgcj0iNCIvPjxjaXJjbGUgZmlsbD0iI0U2QUFBQSIgY3g9IjI5IiBjeT0iNiIgcj0iNCIvPjxwYXRoIGZpbGw9IiNDMTY5NEYiIGQ9Ik0zNSAyMlMzMy42OTIgMCAxOCAwIDEgMjIgMSAyMmMwIDUuODcyIDQuNDk5IDEwLjMyMyAxMi4yMTYgMTEuNjFDMTQuMzExIDM1LjA2IDE2LjA0NCAzNiAxOCAzNnMzLjY4OC0uOTQgNC43ODQtMi4zOUMzMC41MDEgMzIuMzIzIDM1IDI3Ljg3MiAzNSAyMnoiLz48Y2lyY2xlIGZpbGw9IiNERDJFNDQiIGN4PSIxOCIgY3k9IjMwIiByPSI0Ii8+PHBhdGggZmlsbD0iI0Q5OUU4MiIgZD0iTTE4IDIwUzcgMjMuNjg3IDcgMjdzMi42ODcgNiA2IDZjMi4wODggMCAzLjkyNS0xLjA2NyA1LTIuNjg1QzE5LjA3NCAzMS45MzMgMjAuOTEyIDMzIDIzIDMzYzMuMzEzIDAgNi0yLjY4NyA2LTZzLTExLTctMTEtN3oiLz48cGF0aCBmaWxsPSIjMjcyQjJCIiBkPSJNMTEgMTdzMC0yIDItMiAyIDIgMiAydjJzMCAyLTIgMi0yLTItMi0ydi0yem0xMCAwczAtMiAyLTIgMiAyIDIgMnYyczAgMi0yIDItMi0yLTItMnYtMnptLTcuODc1IDhjLTEuNjI0IDEgMy4yNSA0IDQuODc1IDRzNi40OTktMyA0Ljg3NC00LTguMTI0LTEtOS43NDkgMHoiLz48L3N2Zz4="},{"id":"tiger","name":"Tiger","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iI0ZGQUMzMyIgZD0iTTMyLjMzOCAxNi44NTJjLS4zNjctLjMzLS44MTgtLjU5Mi0xLjMzOC0uODUyLTItMS01IDAtOSAwLTIgMC0zLjkwMS0zLTktMy0uODAxIDAtMi4yNTYuNjM1LTQuMzQxLjg5QzguNjIgMTIuODM3IDguMDQ0IDEyIDcuMzMzIDEyIDYuNTk3IDEyIDYgMTIuODk1IDYgMTRjMCAuMDUxLjAwNy4xLjAxLjE1QzMuMTkgMTQuOTE2IDAgMTguNTg5IDAgMjAuMzc1IDAgMjIuMzc1IDIgMjQgMiAyNHMyLjE3MS0xIDUtMWgzbDEgMTBzLTEgMS0yIDEtMSAyLTEgMmg2bDEtOGgzYzIgMCA2LTEgNi0xIDIgMyA0IDQgNCA0djJsLTIgMWMtMiAxLTEgMi0xIDJoNnMxLTggMi0xM2MuMjMyLTEuMTYyLjM1My0yLjEwMS4zODItMi44ODEuMzk2LjU0OS42MTggMS4xODMuNjE4IDEuODgxIDAgMi45MyAwIDUuNjk3LTEuODMyIDguNDQ1LS4zMDcuNDYtLjE4MyAxLjA4LjI3NyAxLjM4Ny4xNzEuMTEzLjM2NC4xNjguNTU0LjE2OC4zMjMgMCAuNjQxLS4xNTYuODMzLS40NDVDMzYgMjguMzAzIDM2IDI1LjA5OSAzNiAyMmMwLTIuMjk3LTEuMzk2LTQuMTM3LTMuNjYyLTUuMTQ4eiIvPjxjaXJjbGUgZmlsbD0iIzI5MkYzMyIgY3g9IjUiIGN5PSIxNyIgcj0iMSIvPjxwYXRoIGZpbGw9IiMyOTJGMzMiIGQ9Ik0wIDIwczAgMiAxIDJjMC0yIDEtMiAxLTJzLTEtMS0yIDB6bTE2IDVjMi4xNTQtMi44NzIgMi43NTktNy43OTQgMi45My0xMC4zNDgtLjc3OS0uNDQzLTEuNjg1LS45MDEtMi44MDQtMS4yMjMuNDAzIDEuNDU1IDEuNTYyIDYuNTA2LS4xMjYgMTEuNTcxem00LTJjMS4yNjQtMS44OTYgMS43MjktNC45ODggMS45LTcuMDA5LS43ODMtLjAzOS0xLjU2Mi0uNTE4LTIuNTI5LTEuMDg1LjUyNCAxLjQ1MiAxLjM0NSA0LjUxMi42MjkgOC4wOTR6bTMtMWMxLjA5NC0xLjY0MSAxLjU4OC00LjE3NyAxLjgxMi02LjE0MS0uNTkuMDUzLTEuMjE4LjA5LTEuODY0LjExNC4zMzEgMS41OTIuNTE4IDMuNjk4LjA1MiA2LjAyN3ptMy0xYy45NjEtMS40NDIgMS40NTgtMy41NzQgMS43MTctNS40MDMtLjUxNS4wMzMtMS4wNTIuMDgtMS42My4xMzguMjMyIDEuNDc4LjMwOCAzLjI5MS0uMDg3IDUuMjY1em0zIDIuNDQ0YzEuMzY0LTIuMDQ2IDEuNzk3LTUuNDg2IDEuOTM1LTcuNDY4LS43MDctLjMzNi0xLjUzOC0uNDMyLTIuNDg5LS40MTQuNTIzIDEuNTI4IDEuMjM2IDQuNDcxLjU1NCA3Ljg4MnpNMTMgMjFjMS40NTUtMi4xODIgMS44NS01Ljk0MiAxLjk1OC03LjgzNUMxNC4zNiAxMy4wNjMgMTMuNzE0IDEzIDEzIDEzYy0uMTYxIDAtLjM1Ni4wMzItLjU2OC4wNzUuNTIzIDEuNTE2IDEuMjU2IDQuNDgzLjU2OCA3LjkyNXoiLz48L3N2Zz4="},{"id":"lion","name":"Lion","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzY2MjExMyIgZD0iTTMyLjMyNSAxMC45NThzMi4zMTUuMDI0IDMuNTExIDEuMTc3Yy0uMzM2LTQuOTcxLTIuMTA0LTguMjQ5LTUuOTQ0LTEwLjEzLTMuMTQxLTEuMTE5LTYuMDY2IDEuNDUzLTYuMDY2IDEuNDUzcy44NjItMS45OSAyLjE5LTIuNzQ2QzIzLjc4OS4yMzYgMjEuMTQ2IDAgMTggMGMtMy4xMzYgMC01Ljc4NS4yMjctOC4wMDYuNzAxIDEuMzQxLjc0NSAyLjIxNSAyLjc1OCAyLjIxNSAyLjc1OFM5LjE5NC44MDMgNiAyLjA1M0MyLjIyMSAzLjk0OS40ODEgNy4yMjMuMTU4IDEyLjE3NGMxLjE4My0xLjE5IDMuNTUtMS4yMTUgMy41NS0xLjIxNVMtLjEwNSAxMy4yNjcuMjgyIDE2LjYxNGMuMzg3IDIuOTQ3IDEuMzk0IDUuOTY3IDIuODc5IDguNzIyQzMuMDM5IDIyLjE1IDUuOTE3IDIwIDUuOTE3IDIwcy0yLjQ5MiA1Ljk2LS41ODEgOC43MzhjMS45MzUgMi41NDIgNC4zMTMgNC42NDEgNi45NzYgNS45MTYtLjk1NS0xLjY0NS0uMTM2LTMuMDQ0LS4xMDMtMi45NDUuMDQyLjEyNS40NTkgMy4xMTIgMi4xMzcgMy43NDMgMS4xNzguMzU2IDIuNC41NDggMy42NTQuNTQ4IDEuMjkyIDAgMi41NS0uMjA3IDMuNzYxLS41ODMgMS42MTQtLjY5MSAyLjAyNC0zLjU4NSAyLjA2NC0zLjcwOC4wMzItLjA5OC44NDMgMS4yODctLjA5IDIuOTIxIDIuNzA2LTEuMzA5IDUuMTE4LTMuNDYzIDcuMDY0LTYuMDczIDEuNjk5LTIuODQ2LS42ODMtOC41NTctLjY4My04LjU1N3MyLjg1IDIuMTMgMi43NTcgNS4yODhjMS41NTYtMi45MDYgMi41ODUtNi4xMDQgMi45MTEtOS4yLS4wMzUtMy4wNjEtMy40NTktNS4xMy0zLjQ1OS01LjEzeiIvPjxwYXRoIGZpbGw9IiNGRkNDNEQiIGQ9Ik0xMy44NTkgOS40OTVjLjU5NiAyLjM5Mi4xNiA0LjQyMi0yLjIzMSA1LjAxNy0yLjM5Mi41OTYtNi4zNjMuMDg3LTYuOTU4LTIuMzA0LS41OTYtMi4zOTIuNDY5LTUuMzkgMS44MS01LjcyNCAxLjM0MS0uMzM0IDYuNzg0LjYyIDcuMzc5IDMuMDExem05LjEwNCAxOC40MzJjMCAyLjc0LTIuMjIyIDQuOTYzLTQuOTYzIDQuOTYzcy00Ljk2My0yLjIyMy00Ljk2My00Ljk2M2MwLTIuNzQxIDIuMjIzLTQuOTY0IDQuOTYzLTQuOTY0IDIuNzQxIDAgNC45NjMgMi4yMjIgNC45NjMgNC45NjR6Ii8+PHBhdGggZmlsbD0iI0REMkU0NCIgZD0iTTIxLjMwOSAyNy45MjdjMCAxLjgyNy0xLjQ4MSAzLjMwOS0zLjMwOSAzLjMwOXMtMy4zMDktMS40ODEtMy4zMDktMy4zMDljMC0xLjgyNyAxLjQ4MS0zLjMxIDMuMzA5LTMuMzFzMy4zMDkgMS40ODMgMy4zMDkgMy4zMXoiLz48cGF0aCBmaWxsPSIjRTZBQUFBIiBkPSJNMTEuMDUyIDguOTk3Yy44NzEgMS4zOTMuNDQ3IDMuMjI5LS45NDYgNC4xLTEuMzk0Ljg3MS0yLjYwOC43OTctMy40NzktLjU5Ni0uODcxLTEuMzk0LS4xODYtNC4xMzEuMzI0LTQuNDUuNTEtLjMxOSAzLjIzLS40NDggNC4xMDEuOTQ2eiIvPjxwYXRoIGZpbGw9IiNGRkNDNEQiIGQ9Ik0yMi4xNDEgOS40OTVjLS41OTYgMi4zOTItLjE1OSA0LjQyMiAyLjIzMiA1LjAxNyAyLjM5Mi41OTYgNi4zNjMuMDg3IDYuOTU5LTIuMzA0LjU5Ni0yLjM5Mi0uNDctNS4zOS0xLjgxMS01LjcyNC0xLjM0Mi0uMzM0LTYuNzg2LjYyLTcuMzggMy4wMTF6Ii8+PHBhdGggZmlsbD0iI0U2QUFBQSIgZD0iTTI0Ljk0OCA4Ljk5N2MtLjg3MSAxLjM5My0uNDQ3IDMuMjI5Ljk0NSA0LjEgMS4zOTQuODcxIDIuNjA4Ljc5NyAzLjQ3OS0uNTk2Ljg3MS0xLjM5NC4xODUtNC4xMzEtLjMyNC00LjQ1LS41MS0uMzE5LTMuMjI5LS40NDgtNC4xLjk0NnoiLz48cGF0aCBmaWxsPSIjRkZDQzREIiBkPSJNMTggNy4xMjVoLS4wMDJDNS4xNjcgNy4xMjYgNy4xMjUgMTIuMDgzIDguNSAxOC42NjcgOS44NzUgMjUuMjUgMTAuMzg0IDI3IDEwLjM4NCAyN2gxNS4yMjhzLjUxLTEuNzUgMS44ODUtOC4zMzNDMjguODcyIDEyLjA4MyAzMC44MjkgNy4xMjYgMTggNy4xMjV6Ii8+PHBhdGggZmlsbD0iIzI3MkIyQiIgZD0iTTEyIDE2czAtMS41IDEuNS0xLjVTMTUgMTYgMTUgMTZ2MS41czAgMS41LTEuNSAxLjUtMS41LTEuNS0xLjUtMS41VjE2em05IDBzMC0xLjUgMS41LTEuNVMyNCAxNiAyNCAxNnYxLjVzMCAxLjUtMS41IDEuNS0xLjUtMS41LTEuNS0xLjVWMTZ6Ii8+PHBhdGggZmlsbD0iI0ZGRThCNiIgZD0iTTIwLjE2OCAyMS41MjFjLTEuNTk4IDAtMS4zODUuODQ4LTIuMTY4IDIuMTEzLS43ODMtMS4yNjYtLjU3MS0yLjExMy0yLjE2OC0yLjExMy02Ljg2NSAwLTYuODM3LjM3NS02Ljg2NSAyLjgyOC0uMDU4IDQuOTg2IDIuODAyIDYuMTMyIDUuMjU3IDYuMDYgMS41OTctLjA0OCAyLjk5NC0uODggMy43NzctMi4xMzEuNzgzIDEuMjUxIDIuMTc5IDIuMDgzIDMuNzc2IDIuMTMxIDIuNDU1LjA3MiA1LjMxNS0xLjA3MyA1LjI1Ny02LjA2LS4wMjktMi40NTMtLjAwMS0yLjgyOC02Ljg2Ni0yLjgyOHoiLz48cGF0aCBmaWxsPSIjMjcyQjJCIiBkPSJNMTQuNTgyIDIxLjQxMWMtMS4xNC4yMzMgMi4yNzkgNC40MzEgMy40MTggNC40MzFzNC41NTktNC4xOTggMy40MTktNC40MzFjLTEuMTQtLjIzMi01LjY5OC0uMjMyLTYuODM3IDB6Ii8+PGNpcmNsZSBmaWxsPSIjRDk5RTgyIiBjeD0iMTEuNSIgY3k9IjI0LjUiIHI9Ii41Ii8+PGNpcmNsZSBmaWxsPSIjRDk5RTgyIiBjeD0iMTAuNSIgY3k9IjI2LjUiIHI9Ii41Ii8+PGNpcmNsZSBmaWxsPSIjRDk5RTgyIiBjeD0iMTIuNSIgY3k9IjI3LjUiIHI9Ii41Ii8+PGNpcmNsZSBmaWxsPSIjRDk5RTgyIiBjeD0iMjQuNSIgY3k9IjI0LjUiIHI9Ii41Ii8+PGNpcmNsZSBmaWxsPSIjRDk5RTgyIiBjeD0iMjUuNSIgY3k9IjI2LjUiIHI9Ii41Ii8+PGNpcmNsZSBmaWxsPSIjRDk5RTgyIiBjeD0iMjMuNSIgY3k9IjI3LjUiIHI9Ii41Ii8+PC9zdmc+"},{"id":"unicorn","name":"Unicorn","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iI0MxQ0RENSIgZD0iTTM2IDE5Ljg1NEMzMy41MTggOS45MjMgMjUuMDA2IDEuOTA5IDE2LjAzMSA2LjgzMmMwIDAtNC41MjItMS40OTYtNS4xNzQtMS45NDgtLjYzNS0uNDQtMS42MzUtLjkwNC0uOTEyLjQzNi40MjMuNzgyLjg3NSAxLjY3MiAyLjQwMyAzLjMxN0M4IDEyLjk1OCA5LjI3OSAxOC4yNjIgNy43NDMgMjEuNzVjLTEuMzA0IDIuOTYyLTIuNTc3IDQuNzMzLTEuMzEgNi45NzYgMS4zMTcgMi4zMyA0LjcyOSAzLjQ2MiA3LjAxOCAxLjA2IDEuMjQ0LTEuMzA3LjQ3MS0xLjkzNyAzLjEzMi00LjIwMiAyLjcyMy0uNTQzIDQuMzk0LTEuNzkxIDQuMzk0LTQuMzc1IDAgMCAuNzk1LS4zODIgMS44MjYgNi4wMDkuNDU2IDIuODE4LS4xNTcgNS42MzItLjAzOSA4Ljc4M0gzNlYxOS44NTR6Ii8+PHBhdGggZmlsbD0iIzYwMzc5QSIgZD0iTTMxLjkwNiA2LjA2MmMuNTMxIDEuMzEyLjg0OCAzLjcxLjU5NSA1LjMxOC0uMTUtMy45MjMtMy4xODgtNi41ODEtNC4zNzYtNy4xOTMtMi4yMDItMS4xMzctNC4zNzItLjk3OS02Ljc5OS0uNzcyLjExMS4xNjguNDAzLjgxNC4zMiAxLjU0Ny0uNDc5LS44NzUtMS42MDQtMS40Mi0yLjMzMy0xLjI3MS0xLjM2LjI3Ny0yLjU2MS42NzctMy40NzUgMS4xNTYtLjUwNC4xMDItMS4yNDkuNDEzLTIuMzcyIDEuMTAxLTEuOTExIDEuMTcxLTQuMTc1IDQuMzM4LTYuNzM3IDMuNTExIDEuMDQyIDIuNSAzLjYzMSAxLjg0NSAzLjYzMSAxLjg0NSAxLjIwNy0xLjk1IDQuMDY3LTMuNzc5IDYuMTY4LTQuNDUyIDcuNjE5LTEuNzQ1IDEyLjYxNCAzLjQzOSAxNS40MzEgOS4zOTguNzY4IDEuNjI1IDIuNjExIDcuMTMyIDQuMDQxIDEwLjI5MlYxMC45NTZjLS43NDktMS4wMzgtMS4yODEtMy4wMTgtNC4wOTQtNC44OTR6Ii8+PHBhdGggZmlsbD0iI0MxQ0RENSIgZD0iTTEzLjc4OSAzLjY2MmMuNTczLjc4OCAzLjIzNi43OTQgNC41OTYgMy44MiAxLjM1OSAzLjAyNi0xLjk0MyAyLjYzLTMuMTQgMS4yMy0xLjMzNC0xLjU2MS0xLjkzMS0yLjg2My0yLjE2NS0zLjk5Mi0uMTI0LS41OTYtLjQ1MS0yLjY0OS43MDktMS4wNTh6Ii8+PHBhdGggZmlsbD0iIzc1ODc5NSIgZD0iTTE0LjIwOSA0Ljk2MmMuOTU2LjU3MyAyLjE2NCAxLjUxNSAyLjUxNyAyLjU5Ni4zNTEgMS4wODEtLjcwNy44OTEtMS4zNDktLjA0Mi0uNjQxLS45MzQtLjk0LTEuOTc1LTEuMjg1LTIuMjYzLS4zNDYtLjI4OS4xMTctLjI5MS4xMTctLjI5MXoiLz48Y2lyY2xlIGZpbGw9IiMyOTJGMzMiIGN4PSIxNS4yNTUiIGN5PSIxNC41NjUiIHI9Ii45NDYiLz48cGF0aCBmaWxsPSIjNTM2MjZDIiBkPSJNOC42MyAyNi44NzdjLjExOS42NTgtLjE4MSAxLjI2My0uNjcgMS4zNTEtLjQ5LjA4OS0uOTg0LS4zNzItMS4xMDQtMS4wMy0uMTE5LS42NTkuMTgyLTEuMjY1LjY3MS0xLjM1NC40OS0uMDg4Ljk4NC4zNzMgMS4xMDMgMS4wMzN6Ii8+PHBhdGggZmlsbD0iI0VFN0MwRSIgZD0iTTEzLjg0NCA4LjEyNGwuMDAzLS4wMDItLjAwNS0uMDA3LS4wMTYtLjAxNGMtLjAwOC0uMDA3LS4wMTEtLjAxOS0uMDE5LS4wMjUtLjAwOS0uMDA3LS4wMjEtLjAxMS0uMDMxLS4wMThDMTIuNjIxIDcuMDc4LjkzMy0uNDk1LjIxOS4yMTktLjUxLjk0OCAxMC40NDMgOS43NDIgMTEuMTQ5IDEwLjI4bC4wMTEuMDA2LjU0MS40MzljLjAwOC4wMDcuMDEuMDE4LjAxOC4wMjQuMDEzLjAxLjAyOC4wMTUuMDQyLjAyNGwuMDQ3LjAzOC0uMDA5LS4wMTZjLjU2NS4zNjEgMS40MjcuMTE0IDEuOTc5LS41OTIuNTU5LS43MTUuNTc3LTEuNjI1LjA2Ni0yLjA3OXoiLz48cGF0aCBmaWxsPSIjQzQzNTEyIiBkPSJNNC42NzcgMi4yNWwuMDA5LS4wMjVjLS4zMDEtLjE3NC0uNTk0LS4zNDEtLjg3OC0uNS0uMDE2LjAzOC0uMDIyLjA2OS0uMDQxLjExLS4xMTIuMjQzLS4yNTYuNDg0LS40MjkuNzE2LS4xNjYuMjI0LS4zNDkuNDI0LS41NDEuNTk1LS4wMi4wMTgtLjAzNi4wMjYtLjA1Ni4wNDMuMjM4LjIyLjQ4OS40NDYuNzQ1LjY3Ni4yMzQtLjIxLjQ1Ni0uNDQ5LjY1NC0uNzE3LjIxNC0uMjg3LjM5NS0uNTg5LjUzNy0uODk4em0yLjI3NSAyLjk0NWMuMzA2LS40MS41MjEtLjgyMi42Ni0xLjIxMi0uMjkyLS4xODEtLjU4NC0uMzYtLjg3Ni0uNTM4LS4wNzYuMjk4LS4yNDcuNjk5LS41ODYgMS4xNTItLjMxLjQxNy0uNjEzLjY4MS0uODY0Ljg0NS4yNTkuMjIzLjUyLjQ0NS43NzkuNjY1LjMxNC0uMjQ0LjYxOS0uNTUyLjg4Ny0uOTEyek05Ljg3IDcuMzJjLjM2NS0uNDkuNjA5LS45ODMuNzM0LTEuNDM3bC0uOTA2LS41ODZjLS4wMjMuMjk2LS4xNzIuODEtLjYzMSAxLjQyNS0uNDEyLjU1NC0uODIxLjg0Ny0xLjEuOTc4bC44MTQuNjcxYy4zODEtLjI1Ni43NjEtLjYxMSAxLjA4OS0xLjA1MXoiLz48L3N2Zz4="},{"id":"horse","name":"Horse","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzI5MkYzMyIgZD0iTTI4LjcyMSAxMi44NDlzMy44MDkgMS42NDMgNS41MzIuNDQ5YzEuNzIzLTEuMTkzIDIuMTEtMi43NzMgMS4xNTktNC43MzYtLjk1MS0xLjk2MS0zLjYyMy0yLjczMi0zLjcxMi01LjI5MiAwIDAtLjI5OCA0LjE0MSAxLjUxMyA1LjUwNSAyLjU2MiAxLjkzMy0uNDQ2IDQuMjEtMy41MjIgMy44MjgtMy4wNzgtLjM4Mi0uOTcuMjQ2LS45Ny4yNDZ6Ii8+PHBhdGggZmlsbD0iIzhBNEIzOCIgZD0iTTIzLjg3NSAxOS4zNzVzLS42MjggMi41NDIuMTg3IDUuMDNjLjE0NS4zNDEuMDQ5LjU1Ni0uMjA4LjY3OC0uMjU2LjEyMi00LjI5NCAxLjU0Mi00LjcyOSAxLjc3MS0uMzk2LjIwOC0xLjE0MiAxLjc4LTEuMjA4IDIuODU0Ljg0NC4yMTggMS42MjUuMTA0IDEuNjI1LjEwNHMuMDI1LTEuOTE1LjIwOC0yLjA0MmMuMTgzLS4xMjcgNS42ODYtMS4wNDggNi4wNjItMS43NzFzMS42MTEtMy44ODguODEyLTUuMjkyYy0uMjI1LS4zOTUtLjYzNy0xLjE1LS42MzctMS4xNWwtMi4xMTItLjE4MnoiLz48cGF0aCBmaWxsPSIjMjkyRjMzIiBkPSJNMTcuOTE3IDI5LjcwOHMtLjYxNiAxLjk5My4wMDggMi4xMzhjLjYwNS4xNDEgMS42OTQtLjM4OCAxLjc1NS0uNjQ2LjA4MS0uMzQzLjIxNi0xLjE3OS4wOTgtMS4zNjYtLjExOC0uMTg2LTEuODYxLS4xMjYtMS44NjEtLjEyNnoiLz48cGF0aCBmaWxsPSIjOEE0QjM4IiBkPSJNMTEuODEyIDIxLjg3NWwtLjc1LTIuNTYycy0yLjc2NiAyLjEwNS0zLjkzOCAzLjU5NGMtLjM0NC40MzctMS44NDcgMy4xOTgtMS43MjIgNC40MTMuMDUuNDg4LjQ3NCAyLjU4My40NzQgMi41ODNsMS42NTEtLjQ2NXMtMS4zMTItMS44OTYtMS4wMjEtMi41NjJjMS40MjgtMy4yNjMgNS4zMDYtNS4wMDEgNS4zMDYtNS4wMDF6Ii8+PHBhdGggZmlsbD0iIzI5MkYzMyIgZD0iTTcuNjc5IDI5LjQyNGMtLjE3Mi0uMTM5LTEuODAzLjQ3OS0xLjgwMy40NzlzLjA1NyAyLjA4NS42OTUgMi4wMjJjLjYxOC0uMDYxIDEuNDgtLjkxMiAxLjQ1NS0xLjE3NS0uMDM0LS4zNTEtLjE3NS0xLjE4Ny0uMzQ3LTEuMzI2eiIvPjxwYXRoIGZpbGw9IiNDMTY5NEYiIGQ9Ik0yNy4xODggMTEuMTg4Yy0zLjQzNy4xNTYtNy4yMDcuNDM4LTkuNS40MzgtMy42NTUgMC01LjIxOS0xLjQyOC02LjU2Mi0yLjYyNUM4LjgzOCA2Ljk2NCA4LjE2NyA0Ljc3OSA2IDUuNTAxYzAgMC0uNjMyLS40MTEtMS4yNDctLjc3OGwtLjI2MS0uMTUyYy0uMjU2LS4xNDgtLjQ5Mi0uMjc2LS42NTYtLjM0Ny0uMTY0LS4wNzItLjI1OC0uMDg3LS4yMjgtLjAxLjAxOS4wNTEuMDkzLjE0My4yMzYuMjg2LjQ3Mi40NzIuNjc1Ljk1LjcyOCAxLjM5NS0yLjAxIDEuMjAyLTIuMDkzIDIuMjc2LTIuODcxIDMuNTUyLS40OTIuODA3LTEuMzYgMi4wNTQtMS41NiAyLjUxNS0uNDEyLjk0OCAxLjAyNCAyLjA1MiAxLjcwNiAxLjQwNy44OTMtLjg0NS45NjEtMS4xMjIgMi4wMzItMS43NDQuOTgzLS4wMTYgMS45NzUtLjQxNiAyLjMwOC0xLjAyIDAgMCAuOTM4IDIuMDgzIDEuOTM4IDMuNTgzczIuNSAzLjEyNSAyLjUgMy4xMjVjLS4xMzEgMS4yMjcuMTIgMi4xNzYuNTQ5IDIuOTIyLS4zODUuNzU3LS45MjQgMS44MDctMS40MTcgMi43NDUtLjY1NiAxLjI0NS0xLjQ3MyAzLjIyNC0xLjIwOCAzLjYxOC41MzQuNzk4IDIuNzE5IDIuOTI2IDQuMTM3IDMuMzExIDEuMDMuMjggMi4xNC40MzcgMi4xNC40MzdsLS4xOTMtMS41NzRzLTEuMzQzLjIxMy0xLjg3NS0uMDgzYy0xLjQyNy0uNzk1LTIuNjY2LTIuMjQ4LTIuNzA4LTIuNTQyLS4wNy0uNDg3IDMuODQxLTIuODY4IDUuMTQtMy42NDUgMi4yNjYuMDk3IDYuMDIyLS4zNjkgOC42MjYtMS43MDIuOTU4IDEuODYgMi45NzggMi41MTMgMi45NzggMi41MTNzLjY2NyAyLjIwOCAxLjM3NSA0LjEyNWMtMS4wMTcuNTMzLTQuNDY4IDMuMjU0LTQuOTc1IDMuODU0LS40NTYuNTQtLjg1NiAyLjQ5LS44NTYgMi40OS44Mi4zNzUgMS41Ny4xODcgMS41Ny4xODdzLjAzOS0xLjU2Mi4zODUtMi4wNzNjLjM0Ni0uNTExIDQuNzAxLTIuNTU5IDUuOTU4LTMuNDU4LjQ5Mi0uMzUyLjQwNC0uOTAzLjI2Mi0xLjU1Mi0uMzIxLTEuNDcxLS45Ny00Ljc4MS0uOTcxLTQuNzgyIDUuMTQ2LTIuOTc5IDYuNDU4LTExLjMxNi0yLjM1NC0xMC45MTZ6Ii8+PHBhdGggZmlsbD0iIzI5MkYzMyIgZD0iTTIyLjMzNiAzMy43ODJzLS42MTYgMS45OTMuMDA4IDIuMTM4Yy42MDUuMTQxIDEuNjk0LS4zODggMS43NTUtLjY0Ni4wODEtLjM0My4yMTYtMS4xNzkuMDk4LTEuMzY2LS4xMTgtLjE4Ny0xLjg2MS0uMTI2LTEuODYxLS4xMjZ6bS03LjY3Ni01LjI5NmMtLjE2Ny4xNDYuMTY0IDEuODU5LjE2NCAxLjg1OXMyLjA2NC4yOTkgMi4xMTEtLjM0Yy4wNDUtLjYyLS42NDctMS42MTQtLjkxLTEuNjM0LS4zNTEtLjAyNy0xLjE5OC0uMDMxLTEuMzY1LjExNXoiLz48Y2lyY2xlIGZpbGw9IiMyOTJGMzMiIGN4PSI0LjI1IiBjeT0iOC4wNDciIHI9Ii4zNDkiLz48cGF0aCBmaWxsPSIjMjkyRjMzIiBkPSJNMTIuNjU1IDkuMDdjMS43NzMgMS40NDYgMy4xNDcuMzIyIDMuMTQ3LjMyMi0xLjI5NS0uMjcxLTIuMDU2LS44NjctMi43MDgtMS41NjIuODM1LS4xMzEgMS4yODctLjY2NiAxLjI4Ny0uNjY2LTEuMDYxLS4wMTMtMS44MjQtLjMtMi40ODUtLjY5OS0uNTY1LS42MTQtMS4yMzMtMS4yMDItMi4yNTQtMS42MzEtLjI5NC0uMTI1LS42MDYtLjIxLS45MjItLjI3Ni0uMDg2LS4wMjUtLjE3OC0uMDYzLS4yNTgtLjA3My0uOTA2LS4xMTQtMS44NDUuMDUxLTIuNzM3LjYwMy0uMzIyLjItLjIxNC42MzkuMTE3LjYyMyAxLjc0MS0uMDg1IDIuODY2LjU4MiAzLjQ3IDEuNjMzIDIuMTY5IDMuNzcyIDUuMzQ0IDMuODc1IDUuMzQ0IDMuODc1cy0xLjI5LS42ODgtMi4wMDEtMi4xNDl6Ii8+PC9zdmc+"},{"id":"frog","name":"Frog","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iI0M2RTVCMyIgZD0iTTM2IDIyYzAgNy40NTYtOC4wNTkgMTItMTggMTJTMCAyOS40NTYgMCAyMiA4LjA1OSA3IDE4IDdzMTggNy41NDQgMTggMTV6Ii8+PHBhdGggZmlsbD0iIzc3QjI1NSIgZD0iTTMxLjc1NSAxMi42NzZDMzMuMTIzIDExLjU3NiAzNCA5Ljg5MSAzNCA4YzAtMy4zMTMtMi42ODctNi02LTYtMi44NjEgMC01LjI1IDIuMDA0LTUuODUxIDQuNjg1LTEuMjg4LS40ODMtMi42ODMtLjc1OC00LjE0OS0uNzU4LTEuNDY1IDAtMi44NjEuMjc1LTQuMTQ5Ljc1OEMxMy4yNSA0LjAwNCAxMC44NjEgMiA4IDIgNC42ODcgMiAyIDQuNjg3IDIgOGMwIDEuODkxLjg3NyAzLjU3NiAyLjI0NSA0LjY3NkMxLjYgMTUuMzU2IDAgMTguNjg1IDAgMjJjMCA3LjQ1NiA4LjA1OSAxIDE4IDFzMTggNi40NTYgMTgtMWMwLTMuMzE1LTEuNi02LjY0NC00LjI0NS05LjMyNHoiLz48Y2lyY2xlIGZpbGw9IiNGRkYiIGN4PSI3LjUiIGN5PSI3LjUiIHI9IjMuNSIvPjxjaXJjbGUgZmlsbD0iIzI5MkYzMyIgY3g9IjcuNSIgY3k9IjcuNSIgcj0iMS41Ii8+PGNpcmNsZSBmaWxsPSIjRkZGIiBjeD0iMjguNSIgY3k9IjcuNSIgcj0iMy41Ii8+PGNpcmNsZSBmaWxsPSIjMjkyRjMzIiBjeD0iMjguNSIgY3k9IjcuNSIgcj0iMS41Ii8+PGNpcmNsZSBmaWxsPSIjNUM5MTNCIiBjeD0iMTQiIGN5PSIyMCIgcj0iMSIvPjxjaXJjbGUgZmlsbD0iIzVDOTEzQiIgY3g9IjIyIiBjeT0iMjAiIHI9IjEiLz48L3N2Zz4="},{"id":"turtle","name":"Turtle","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzc3QjI1NSIgZD0iTTkuODQyIDE5LjkyMmMwIDkuODQyIDYuNTc1IDkuNjczIDUuMTU4IDEwLjA3OC03IDItOC44MDMtNy42MTgtOS40NjQtNy42MTgtMi4zNzggMC01LjUzNi0uNDIzLTUuNTM2LTIuNDZDMCAxNy44ODMgMi40NiAxNSA2LjE1MSAxNWMyLjM3OSAwIDMuNjkxIDIuODgzIDMuNjkxIDQuOTIyek0zNiAyOC42MzhjMCAxLjEwNC0zLjUxOC0uNzQxLTUgMC0yIDEtMi0uODk2LTItMnMxLjM0My0xIDMtMSA0IDEuODk1IDQgM3oiLz48cGF0aCBmaWxsPSIjNzdCMjU1IiBkPSJNMTYuNzE1IDMzLjE0M2MwIDIuNzYxLTEuMjc5IDIuODU3LTIuODU3IDIuODU3UzExIDM1LjkwMyAxMSAzMy4xNDNjMC0uNDg5LjA4NS0xLjAyOS4yMzQtMS41ODcuNjktMi41OSAyLjc1NC01LjU1NiA0LjA1Mi01LjU1NiAxLjU3OCAwIDEuNDI5IDQuMzgyIDEuNDI5IDcuMTQzem04LjU3MSAwYzAgMi43NjEgMS4yNzggMi44NTcgMi44NTYgMi44NTdDMjkuNzIxIDM2IDMxIDM1LjkwMyAzMSAzMy4xNDNjMC0uNDg5LS4wODUtMS4wMjktLjIzNC0xLjU4Ny0uNjkxLTIuNTktMi43NTQtNS41NTYtNC4wNTItNS41NTYtMS41NzggMC0xLjQyOCA0LjM4Mi0xLjQyOCA3LjE0M3oiLz48cGF0aCBmaWxsPSIjM0U3MjFEIiBkPSJNMzIgMjdjMCA0LTUuMTQ5IDQtMTEuNSA0UzkgMzEgOSAyN2MwLTYuNjI3IDUuMTQ5LTEyIDExLjUtMTJTMzIgMjAuMzczIDMyIDI3eiIvPjxjaXJjbGUgZmlsbD0iIzI5MkYzMyIgY3g9IjUiIGN5PSIxOCIgcj0iMSIvPjxwYXRoIGZpbGw9IiM1QzkxM0IiIGQ9Ik0yMy42NjcgMjUuMWMwIDMuNTkxLTEuNDE4IDMuOS0zLjE2NyAzLjlzLTMuMTY3LS4zMS0zLjE2Ny0zLjlTMTguNzUgMTcgMjAuNSAxN3MzLjE2NyA0LjUxIDMuMTY3IDguMXpNMzAgMjRjLjg3MSAzLjQ4Mi0uNzg0IDQtMi41MzMgNC0xLjc0OSAwLTIuNTMzLjY5LTIuNTMzLTIuOXMtMS4xMTYtNi41LjYzMy02LjVDMjcuMzE1IDE4LjYgMjkgMjAgMzAgMjR6bS0xMy45MzMgMS4xYzAgMy41OTEtLjc4NSAyLjktMi41MzQgMi45cy0zLjQwNC0uNTE4LTIuNTMzLTRjMS00IDMuMjUxLTUuNCA1LTUuNCAxLjc1IDAgLjA2NyAyLjkxLjA2NyA2LjV6Ii8+PC9zdmc+"},{"id":"octopus","name":"Octopus","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzU1Mzc4OCIgZD0iTTEwIDEyYzMgNSAwIDEwLjY5Mi0zIDkuNjkycy00IDItMSAzIDkuNDY1LS40NjUgMTMtNGMxLTEgMi0xIDItMUwxMCAxMnoiLz48cGF0aCBmaWxsPSIjNTUzNzg4IiBkPSJNMjYgMTJjLTMgNSAwIDEwLjY5MiAzIDkuNjkyczQgMiAxIDMtOS40NjUtLjQ2NS0xMy00Yy0xLTEtMi0xLTItMUwyNiAxMnoiLz48cGF0aCBmaWxsPSIjNzQ0RUFBIiBkPSJNMzAuMTg4IDE2Yy0zIDUgMCAxMC42OTIgMyA5LjY5MnM0IDIgMSAzLTkuNDY1LS40NjUtMTMtNGMtMS0xLTItMS0yLTFsMTEtNy42OTJ6TTUuODEyIDE2YzMgNSAwIDEwLjY5Mi0zIDkuNjkycy00IDItMSAzIDkuNDY1LS40NjUgMTMtNGMxLTEgMi0xIDItMUw1LjgxMiAxNnoiLz48cGF0aCBmaWxsPSIjOTI2NkNDIiBkPSJNMzMuMTg4IDMxLjM3NWMtMi43MjkuOTEtNi40MjUtNS42MjYtNC44MTItMTAuNTc4QzMwLjAyMiAxNy41NTQgMzEgMTMuOTQgMzEgMTFjMC03LjE4LTUuODItMTEtMTMtMTFTNSAzLjgyIDUgMTFjMCAyLjk0Ljk3OCA2LjU1NCAyLjYyNCA5Ljc5NyAxLjYxMyA0Ljk1Mi0yLjA4MyAxMS40ODgtNC44MTIgMTAuNTc4LTMtMS00IDMtMSA0czguMzEtLjYyNyAxMi00YzIuMTg5LTIgNC4xODktMiA0LjE4OS0yczIgMCA0LjE4OCAyYzMuNjkgMy4zNzMgOSA1IDEyIDRzMS45OTktNS0xLjAwMS00eiIvPjxjaXJjbGUgZmlsbD0iIzI5MkYzMyIgY3g9IjE0IiBjeT0iMjEiIHI9IjIiLz48Y2lyY2xlIGZpbGw9IiMyOTJGMzMiIGN4PSIyMiIgY3k9IjIxIiByPSIyIi8+PC9zdmc+"},{"id":"whale","name":"Whale","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzNCODhDMyIgZD0iTTMyIDEyYzIuMTIyLTIuMTIyIDUgMTQuMzEyLTMgMjEtMi43NTcgMi4zMDUtNiAyLjk2OS04IDIuOTY5LTIuMzcxIDAtMTAuMDI5LjAzMS0xMyAuMDMxLTcuMTggMC04LTQuOTI1LTgtMTFzLjgyLTExIDgtMTFjNiAwIDEwIDIgMTMgMy45OTYgNC45NzcgMy4zMTIgNS45OTIgMy44NjEgOCAyLjAwNCAzLjIxMy0yLjk3IDEtNiAzLTh6Ii8+PHBhdGggZmlsbD0iIzU1QUNFRSIgZD0iTTM0LjAwMyAyM2MtLjQ2NSAzLjcyNy0yLjA0MSA3LjUyMy01LjAwMyAxMC0yLjc1NyAyLjMwNS02IDIuOTY5LTggMi45NjktMi4zNzEgMC0xMC4wMjkuMDMxLTEzIC4wMzEtNC4wMzUgMC02LjA2Mi0xLjU1NS03LjA2Mi0zLjk5NkMuMTU3IDMwLjEwMiA0IDMzIDE1IDMzYzE0IDAgMTctNSAxOS4wMDMtMTB6Ii8+PHBhdGggZmlsbD0iIzNCODhDMyIgZD0iTTMyIDE0YzQuMTIzIDAgNC01IDQtN3MtMiAxLTUgMi03LTItNiAwIDMgNSA3IDV6Ii8+PHBhdGggZmlsbD0iIzU1QUNFRSIgZD0iTTEwIDdjMCAyLjIwOS0uODk2IDYtMiA2UzYgOS4yMDkgNiA3cy44OTYtMiAyLTIgMi0uMjA5IDIgMnoiLz48cGF0aCBmaWxsPSIjNTVBQ0VFIiBkPSJNOCA1YzAtMy02LTItNiAwczMgMSA0IDMgMi0zIDItM3ptMCAwYzAtMyA2LTIgNiAwcy0zIDEtNCAzLTItMy0yLTN6Ii8+PGNpcmNsZSBmaWxsPSIjMjkyRjMzIiBjeD0iNi41IiBjeT0iMjUuNSIgcj0iMS41Ii8+PC9zdmc+"},{"id":"dolphin","name":"Dolphin","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzQyOTJFMCIgZD0iTTMwLjU4NCA3Ljg1NGMuMjctMS43MjkgMS4wMjgtMy45MDggMi45NzUtNS44NTQuNzA0LS43MDQuMjUtMi0xLTIgMCAwLTYuMDYxLjAwNy05Ljg5MyAzLjMyN0MyMS42NjMgMy4xMTUgMjAuNjI1IDMgMTkuNTU5IDNjLTggMC0xMiA0LTE0IDEyLS40NDQgMS43NzgtLjg2NSAxLjM5OS0zIDMtMS4xOTUuODk2LTIuMTE3IDMgMSAzIDMgMCA1IC45NTQgOSAxIDMuNjI5LjA0MiA5LjUwNC0zLjIyOSAxMS4wODctMS4yOTIgMi4yMTEgMi43MDYgMS4zOTYgNS40MzguNTk3IDYuNjY2LTIuOTA0IDMuMzk2LTUuOTM5LjU0MS04LjY4NS0uMzc0LTMtMS0xIDEgMCAyczEuMzEyIDQgMCA2IDMgMCA1LTNjLjAxMS0uMDE3LjAyMi0uMDI4LjAzMi0uMDQ1QzI4LjM5MiAzMS41IDM0LjU1OSAyNS45MzYgMzQuNTU5IDE4YzAtMy45MTgtMS41MTUtNy40NzQtMy45NzUtMTAuMTQ2eiIvPjxjaXJjbGUgZmlsbD0iIzFGMjMyNiIgY3g9IjEzLjExNyIgY3k9IjE0IiByPSIyIi8+PHBhdGggZmlsbD0iIzc3QkNGNyIgZD0iTTEwLjM5NiAyMS44OTZzNC0uODc2IDcuMTY3LTIuNjg4YzQuNjI1LTIuNjQ2IDcuMjYtMi41OTQgOC44ODUtLjgyM3MxLjk5IDYuNTk0LTIuODg1IDkuNjc3YzIuNjA0LTIuNzUgMS4xNDYtOC4zNDktMi4wMTQtNy41ODgtOC4xNTMgMS45NjQtOC45MDMgMS41NDctMTEuMTUzIDEuNDIyeiIvPjxwYXRoIGZpbGw9IiM0MjkyRTAiIGQ9Ik0xOS4zODMgMTcuNzQ0bC0yLjkyMiAxLjI4NWMtLjI1NC4wNjQtLjQzMy4zLS40MTIuNTYxLjEyMiAxLjUwNC43NTYgMy42MjUgMi4yNjMgNC42MjkgMi4zNTQgMS41NjkgMi4zNjcgMS44OTcgMyAwIC43NjgtMi4zMDMtLjE4Mi00LjQ2Mi0xLjMzMy02LjI0LS4xMjctLjE5Ni0uMzctLjI5My0uNTk2LS4yMzV6Ii8+PC9zdmc+"},{"id":"fish","name":"Fish","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzNCODhDMyIgZD0iTTMyLjE1MyAyNGMwLTEgMS41MjMtNi4yMTIgMy4wNDctNy43MzUgMS41MjItMS41MjMgMC0zLjE2Ni0xLjUyMy0zLjE2Ni0zLjQwNSAwLTkuMTM5IDYuOTAxLTkuMTM5IDEwLjkwMSAwIDUgNS43MzMgMTAuNDI0IDkuMTM5IDEwLjQyNCAxLjUyMyAwIDMuMDQ2LTEuNDA0IDEuNTIzLTIuOTI4QzMzLjY3NyAyOS45NzQgMzIuMTUzIDI2IDMyLjE1MyAyNHoiLz48cGF0aCBmaWxsPSIjM0I4OEMzIiBkPSJNOS4wMjEgMTQuMzg0YzAtMy4wNDYgMS40OTctNi4wOTMgMy4wMi02LjA5MyA0LjU2OSAwIDEzLjMyMiA0LjgyMyAxNC44NDUgMTIuNDM5IDEuNTI0IDcuNjE2LTE3Ljg2NS02LjM0Ni0xNy44NjUtNi4zNDZ6bTQuODU0IDE4LjI3OGMxLjUyMyAxLjUyMyA0LjU3IDMuMDQ3IDcuNjE3IDMuMDQ3IDMuMDQ2IDAtMy4xMTEtNC4xODktMS41MjMtNi4wOTIgMi4xOC0yLjYxNy02LjA5NCAzLjA0NS02LjA5NCAzLjA0NXoiLz48cGF0aCBkPSJNMi4wNzEgMjguNzI3Yy43NjEtMi4yODUuMTktMy45MzUtMS4xNDMtNS41ODQtMS4zMzMtMS42NTEgMy44NzItMS45MDQgNS41ODUuMzgxczUuNzEzIDYuMjgxIDIuMTU4IDYuMjJjLTMuNTUzLS4wNjUtNi42LTEuMDE3LTYuNi0xLjAxN3oiLz48cGF0aCBmaWxsPSIjNTVBQ0VFIiBkPSJNLjE2OCAyMy40ODhjLjk1OS44NzQgNy4yMjMgNC4zMDkgNy4xNjUgNS4xMzctLjA1OC44MjgtMi4yNzktLjA4OC0zLjEwNS0uMjc5LTEuNDg1LS4zNDItMS45MDUtLjU5OC0yLjMxNy0uNTI2LS44NC4zMjEtLjU1NCAxLjIwMS0uMjQyIDEuNzA0IDEuNDk4IDIuNjEgNy4yODYgNC42NjIgMTIuMTYgNC42NjIgOC40MTIgMCAxNi44MDItNy42MTUgMTYuODAyLTEwLjY2MiAwLTMuMDQ2LTkuMzQ1LTEwLjY2My0xNy43NTctMTAuNjYzQzQuNDgzIDEyLjg2LjE4IDE4LjkyMi4xNjggMjMuNDg4eiIvPjxwYXRoIGQ9Ik03IDE3YzEuMTA0IDAgMiAuODk0IDIgMiAwIDEuMTA1LS44OTYgMi0yIDItMS4xMDUgMC0yLS44OTYtMi0yIDAtMS4xMDYuODk1LTIgMi0yeiIvPjxwYXRoIGZpbGw9IiMyNjkiIGQ9Ik0xNS4wOCAyOS45OGMtLjE1NiAwLS4zMTQtLjAzNi0uNDYyLS4xMTMtLjQ5LS4yNTYtLjY3OS0uODYtLjQyMy0xLjM1IDEuNTg1LTMuMDM0IDIuMjE4LTUuNzY4LjE1NC05LjI0My0uMjgyLS40NzUtLjEyNi0xLjA4OC4zNDktMS4zNzEuNDc1LS4yODMgMS4wODgtLjEyNCAxLjM3MS4zNDkgMi42OTMgNC41MzUgMS40NiA4LjIwMi0uMTAyIDExLjE5MS0uMTc4LjM0Mi0uNTI3LjUzNy0uODg3LjUzN3oiLz48L3N2Zz4="},{"id":"parrot","name":"Parrot","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzY2NzU3RiIgZD0iTTE3LjUgMzVjLS4xMjggMC0uMjU2LS4wNDktLjM1NC0uMTQ2LS4xOTUtLjE5NS0uMTk1LS41MTIgMC0uNzA3TDE5IDMyLjI5M1YyOS41YzAtLjI3Ni4yMjQtLjUuNS0uNXMuNS4yMjQuNS41djMuMjA3bC0yLjE0NiAyLjE0NmMtLjA5OC4wOTgtLjIyNi4xNDctLjM1NC4xNDd6Ii8+PHBhdGggZmlsbD0iIzY2NzU3RiIgZD0iTTE5LjUgMzNoLTNjLS4yNzYgMC0uNS0uMjI0LS41LS41cy4yMjQtLjUuNS0uNWgzYy4yNzYgMCAuNS4yMjQuNS41cy0uMjI0LjUtLjUuNXptMyAyYy0uMTI4IDAtLjI1Ni0uMDQ5LS4zNTQtLjE0Ni0uMTk1LS4xOTUtLjE5NS0uNTEyIDAtLjcwN0wyNCAzMi4yOTNWMjkuNWMwLS4yNzYuMjI0LS41LjUtLjVzLjUuMjI0LjUuNXYzLjIwN2wtMi4xNDYgMi4xNDZjLS4wOTguMDk4LS4yMjYuMTQ3LS4zNTQuMTQ3eiIvPjxwYXRoIGZpbGw9IiM2Njc1N0YiIGQ9Ik0yNC41IDMzaC0zYy0uMjc2IDAtLjUtLjIyNC0uNS0uNXMuMjI0LS41LjUtLjVoM2MuMjc2IDAgLjUuMjI0LjUuNXMtLjIyNC41LS41LjV6Ii8+PHBhdGggZmlsbD0iI0Y0OTAwQyIgZD0iTTMuNTMgMTMuNzk4Yy44NDUuNDUyIDMuODEzLTEuNDExIDQuMzYtMy4zMDhTNi44NjkgOC4zNzQgNS4wMDggOS4yNSAyLjggMTMuNDA3IDMuNTMgMTMuNzk4eiIvPjxwYXRoIGZpbGw9IiNGRkFDMzMiIGQ9Ik02LjMyNSA0QzMuNzcgNSAyLjA0NyA3LjM3OCAyLjAzMSAxMC4wODhjLS4wMTYgMi42OTkgMS4yMTkgNC40MjMgMi41OTQgNC4wNDcuMzc2LS4xMDMtLjMwMy0xLjkyMi44NS00LjM3MS41Ny0xLjIwNyAxLjMwMy0xLjM1IDEuNjc1LTEuMzEzLjM3My4wMzYuNDQzLTQuOTQ3LS44MjUtNC40NTF6Ii8+PHBhdGggZmlsbD0iIzc3QjI1NSIgZD0iTTM0LjUyNSAzMS4zODRjLS4wMTQuNDk5LTEuOTE2LjgyMi01LjU5Mi0zLjU5OS0yLjkyNyAzLjA5LTcuMzc0IDMuMTgyLTExLjgyMSAxLjQyMi00Ljk5OS0xLjk3OS04LjM4My02LjkyNC03LjcwMS0xMy45NzYuMzgyLTMuOTU0LTUuMjI4LTMuNTg3LTUuMDgxLTguODk5QzQuNDQxIDIuMzM3IDcuODQzLjc5NyAxMC43MDQuODc2YzQuNzQuMTMxIDYuODIgNS4yOTMgOC4wNTIgNi41NjEgNi40OTQgNi42ODggMTUuODEgMjIuNDcgMTUuNzY5IDIzLjk0N3oiLz48cGF0aCBmaWxsPSIjRUE1OTZFIiBkPSJNMjguOTMyIDI3Ljc4NWMtMi45MjcgMy4wOS03LjM3NCAzLjE4Mi0xMS44MjEgMS40MjItNC45OTktMS45NzktOC4zODMtNi45MjQtNy43MDEtMTMuOTc2LjAzNiA0LjM0MyAxLjU1OSA3LjU4MiAyLjk0IDguNDE2LS41OC0yLjc5LjExNy03LjA2Mi43ODQtNy43NzkgMS41OTEgOS40MDIgMTAuMDIyIDE0Ljc4IDE1Ljc5OCAxMS45MTd6Ii8+PHBhdGggZmlsbD0iIzNCODhDMyIgZD0iTTEzLjEzNSAxNS44NjdzMS43MzcgNS43ODggNy4zMyA5LjM4NyA4LjQ2OCAyLjUzIDguNDY4IDIuNTMtMi45MzkgMy4zNjMtNy42NDcgMi4wODQtOS4zMjEtNS45OTctOC4xNTEtMTQuMDAxeiIvPjxwYXRoIGZpbGw9IiM1QzkxM0IiIGQ9Ik0xNi45MzggOS40MTdjLTIuNTA0LS41ODgtNi42NjYgNy4xMjMtMS4wMDkgMTMuMzkyIDcuNDM2IDguMjQxIDEzLjAwNCA0Ljk3NiAxMy4wMDQgNC45NzZTMjQuNzg1IDExLjI1OSAxNi45MzggOS40MTd6Ii8+PGNpcmNsZSBmaWxsPSIjMjkyRjMzIiBjeD0iOCIgY3k9IjYiIHI9IjEiLz48cGF0aCBmaWxsPSIjNUM5MTNCIiBkPSJNMTAuNzI0IDEzLjI1OWMtLjc5IDAtMS41MDktLjE4OS0xLjk3Ni0uNDUtLjI0OC0uMTM5LS4zMzYtLjQ1My0uMTk4LS43MDEuMTQtLjI0OC40NTQtLjMzNi43MDEtLjE5OC42NjUuMzczIDIuNDA2LjYzIDMuNjE0LS40MjMuMjEzLS4xODcuNTM5LS4xNjUuNzI2LjA1LjE4Ny4yMTQuMTY0LjU0LS4wNS43MjYtLjgzNi43MjktMS44NzcuOTk2LTIuODE3Ljk5NnoiLz48L3N2Zz4="},{"id":"owl","name":"Owl","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzY2MjExMyIgZD0iTTcuMzE3IDExYy01LjcyMyA5LjA4My45NTggMTggLjk1OCAxOHMyLjg3NC0uNDQyIDYuODc1LTUuMmM0LTQuNzU4LTcuODMzLTEyLjgtNy44MzMtMTIuOHptMjEuMzQyIDBjNS43MjMgOS4wODMtLjk1OCAxOC0uOTU4IDE4cy0yLjg3NC0uNDQyLTYuODc1LTUuMkMxNi44MjUgMTkuMDQyIDI4LjY1OSAxMSAyOC42NTkgMTF6Ii8+PHBhdGggZmlsbD0iI0ZGQUMzMyIgZD0iTTE1LjIwMyAzMS41NTdjLS4xMjMtLjIyOS0uMzE3LS4zODQtLjUzMS0uNDk2LTIuMDMyLTIuMTcyLS41ODktNC43MTctLjU4OS00LjcxNyAwLS43MDMgMS4yNzEtMi41NDQgMC0yLjU0NGwtMS4yNzIgMS4yNzJjLTEuMjcyIDEuMjcxLTEuMjcyIDUuMDg5LTEuMjcyIDUuMDg5SDguOTk1Yy0uNzAzIDAtMS4yNzIuNTY4LTEuMjcyIDEuMjcyIDAgLjcwMS41NjkgMS4yNzEgMS4yNzIgMS4yNzFoMS40MDhsLS4yODIuMTUzYy0uNjE4LjMzNC0uODQ4IDEuMTA1LS41MTQgMS43MjYuMzM0LjYxNiAxLjEwNi44NDggMS43MjQuNTE0bDMuMzU3LTEuODE2Yy42MTktLjMzNC44NDYtMS4xMDUuNTE1LTEuNzI0em01LjU5NiAwYy4xMjMtLjIyOS4zMTctLjM4NC41My0uNDk2IDIuMDMzLTIuMTcyLjU4OS00LjcxNy41ODktNC43MTcgMC0uNzAzLTEuMjcxLTIuNTQ0IDAtMi41NDRsMS4yNzIgMS4yNzJjMS4yNzMgMS4yNzEgMS4yNzMgNS4wODkgMS4yNzMgNS4wODloMi41NDRjLjcwNCAwIDEuMjcxLjU2OCAxLjI3MSAxLjI3MiAwIC43MDEtLjU2NiAxLjI3MS0xLjI3MSAxLjI3MWgtMS40MDhsLjI4MS4xNTNjLjYyLjMzNC44NDggMS4xMDUuNTE1IDEuNzI2LS4zMzYuNjE2LTEuMTA1Ljg0OC0xLjcyNi41MTRsLTMuMzU2LTEuODE2Yy0uNjE5LS4zMzQtLjg0Ny0xLjEwNS0uNTE0LTEuNzI0eiIvPjxwYXRoIGZpbGw9IiM2NjIxMTMiIGQ9Ik0yOC4yNzggMTEuMjkyYzIuODkxLTYuMDkyIDAtMTAuNTQyIDAtMTAuNTQycy01Ljc4MS45NTktNi43NDQgMi44NzVjLTEuMjE5IDIuNDI0IDYuNzQ0IDcuNjY3IDYuNzQ0IDcuNjY3eiIvPjxwYXRoIGZpbGw9IiM2NjIxMTMiIGQ9Ik0yOS41NjIgMTIuNzM4YzAgMTAuMjk3LTMuMTUyIDIwLjU5NS0xMS41NjIgMjAuNTk1LTguNDA5IDAtMTEuNTYzLTEwLjI5OC0xMS41NjMtMjAuNTk1QzYuNDM3IDIuNDQgMTEuNjE0IDIuMDgzIDE4IDIuMDgzYzYuMzg3IDAgMTEuNTYyLjM1NyAxMS41NjIgMTAuNjU1eiIvPjxwYXRoIGZpbGw9IiNDMTY5NEYiIGQ9Ik0yNy42NjYgMTcuNzM4YzAgMTAuMjk3LTcuNzc0IDE0LjU5NS05LjY2NiAxNC41OTVzLTkuNjY2LTQuMjk4LTkuNjY2LTE0LjU5NWMwLTEwLjI5OCAxOS4zMzItMTAuMjk4IDE5LjMzMiAweiIvPjxwYXRoIGZpbGw9IiM2NjIxMTMiIGQ9Ik03LjcyMiAxMS4yOTJDNC44MzEgNS4yIDcuNzIyLjc1IDcuNzIyLjc1czUuNzgyLjk1OSA2Ljc0NiAyLjg3NWMxLjIxOCAyLjQyNC02Ljc0NiA3LjY2Ny02Ljc0NiA3LjY2N3oiLz48cGF0aCBmaWxsPSIjQzE2OTRGIiBkPSJNMTQuOTI5IDQuMzczQzEwLjcwMiAyLjc4OSA3LjcyMi43NSA3LjcyMi43NXMtMi4wNzYgMy4yMjEtLjkyOCA3LjkyNmMuNDQ2IDIuMTM3IDEuOTQgNC4xOTUgMy45MDQgNC42NjIgMi42MzcuNjI3IDcuMzAyLS4wNDkgNy4zMDItMy45NjMgMC0yLjY5NS0xLjA3NC00LjI1Mi0zLjA3MS01LjAwMnptNi4xNDIgMEMyNS4yOTggMi43ODkgMjguMjc3Ljc1IDI4LjI3Ny43NXMyLjA3NiAzLjIyMS45MjggNy45MjZjLS40NDUgMi4xMzctMS45MzkgNC4xOTUtMy45MDIgNC42NjItMi42MzguNjI3LTcuMzAzLS4wNDktNy4zMDMtMy45NjMgMC0yLjY5NSAxLjA3NC00LjI1MiAzLjA3MS01LjAwMnoiLz48cGF0aCBmaWxsPSIjRkZEOTgzIiBkPSJNMTYuMDgzIDguNDE3YzAgMi4xMTctMS43MTYgMy44MzMtMy44MzMgMy44MzNzLTMuODMzLTEuNzE2LTMuODMzLTMuODMzIDEuNzE3LTMuODMzIDMuODMzLTMuODMzYzIuMTE3LS4wMDEgMy44MzMgMS43MTYgMy44MzMgMy44MzN6bTExLjUgMGMwIDIuMTE3LTEuNzE2IDMuODMzLTMuODMzIDMuODMzcy0zLjgzMy0xLjcxNi0zLjgzMy0zLjgzMyAxLjcxNi0zLjgzMyAzLjgzMy0zLjgzMyAzLjgzMyAxLjcxNiAzLjgzMyAzLjgzM3oiLz48cGF0aCBmaWxsPSIjMjkyRjMzIiBkPSJNMTQuMTY3IDguNDE3YzAgMS4wNTktLjg1OCAxLjkxNy0xLjkxNyAxLjkxN3MtMS45MTctLjg1OC0xLjkxNy0xLjkxN2MwLTEuMDU4Ljg1OC0xLjkxNyAxLjkxNy0xLjkxN3MxLjkxNy44NTggMS45MTcgMS45MTd6bTExLjUgMGMwIDEuMDU5LS44NTggMS45MTctMS45MTcgMS45MTdzLTEuOTE3LS44NTgtMS45MTctMS45MTdjMC0xLjA1OC44NTgtMS45MTcgMS45MTctMS45MTdzMS45MTcuODU4IDEuOTE3IDEuOTE3eiIvPjxwYXRoIGZpbGw9IiNGRkNDNEQiIGQ9Ik0yMC44NzUgMTIuNzI5YzAgMi4zODItMi44NzUgMy4zNTQtMi44NzUgMy4zNTRzLTIuODc1LS45NzMtMi44NzUtMy4zNTRTMTggOS4zNzUgMTggOS4zNzVzMi44NzUuOTcyIDIuODc1IDMuMzU0eiIvPjxwYXRoIGZpbGw9IiNGNDkwMEMiIGQ9Ik0yMC44NzUgMTIuNzI5YzAgMi4zODItMi44NzUgMy4zNTQtMi44NzUgMy4zNTRzLTIuODc1LS45NzMtMi44NzUtMy4zNTRDMTYuMzIzIDEzLjkyNyAxOCAxNC4xNjcgMTggMTQuMTY3czEuNjc3LS4yNCAyLjg3NS0xLjQzOHoiLz48L3N2Zz4="},{"id":"duck","name":"Duck","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iI0Q5OUU4MiIgZD0iTTEyLjc1IDE3Ljc1YzEuMjI2IDIuMTk1IDEuODU2LTEuMzYxIDkuMzEyLTIuNjI1czEzLjcyOSA0LjQ1NCAxMy44NTkgNS40MTNjLjEzMi45NTgtNC40NDcgOS40NjItOS40NjIgOS40NjJIMTAuNzVjLTQuMTQzIDAtNy4wMjItNy4yMjQtNC0xMS40MzggMCAwIDQuNS0zLjUgNi0uODEyeiIvPjxwYXRoIGZpbGw9IiNDMTY5NEYiIGQ9Ik0xMy4wMDggMTguMTM2QzguMDIgMjUuMDczIDYuOTY5IDMwIDEwLjc1IDMwYy00LjE0MyAwLTYuNTc4LTYuMTg4LTQuNDY4LTExLjAzMS40NjMtMS4wNjQgMS43NTgtMi40OTIgMS43NTgtMi40OTJsNC4xNzktLjAwOGMuMTYyLjMyLjU5OSAxLjM2NS43ODkgMS42Njd6Ii8+PHBhdGggZmlsbD0iI0UxRThFRCIgZD0iTTIwLjA2MiAyMi43NWM2LjY3Mi0yLjY4MiAxNS43MjktMy4xNzEgMTUuODU5LTIuMjEyLjEzMi45NTgtNC40NDcgOS40NjItOS40NjIgOS40NjJIMTEuODEzYy00LjE0MyAwIDEuMjMyLTQuNDI5IDguMjQ5LTcuMjV6Ii8+PHBhdGggZmlsbD0iIzI5MkYzMyIgZD0iTTI1LjM1OSAyMS4xMjVjNi0xLjMxMiAxMC40NjgtMS4yODIgMTAuNTYzLS41ODcuMDc5LjU3OC0xLjU1OSAzLjkwNy0zLjk3MyA2LjQ1NCAyLjIwNC0yLjgwNCAxLjQyLTYuMTEzLTYuNTktNS44Njd6Ii8+PHBhdGggZmlsbD0iIzNFNzIxRCIgZD0iTTcuMTI1IDYuMTI1YzEuNTYyLTQuOTM4IDEwLjQ0LTQuMTQzIDEwLjA2Mi42ODgtLjM3OCA0LjgyOS02LjQ1MyA3Ljg1OS00LjE3OSAxMS4zMjMtMS41ODYgMS4zOC01LjAxNi45MTMtNi43MjcuODMzLjcwMi0xLjM1MSAxLjM4MS0yLjYzMSAxLjgxMi0zLjQwNiAyLjkxNi01LjIzNS0yLjEzMS01Ljc2NC0uOTY4LTkuNDM4eiIvPjxwYXRoIGZpbGw9IiNGRkNDNEQiIGQ9Ik0xLjg5MyA5LjA0NWMuNTY4LTEuMS41NDkuMTA2IDMuMzUyLjE0MiAxLjU1NC4wMjEgMS40NjMtLjU2IDEuNjY0LTEuNjIxLjA0MS0uMjIzLjc3NiAxLjYxNiAyLjA2MSAxLjgwNyAzLjU1NC41MzEgMS44NzkgMS45NCAwIDIuMjYxLS45MDEuMTU0LTIuMDEuMzE4LTMuOTM4LjE1NS0yLjUxOS0uMjEyLTMuNzY4LTEuNTI4LTMuMTM5LTIuNzQ0eiIvPjxwYXRoIGZpbGw9IiNGNUY4RkEiIGQ9Ik0xMi41MDIgMTYuNjI1Yy4wNDQuNjI1LjUwNiAxLjUxMS41MDYgMS41MTEtMS4wMTYgMS40NzQtNS42NDMgMy4wMTctNy4zNTQgMi45My4wOTYtLjYyOC4yODMtMS4zNjIuNjI3LTIuMDk3IDEuODQ0LS40NzEgNC42NjEtMS4wNzEgNi4yMjEtMi4zNDR6Ii8+PHBhdGggZmlsbD0iIzI5MkYzMyIgZD0iTTExLjcwOCA2LjE1MWMwIC43MTYtLjU4IDEuMjk2LTEuMjk2IDEuMjk2cy0xLjI5NS0uNTgtMS4yOTUtMS4yOTZjMC0uNzE2LjU3OS0xLjI5NSAxLjI5NS0xLjI5NXMxLjI5Ni41OCAxLjI5NiAxLjI5NXoiLz48L3N2Zz4="},{"id":"butterfly","name":"Butterfly","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzFDNjM5OSIgZD0iTTIwLjAwNCAyMC4yNDNjLS40MjYgMC0uODU4LjAxLTEuMjk0LjAzMS0uNDM2IDEuMjY4LS40NjggMi43NDcgMCA1LjA5Ny4zMjggMS42NDYgMi42NTkgNi4yOTkgNC41ODQgNy45MzMuNjgzLjU4IDEuNjM4Ljg4NCAyLjY5Ljg4NCAyLjE0NCAwIDQuNjkxLTEuMjY1IDYuMTU3LTQuMDM0IDMuMDAxLTUuNjcxLTMuNDc0LTkuOTExLTEyLjEzNy05LjkxMXoiLz48cGF0aCBmaWxsPSIjMUM2Mzk5IiBkPSJNMzMuNjY2IDEuOTczYy0uMjA0IDAtLjQyNS4wMjEtLjY2My4wNjYtMy4xODIuNjAxLTkuMzAyIDUuMTI2LTE0LjI4NyAxMS43NzEgMCAwLS43ODkgNS4xNi0uNzg5IDYuMTk0IDAgLjMzNiAxLjI2NC41IDMuMDU4LjUgMy43MTcgMCA5LjcwOS0uNzA1IDExLjQyNC0yLjA0MSAxLjg5OC0xLjQ3OSAzLjY1LTkuODA0IDMuNDg4LTE0LjA3OS0uMDQ2LTEuMTc1LS42NjItMi40MTEtMi4yMzEtMi40MTF6Ii8+PHBhdGggZmlsbD0iIzU1QUNFRSIgZD0iTTI3LjA5OCAxMy45MzZsNi42MjktLjQzNnMtMS4wNTUgMy42MTktMy4xMDIgNC42NTYtNy43MTkgMS41LTcuNzE5IDEuNSAyLjMzLTQuMjYxIDMuMjg2LTUuMjljLjIzNy0uMjU2LjU1OS0uNDA4LjkwNi0uNDN6bS41Mi0xLjk1Mmw3LjUyNi04LjE1MXMuMDAyIDUuMzY1LTEuMjA2IDguNjM1YzAgMC01LjM4My4zNzktNS45MTQuMzkxLS43MDMuMDE2LS45NjktLjI2NS0uNDA2LS44NzV6bS02LjA2OCA3LjY3Mmw1LjUtOC41NDdjLjE4OC0uMjIuMjUzLS41Mi4xNzEtLjc5OGwtLjk2OC0zLjIzMy02LjcyMiA2LjYwOS0uODQ0IDYuMDMxIDIuODYzLS4wNjJ6TTI3Ljg2MiA4Ljg4Yy4xNzIuNDA2LjUxNi41LjkzOC4xMjVzNi4wNzQtNi4wOTQgNi02LjIxOGMwIDAtMi44MzItMS4xOTQtNy44IDMuNDYzIDAgMCAuNjkgMi4yMjQuODYyIDIuNjN6bS04LjkyNSAxMi4wOTlsNS4zNzMgNS4yMjhjLjIwMy4xNzguMjU1LjQ3My4xMjUuNzA5TDIyLjA2IDMxLjI1cy00LjE4Ny01LjQ3OS0zLjEyMy0xMC4yNzF6bTcuMjgyIDYuMzAxbDUuNTQ5Ljc0MXMtMS4wNTggMy44NDUtMy4zOTQgNC44NTRjLTMuOTA2IDEuNjg4LTUuMzEyLS42MjUtNS4zMTItLjYyNWwyLjM1Mi00LjU2MmMuMTUxLS4yOTguNDc3LS40NjMuODA1LS40MDh6bS01Ljk1LTYuNDI2bDUuMzc1IDQuOTU4Yy4wNzcuMDY2LjE2OS4xMS4yNjkuMTI5bDYuMTE5LjkwM3MtMS4yMTktMy4wMzEtNC40MjktNC41MzFjLTMuNzEtMS43MzMtNy4zMzQtMS40NTktNy4zMzQtMS40NTl6Ii8+PHBhdGggZmlsbD0iIzI5MkYzMyIgZD0iTTIwLjAwNCAyMC4yNDNjLS40MjYgMC0uODU4LjAxLTEuMjk0LjAzMS0uNDM2IDEuMjY4LS40NjggMi43NDcgMCA1LjA5Ny4zMjggMS42NDYgMi42NTkgNi4yOTkgNC41ODQgNy45MzMuNjgzLjU4IDEuNjM4Ljg4NCAyLjY5Ljg4NCAyLjE0NCAwIDQuNjkxLTEuMjY1IDYuMTU3LTQuMDM0IDMuMDAxLTUuNjcxLTMuNDc0LTkuOTExLTEyLjEzNy05LjkxMXptMTAuNTM3IDkuMzI2Yy0xLjMxNiAyLjQ4Ni0zLjA1IDMuNDczLTQuNTU4IDMuNDczLS43NjcgMC0xLjcwNC0uMzEzLTIuMTUtLjY5MS0xLjY5NS0xLjQzOS0zLjQzNy00LjU4LTQuMjUtNy4yMjQtLjQ2NS0xLjUxMy0uMzU0LTQuMDIyLS4zNTQtNC4wMjJsLjY2Ny0uMDIxYzUuMTY4IDAgOS4yNDkgMi4wNTggMTAuNzI2IDQuNTEyLjcxNCAxLjE4Ni42ODcgMi41MjMtLjA4MSAzLjk3M3oiLz48cGF0aCBmaWxsPSIjMjkyRjMzIiBkPSJNMzMuNjY2IDMuMjIzYy4yMzEgMCAuOTM1IDAgLjk4MSAxLjIwOC4xMDIgMi42ODEtLjU5NCA2LjA2MS0xLjM5NyA4Ljg4Mi0uNTQxIDEuOTAxLTEuNTg2IDMuMjkyLTIuMDk0IDMuNjg3LS41Ni40MzYtMS44NjMgMS4yMzgtMy43MTkgMS41NjMtMi4wMy4zNTUtNC4yMDcuODMzLTYuNDU2LjgzMy0uODI3IDAtMS40MzMuMDE5LTEuNzk0LS4wMjEuMTMxLTEuMjE4LjQ4OS0zLjU1MS43MTctNS4wNjQgMy43NjgtNC45NCA5LjcxMS0xMC4zNjEgMTMuMzMxLTExLjA0NC4xNTUtLjAyOS4zLS4wNDQuNDMxLS4wNDRtMC0xLjI1Yy0uMjA0IDAtLjQyNS4wMjEtLjY2My4wNjYtMy4xODIuNjAxLTkuMzAyIDUuMTI2LTE0LjI4NyAxMS43NzEgMCAwLS43ODkgNS4xNi0uNzg5IDYuMTk0IDAgLjMzNiAxLjI2NC41IDMuMDU4LjUgMy43MTcgMCA5LjcwOS0uNzA1IDExLjQyNC0yLjA0MSAxLjg5OC0xLjQ3OSAzLjY1LTkuODA0IDMuNDg4LTE0LjA3OS0uMDQ2LTEuMTc1LS42NjItMi40MTEtMi4yMzEtMi40MTF6Ii8+PHBhdGggZmlsbD0iIzFDNjM5OSIgZD0iTTMuOTAyIDMwLjE1NGMxLjQ2NiAyLjc2OSA0LjAxMiA0LjAzNCA2LjE1NyA0LjAzNCAxLjA1MiAwIDIuMDA3LS4zMDQgMi42OS0uODg0IDEuOTI1LTEuNjMzIDQuMjU2LTYuMjg2IDQuNTg0LTcuOTMzLjQ2OC0yLjM1LjQzNi0zLjgyOCAwLTUuMDk3LS40MzYtLjAyMS0uODY4LS4wMzEtMS4yOTQtLjAzMS04LjY2NSAwLTE1LjEzOSA0LjI0LTEyLjEzNyA5LjkxMXoiLz48cGF0aCBmaWxsPSIjMUM2Mzk5IiBkPSJNMi4zNzYgMS45NzNDLjgwNyAxLjk3My4xOSAzLjIwOS4xNDYgNC4zODNjLS4xNjIgNC4yNzUgMS41OSAxMi42MDEgMy40ODggMTQuMDc5IDEuNzE1IDEuMzM2IDcuNzA2IDIuMDQxIDExLjQyNCAyLjA0MSAxLjc5NCAwIDMuMDU4LS4xNjQgMy4wNTgtLjUgMC0xLjAzMy0uNzg5LTYuMTk0LS43ODktNi4xOTRDMTIuMzQxIDcuMTY1IDYuMjIgMi42NCAzLjAzOSAyLjAzOWMtLjIzOC0uMDQ1LS40NTktLjA2Ni0uNjYzLS4wNjZ6Ii8+PHBhdGggZmlsbD0iIzU1QUNFRSIgZD0iTTguOTQzIDEzLjkzNkwyLjMxNSAxMy41czEuMDU1IDMuNjE5IDMuMTAyIDQuNjU2IDcuNzE5IDEuNSA3LjcxOSAxLjUtMi4zMy00LjI2MS0zLjI4Ni01LjI5Yy0uMjM3LS4yNTYtLjU1OS0uNDA4LS45MDctLjQzem0tLjUxOS0xLjk1MkwuODk4IDMuODMzcy0uMDAyIDUuMzY1IDEuMjA2IDguNjM1YzAgMCA1LjM4My4zNzkgNS45MTQuMzkxLjcwMy4wMTYuOTY5LS4yNjUuNDA2LS44NzV6bTYuMDY4IDcuNjcybC01LjUtOC41NDdjLS4xODgtLjIyLS4yNTMtLjUyLS4xNzEtLjc5OGwuOTY4LTMuMjMzIDYuNzIyIDYuNjA5Ljg0NCA2LjAzMS0yLjg2My0uMDYyek04LjE3OSA4Ljg4Yy0uMTcyLjQwNi0uNTE2LjUtLjkzOC4xMjVzLTYuMDc0LTYuMDk0LTYtNi4yMThjMCAwIDIuODMyLTEuMTk0IDcuOCAzLjQ2My4wMDEgMC0uNjkgMi4yMjQtLjg2MiAyLjYzem04LjkyNiAxMi4wOTlsLTUuMzczIDUuMjI4Yy0uMjAzLjE3OC0uMjU1LjQ3My0uMTI1LjcwOWwyLjM3NSA0LjMzM2MtLjAwMS4wMDEgNC4xODctNS40NzggMy4xMjMtMTAuMjd6TTkuODIyIDI3LjI4bC01LjU0OS43NDFzMS4wNTggMy44NDUgMy4zOTQgNC44NTRjMy45MDYgMS42ODggNS4zMTItLjYyNSA1LjMxMi0uNjI1bC0yLjM1Mi00LjU2MmMtLjE1LS4yOTgtLjQ3Ni0uNDYzLS44MDUtLjQwOHptNS45NTEtNi40MjZsLTUuMzc1IDQuOTU4Yy0uMDc3LjA2Ni0uMTY5LjExLS4yNjkuMTI5bC02LjExOS45MDNzMS4yMTktMy4wMzEgNC40MjktNC41MzFjMy43MDktMS43MzMgNy4zMzQtMS40NTkgNy4zMzQtMS40NTl6Ii8+PHBhdGggZmlsbD0iIzI5MkYzMyIgZD0iTTMuOTAyIDMwLjE1NGMxLjQ2NiAyLjc2OSA0LjAxMiA0LjAzNCA2LjE1NyA0LjAzNCAxLjA1MiAwIDIuMDA3LS4zMDQgMi42OS0uODg0IDEuOTI1LTEuNjMzIDQuMjU2LTYuMjg2IDQuNTg0LTcuOTMzLjQ2OC0yLjM1LjQzNi0zLjgyOCAwLTUuMDk3LS40MzYtLjAyMS0uODY4LS4wMzEtMS4yOTQtLjAzMS04LjY2NSAwLTE1LjEzOSA0LjI0LTEyLjEzNyA5LjkxMXptMS41MTgtNC41NTljMS40NzctMi40NTQgNS41NTgtNC41MTIgMTAuNzI2LTQuNTEybC42NjcuMDIxcy4xMTEgMi41MS0uMzU0IDQuMDIyYy0uODEzIDIuNjQ0LTIuNTU1IDUuNzg1LTQuMjUgNy4yMjQtLjQ0Ni4zNzktMS4zODMuNjkxLTIuMTUuNjkxLTEuNTA4IDAtMy4yNDItLjk4Ni00LjU1OC0zLjQ3My0uNzY4LTEuNDQ5LS43OTUtMi43ODYtLjA4MS0zLjk3M3oiLz48cGF0aCBmaWxsPSIjMjkyRjMzIiBkPSJNMi4zNzYgMy4yMjNjLjEzMSAwIC4yNzYuMDE1LjQzMS4wNDQgMy42MTkuNjgzIDkuNTYzIDYuMTA0IDEzLjMzMSAxMS4wNDQuMjI4IDEuNTEzLjU4NiAzLjg0Ni43MTcgNS4wNjQtLjM2MS4wNC0uOTY3LjAyMS0xLjc5NC4wMjEtMi4yNDkgMC00LjQyNi0uNDc4LTYuNDU2LS44MzMtMS44NTYtLjMyNS0zLjE1OS0xLjEyNy0zLjcxOS0xLjU2My0uNTA4LS4zOTYtMS41NTMtMS43ODYtMi4wOTQtMy42ODctLjgwMy0yLjgyMS0xLjQ5OS02LjIwMS0xLjM5Ny04Ljg4Mi4wNDYtMS4yMDguNzQ5LTEuMjA4Ljk4MS0xLjIwOG0wLTEuMjVDLjgwNyAxLjk3My4xOSAzLjIwOS4xNDYgNC4zODNjLS4xNjIgNC4yNzUgMS41OSAxMi42MDEgMy40ODggMTQuMDc5IDEuNzE1IDEuMzM2IDcuNzA2IDIuMDQxIDExLjQyNCAyLjA0MSAxLjc5NCAwIDMuMDU4LS4xNjQgMy4wNTgtLjUgMC0xLjAzMy0uNzg5LTYuMTk0LS43ODktNi4xOTRDMTIuMzQxIDcuMTY1IDYuMjIgMi42NCAzLjAzOSAyLjAzOWMtLjIzOC0uMDQ1LS40NTktLjA2Ni0uNjYzLS4wNjZ6Ii8+PHBhdGggZmlsbD0iIzI5MkYzMyIgZD0iTTIxLjg4NyA0Ljc2MmMtLjI1LS4xMzgtLjU2My0uMDQ3LS43MDEuMjAzbC0yLjc0IDQuOThjLS4wMTguMDMzLS4wMjIuMDY4LS4wMzIuMTAyLS4xMjctLjAwNy0uMjQ0LS4wMTgtLjM5My0uMDE4LS4xNDggMC0uMjY2LjAxLS4zOTIuMDE4LS4wMS0uMDM0LS4wMTQtLjA2OS0uMDMyLS4xMDJsLTIuNzQtNC45OGMtLjEzOC0uMjUtLjQ1Mi0uMzQxLS43MDItLjIwMy0uMjUuMTM3LS4zNDEuNDUxLS4yMDMuNzAxbDIuNjU1IDQuODI2Yy0xLjE3OS43ODQgMS4xNSAzLjQzOC4zODEgOS4yMDQtMS4wMzMgNy43NSAxLjAzMyA5LjgxNyAxLjAzMyA5LjgxN3MyLjA2Ny0yLjA2NyAxLjAzMy05LjgxN2MtLjc2OS01Ljc2NiAxLjU2LTguNDIuMzgxLTkuMjA0bDIuNjU2LTQuODI2Yy4xMzctLjI1LjA0Ni0uNTY0LS4yMDQtLjcwMXoiLz48L3N2Zz4="},{"id":"bee","name":"Bee","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iIzMxMzczRCIgZD0iTTI3LjgxNiAyMy40NjRjLjI5OS0xLjE0OC40NjUtMi4zMTguNDY1LTMuNDY0IDAtNC4xNjEtMi4xMjItNi43NzktNS4yNTgtOC4wMzUuNDE3LTEuMDA4LjY2NS0yLjEwOC42NjUtMy4yIDAtMS41ODEtLjQ5NS0yLjQ5OC0xLjMxNS0zLjAzMiAxLjA5MS0uNDgyIDIuNTE3LTEuNSAzLjAyNy0yLjAxMS43ODEtLjc4MS45NC0xLjg4OS4zNTQtMi40NzUtLjU4Ni0uNTg2LTEuNjkzLS40MjgtMi40NzUuMzU0LS42MTEuNjExLTEuOTQ4IDIuNTMtMi4yMjMgMy42MTlDMjAuMTcyIDUuMDI1IDE5LjEyNiA1IDE4IDVjLTEuMTI1IDAtMi4xNzIuMDI1LTMuMDU1LjIxOS0uMjc1LTEuMDg5LTEuNjEyLTMuMDA3LTIuMjIzLTMuNjE5LS43ODEtLjc4MS0xLjg4OS0uOTQtMi40NzUtLjM1NC0uNTg1LjU4Ny0uNDI3IDEuNjk0LjM1NCAyLjQ3Ni41MTEuNTExIDEuOTM3IDEuNTI5IDMuMDI3IDIuMDExLS44MjEuNTMzLTEuMzE2IDEuNDUxLTEuMzE2IDMuMDMyIDAgMS4wOTMuMjQ4IDIuMTkyLjY2NSAzLjJDOS44NDEgMTMuMjIxIDcuNzE5IDE1LjgzOSA3LjcxOSAyMGMwIDEuMTQ2LjE2NyAyLjMxNy40NjUgMy40NjR2LjAyM2wuMDA2LS4wMDNjMS4yMDkgNC42MjEgNC42NDMgOC44NDcgOC44MTIgOS40NEwxNyAzM2MwIDEuNjU3LjQ0OCAzIDEgMyAuNTUzIDAgMS0xLjM0MyAxLTMgMC0uMDI2LS4wMDItLjA0OS0uMDAzLS4wNzUgNC4xNjktLjU5MyA3LjYwNC00LjgxOSA4LjgxMy05LjQ0bC4wMDYuMDAzdi0uMDI0eiIvPjxwYXRoIGQ9Ik0xNC42MjQgMTloNi43NTJjLTEuNDYyLTEuNDI0LTIuNjE1LTIuODgxLTMuMTA2LTRoLS41NGMtLjQ5MSAxLjExOS0xLjY0NCAyLjU3Ni0zLjEwNiA0em0tNS4zNzggNGMtLjM2MS4xODctLjcxNS4zNDktMS4wNjIuNDg4LjMyIDEuMjE5Ljc5OSAyLjQwNyAxLjQwMSAzLjUxMmgxNi44M2MuNjAyLTEuMTA1IDEuMDgyLTIuMjkzIDEuNDAxLTMuNTEyLS4zNDctLjEzOS0uNzAxLS4zMDEtMS4wNjMtLjQ4OEg5LjI0NnptMy41OTMgOGMxLjUxOCAxLjIzNCAzLjI3OCAyIDUuMTYxIDIgMS44ODQgMCAzLjY0My0uNzY2IDUuMTYyLTJIMTIuODM5eiIgZmlsbD0iI0ZGQ0M0RCIvPjxwYXRoIGZpbGw9IiNDQ0Q2REQiIGQ9Ik0xOCAxMy41MDVjMCAyLjY0Ny03Ljg1OCA4LjU4NC0xMiA4LjU4NHMtNi0yLjQ0My02LTUuMDljMC0yLjY0NiAxLjg1OC00LjQ5NSA2LTQuNDk1IDQuMTQzLjAwMSAxMi0xLjY0NCAxMiAxLjAwMXptMCAwYzAgMi42NDcgNy44NTcgOC41ODQgMTIgOC41ODRzNi0yLjQ0MyA2LTUuMDljMC0yLjY0Ni0xLjg1Ny00LjQ5NS02LTQuNDk1cy0xMi0xLjY0NC0xMiAxLjAwMXoiLz48cGF0aCBmaWxsPSIjOTlBQUI1IiBkPSJNMiAxOWMtLjU1MiAwLTEtLjQ0Ny0xLTEgMC0uNTUxLjQ0Ni0uOTk5Ljk5OC0xIC4wNDggMCA0Ljk0OS0uMDcgMTMuNTk2LTMuOTE0LjUwNS0uMjI3IDEuMDk2LjAwMiAxLjMyLjUwNy4yMjUuNTA1LS4wMDMgMS4wOTYtLjUwNyAxLjMyQzcuMzE3IDE4Ljk1MyAyLjIxMyAxOSAyIDE5em0zMiAwYy0uMjEzIDAtNS4zMTYtLjA0Ny0xNC40MDYtNC4wODYtLjUwNS0uMjI0LS43MzEtLjgxNS0uNTA4LTEuMzIuMjI1LS41MDQuODE3LS43MzIgMS4zMi0uNTA3QzI5LjA1NCAxNi45MyAzMy45NTQgMTcgMzQuMDAzIDE3Yy41NTEuMDAzLjk5Ny40NTIuOTk2IDEuMDAzLS4wMDIuNTUxLS40NDguOTk3LS45OTkuOTk3eiIvPjwvc3ZnPg=="},{"id":"otter","name":"Otter","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iI0E3OEU4MSIgZD0iTTIuMzgxIDguNjcxYy0xLjU3MyAwLTIuMzU5Ljc4Ni0xLjU3MyAxLjU3MyAxLjU3MyAxLjU3MyAzLjE0NSAxLjU3MyAzLjkzMS43ODZMMi4zODEgOC42NzF6bTYuMjktNi4yOWMwLTEuNTczLjc4Ni0yLjM1OSAxLjU3My0xLjU3MyAxLjU3MyAxLjU3MyAxLjU3MyAzLjE0NS43ODYgMy45MzFMOC42NzEgMi4zODF6bS00LjcxNyA5LjQzNXM4LjU0NyAxNC40MzMgMTQuOTM5IDE2LjUxMmMzLjM0NCAxLjA4NyA1LjY5Mi41OTkgNy44NjMtMS41NzNzMi40MDYtNC40NDcgMS41NzMtNy44NjNDMjYuOTM3IDEzLjE4OCAxMS44MTYgMy45NTQgMTEuODE2IDMuOTU0bC03Ljg2MiA3Ljg2MnoiLz48cGF0aCBmaWxsPSIjQTc4RTgxIiBkPSJNMTYuMTI5IDI2Ljg1MmM0LjIzMSA1LjM2IDguNzkzIDcuODA3IDEwLjQ2NSA2LjUxOSAxLjYyNC0xLjI1LS4zMjQtMi41NzgtMi4xNzQtNi45NTQtMS45MzYtNC41OC0xMC41MjYtMi4zOTctOC4yOTEuNDM1ek0yNi44NSAxNi4wN2M1LjM2IDQuMjMxIDcuODAzIDguODU4IDYuNTE2IDEwLjUzLTEuMjUgMS42MjQtMi41NzgtLjMyNC02Ljk1NC0yLjE3NC00LjU4MS0xLjkzNi0yLjM5NC0xMC41OTEuNDM4LTguMzU2eiIvPjxwYXRoIGZpbGw9IiM4NDY2NTkiIGQ9Ik0xNy4wMDggMjEuNTY0Yy42OTktMS4yODctLjkxNC0zLjM2My0yLjUwNC0zLjMxNC0xLjE3Mi4wMzYtMy42MTcgMS45MzQtNS44ODMtLjc0Ni0uMjA5LjIwOS0uMzA0LjQ5Ni0uMzExLjgyOSAxLjE1OCAxLjU3NyAyLjQ3MiAzLjI0MiAzLjg0OCA0Ljc2NSAxLjY1Ni40NzkgMy45MTMuMTkyIDQuODUtMS41MzR6bTEuMjQyLTcuMDZjLS4wNDkgMS41ODkgMi4wMjggMy4yMDMgMy4zMTQgMi41MDQgMS43MTItLjkzIDIuMDA3LTMuMTU5IDEuNTQ0LTQuODEtMS41NDUtMS4zNzItMy4yNDYtMi43MDMtNC44NTEtMy44ODItLjMuMDItLjU2LjExMy0uNzUzLjMwNiAyLjY3OSAyLjI2NS43ODIgNC43MS43NDYgNS44ODJ6Ii8+PHBhdGggZmlsbD0iI0NBQjhBQyIgZD0iTTEzLjM0MSAxNi44OTVjMS41ODktLjA0OSAzLjIwMyAyLjAyOCAyLjUwNCAzLjMxNC0xLjEyIDIuMDYxLTQuMTM1IDIuMDg2LTUuNzQgMS4xODMtMS43OS0xLjAwNy0zLjczMi00LjE1Ny0yLjY0Ni01LjI0MyAyLjI2NSAyLjY4IDQuNzA5Ljc4MyA1Ljg4Mi43NDZ6bTMuNTUzLTMuNTUzYy0uMDQ5IDEuNTg5IDIuMDI4IDMuMjAzIDMuMzE0IDIuNTA0IDIuMDYxLTEuMTIgMi4wODYtNC4xMzUgMS4xODMtNS43NC0xLjAwNy0xLjc5LTQuMTU3LTMuNzMyLTUuMjQzLTIuNjQ2IDIuNjc5IDIuMjY1Ljc4MiA0LjcxLjc0NiA1Ljg4MnoiLz48cGF0aCBmaWxsPSIjQTc4RTgxIiBkPSJNMjcuNTQyIDI0LjM5N2MzLjQ3NCAzLjQ3NCA4LjczMSAxMC4xMzkgNy44NjMgMTEuMDA4LS44NjguODY4LTcuNTM0LTQuMzg5LTExLjAwOC03Ljg2M3MtNC4wMTQtNS40MjItMy4xNDUtNi4yOWMuODY4LS44NjkgMi44MTYtLjMyOSA2LjI5IDMuMTQ1ek0xMi42MDMgMy4xNjdjMi4xNzEgMi4xNzEgMS41NTQgNC43MzYtMS41NzMgNy44NjNzLTUuNjkyIDMuNzQ0LTcuODYzIDEuNTczLTIuMzQtNS41MjMuNzg3LTguNjQ5IDYuNDc3LTIuOTU4IDguNjQ5LS43ODd6Ii8+PHBhdGggZmlsbD0iI0NBQjhBQyIgZD0iTTEzLjczOCA0LjMwM2MxLjIyMyAxLjIyMyAxLjk5MSA1LjE3My0xLjEzNiA4LjNzLTcuMDc2IDIuMzU5LTguMyAxLjEzNmMtMS45My0xLjkzIDEuMjIzLTUuMDY3IDIuNzk2LTYuNjRzNC43MS00LjcyNiA2LjY0LTIuNzk2eiIvPjxwYXRoIGZpbGw9IiMyOTJGMzMiIGQ9Ik05LjQ1NyA2LjMxMmMuODY4Ljg2OC44NjggMi4yNzcgMCAzLjE0NXMtMi4yNzcuODY4LTMuMTQ1IDAtLjA4Mi0xLjQ5Ljc4Ny0yLjM1OCAxLjQ5LTEuNjU1IDIuMzU4LS43ODd6Ii8+PGNpcmNsZSBmaWxsPSIjMjkyRjMzIiBjeD0iNC43NCIgY3k9IjkuNDU3IiByPSIxLjExMiIvPjxjaXJjbGUgZmlsbD0iIzI5MkYzMyIgY3g9IjkuNDU3IiBjeT0iNC43NCIgcj0iMS4xMTIiLz48cGF0aCBmaWxsPSIjQTc4RTgxIiBkPSJNMTAuNjU1IDEwLjQwMWMtLjQyNiAwLS44Mi0uMTAxLTEuMTMyLS4zMDgtLjE4OS0uMTI1LS4yNDEtLjM4LS4xMTYtLjU3LjEyNS0uMTkuMzgtLjI0Mi41Ny0uMTE2LjQ1Mi4yOTkgMS4zMzkuMTg4IDIuMDE5LS4yNTMuMjc2LS4xNzkuOTA2LS42NzQuNzg1LTEuMzk5LS4wMzctLjIyNC4xMTQtLjQzNi4zMzgtLjQ3My4yMjUtLjAzNi40MzYuMTE0LjQ3My4zMzguMTM5LjgzNi0uMjkxIDEuNjY4LTEuMTUgMi4yMjQtLjU2NS4zNjgtMS4yMDUuNTU3LTEuNzg3LjU1N3oiLz48cGF0aCBmaWxsPSIjQTc4RTgxIiBkPSJNNy45MzEgMTMuNjE5Yy0uMTAzIDAtLjIwNy0uMDA5LS4zMS0uMDI2LS4yMjQtLjAzOC0uMzc2LS4yNDktLjMzOC0uNDczLjAzOC0uMjI0LjI1MS0uMzc1LjQ3My0uMzM4LjcyMi4xMjEgMS4yMi0uNTA5IDEuMzk5LS43ODYuNDQxLS42ODEuNTUzLTEuNTY4LjI1My0yLjAxOS0uMTI1LS4xODktLjA3NC0uNDQ0LjExNi0uNTcuMTg5LS4xMjYuNDQ1LS4wNzQuNTcuMTE2LjQ4OS43MzkuMzg3IDEuOTM5LS4yNDkgMi45Mi0uNDg4Ljc1My0xLjE4NyAxLjE3Ni0xLjkxNCAxLjE3NnoiLz48cGF0aCBmaWxsPSIjODQ2NjU5IiBkPSJNMjUuNjM1IDI4LjkwNGMtMS4wMjEtMS42MzQtMS41MDEtMy41NjMtLjg5OC00LjE2Ni42MTMtLjYxMyAyLjA3My0uNzQ1IDQuMTg2Ljg3OC0xLjM0OC0xLjI4Ni0zLjc1Ny0yLjY5NS00LjE4Ni01LjA0NC4xMjMgMi4xNjQtLjQxOSA0LjYyNS00LjEyNSA0LjA0MyAyLjA4Mi42MTQgNS4wMjMgNC4yODkgNS4wMjMgNC4yODl6Ii8+PGcgZmlsbD0iIzY3NzU3RiI+PHBhdGggZD0iTTIuOTI4IDE1LjczYy0uMDI4IDAtLjA1Ny0uMDAyLS4wODYtLjAwOC0uMjY0LS4wNDctLjQ0LS4zLS4zOTMtLjU2NC40MDctMi4yNjkgMS43OTMtMy44OTEgMy43MDctNC4zMzguMjYxLS4wNi41MjMuMTAyLjU4NC4zNjMuMDYxLjI2Mi0uMTAxLjUyMy0uMzYzLjU4NC0xLjUyNC4zNTYtMi42MzQgMS42ODktMi45NzEgMy41NjQtLjA0Mi4yMzMtLjI0Ni4zOTktLjQ3OC4zOTl6Ii8+PHBhdGggZD0iTTUuMDcyIDE1Ljk3NGMtLjI1MyAwLS40NjYtLjE5NS0uNDg0LS40NTEtLjA3OS0xLjA3OC40OTMtMi40OTggMS41ODYtMy4wMDguMjQ0LS4xMTMuNTMzLS4wMDkuNjQ2LjIzNS4xMTMuMjQzLjAwOS41MzMtLjIzNS42NDYtLjY3MS4zMTMtMS4wOCAxLjMzNS0xLjAyOCAyLjA1Ni4wMi4yNjgtLjE4MS41MDEtLjQ0OS41Mi0uMDEzLjAwMi0uMDI0LjAwMi0uMDM2LjAwMnptNi4yMDgtOS4yMDljLS4wMzcgMC0uMDc0LS4wMDQtLjExMS0uMDEzLS4yNjItLjA2MS0uNDI0LS4zMjMtLjM2My0uNTg0LjQ0OC0xLjkxNCAyLjA3LTMuMjk5IDQuMzM4LTMuNzA3LjI2NC0uMDQ3LjUxNy4xMjkuNTY0LjM5My4wNDcuMjY0LS4xMjguNTE3LS4zOTMuNTY0LTEuODc1LjMzNy0zLjIwNyAxLjQ0Ny0zLjU2NCAyLjk3MS0uMDUuMjI1LS4yNS4zNzYtLjQ3MS4zNzZ6Ii8+PHBhdGggZD0iTTEyLjk0NCA2Ljg3N2MtLjA2OSAwLS4xMzktLjAxNS0uMjA1LS4wNDYtLjI0NC0uMTEzLS4zNDgtLjQwMy0uMjM1LS42NDYuNTEtMS4wOTMgMS45MTktMS42NjQgMy4wMDgtMS41ODYuMjY4LjAxOS40NjkuMjUzLjQ0OS41Mi0uMDE5LjI2Ny0uMjQ4LjQ2OC0uNTIuNDQ5LS43MTItLjA0OC0xLjc0Mi4zNTctMi4wNTYgMS4wMjgtLjA4My4xNzctLjI1OC4yODEtLjQ0MS4yODF6Ii8+PC9nPjwvc3ZnPg=="},{"id":"hamster","name":"Hamster","image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiI+PGNpcmNsZSBmaWxsPSIjRkZDQzREIiBjeD0iOC41IiBjeT0iOS41IiByPSI4LjUiLz48Y2lyY2xlIGZpbGw9IiNGRkNDNEQiIGN4PSIyNy41IiBjeT0iOS41IiByPSI4LjUiLz48cGF0aCBmaWxsPSIjRUE1OTZFIiBkPSJNMTMuOTEyIDUuODU0Yy0xLjI2NC0xLjYyMS0zLjIyOS0yLjY2Ny01LjQ0My0yLjY2Ny0zLjgxMyAwLTYuOTA2IDMuMDkzLTYuOTA2IDYuOTA2IDAgMi43NzMgMS42MzggNS4xNTcgMy45OTYgNi4yNTYuNzA5LTQuMTk1IDMuOTgzLTguNjcyIDguMzUzLTEwLjQ5NXptMTMuNjE5LTIuNjY2Yy0yLjIxNCAwLTQuMTggMS4wNDYtNS40NDMgMi42NjcgNC4zNjkgMS44MjMgNy42NDMgNi4zIDguMzU0IDEwLjQ5NiAyLjM1Ny0xLjA5OSAzLjk5Ni0zLjQ4MyAzLjk5Ni02LjI1NiAwLTMuODE1LTMuMDkzLTYuOTA3LTYuOTA3LTYuOTA3eiIvPjxwYXRoIGZpbGw9IiNGRkU4QjYiIGQ9Ik0zNCAyMi41OTNjLTItMTAuMDQ1LTExLjMzMy02LjUtMTYtNi41cy0xNC0zLjU0Ni0xNiA2LjVjLTEuMjk1IDYuNTA0IDMuNzk0IDkuODc5IDkuMDMyIDExLjM4N0MxMi42ODIgMzUuMjEyIDE1LjE5IDM2IDE4IDM2YzIuODEgMCA1LjMxOC0uNzg4IDYuOTY5LTIuMDIxIDUuMjM3LTEuNTA4IDEwLjMyNi00Ljg4MiA5LjAzMS0xMS4zODZ6Ii8+PHBhdGggZmlsbD0iI0ZGQ0M0RCIgZD0iTTMwLjYgMThjMCAxMS01LjY0MSA2LTEyLjYgNlM1LjQgMjkgNS40IDE4YzAtNS43OTkgNS42NDEtMTMgMTIuNi0xM3MxMi42IDcuMjAxIDEyLjYgMTN6Ii8+PHBhdGggZmlsbD0iI0VBNTk2RSIgZD0iTTIwLjkwNSAyNy45NTZjMCAxLjYwNC0yLjAxMiAzLjM1Mi0yLjkwNSAzLjM1Mi0uODk0IDAtMi45MDUtMS43NDgtMi45MDUtMy4zNTJDMTUuMDk1IDI2LjM1MSAxNi44ODIgMjYgMTggMjZjMS4xMTcgMCAyLjkwNS4zNTEgMi45MDUgMS45NTZ6Ii8+PHBhdGggZmlsbD0iI0MxNjk0RiIgZD0iTTM1LjUxNSAzMC4zMDNjLTUuMjQ1LTMuMTQ2LTEyLjM1NS0yLjE3NS0xMi42NTYtMi4xMzMtLjAxNC4wMDItLjAyMy4wMTEtLjAzNy4wMTMtLjA4MS4wMTUtLjE1My4wNDgtLjIyOC4wODEtLjA0Ni4wMjEtLjA5My4wMzUtLjEzNC4wNjItLjA2MS4wMzktLjEwNy4wOTItLjE1OC4xNDQtLjA0MS4wNDEtLjA4NC4wNzYtLjExNy4xMjMtLjAzNi4wNTItLjA1Ni4xMTEtLjA4Mi4xNy0uMDI3LjA2Mi0uMDU4LjEyMS0uMDcxLjE4OS0uMDA0LjAxNi0uMDE1LjAyOC0uMDE4LjA0NS0uMDA5LjA1NS4wMDYuMTA1LjAwNi4xNTktLjAwMS4wNDktLjAxNi4wOTUtLjAwOS4xNDYuMDAyLjAxNi4wMTIuMDI3LjAxNS4wNDIuMDEzLjA2OS4wNDEuMTMuMDY3LjE5My4wMjQuMDYuMDQ0LjEyLjA3OS4xNzMuMDI4LjA0NC4wNjcuMDc2LjEwMS4xMTUuMDUzLjA1OC4xMDQuMTE0LjE2OC4xNTguMDM4LjAyNi4wODMuMDQxLjEyNS4wNjIuMDc0LjAzNi4xNDYuMDcuMjI5LjA4Ny4wMTUuMDAzLjAyNi4wMTMuMDQxLjAxNi4wNTYuMDEgNS42MzYuOTc3IDguMzY0IDQuNjEzLjE5Ni4yNjMuNDk2LjQuODAxLjQuMjA5IDAgLjQxOS0uMDY1LjU5OS0uMi40NDItLjMzMS41MzItLjk1OC4yLTEuMzk5LTEuMTA4LTEuNDc5LTIuNTczLTIuNTY2LTQuMDI1LTMuMzY5IDEuODguMjQyIDMuOTQyLjc2NSA1LjcxMSAxLjgyNi4xNjEuMDk3LjMzOS4xNDMuNTE0LjE0My4zNCAwIC42NzEtLjE3My44NTgtLjQ4NS4yODQtLjQ3Ni4xMy0xLjA5LS4zNDMtMS4zNzR6bS0yMS42ODYtLjU5NmMuMDM0LS4wNTIuMDUzLS4xMTEuMDc3LS4xNjkuMDI2LS4wNjQuMDU1LS4xMjQuMDY4LS4xOTMuMDAzLS4wMTYuMDEzLS4wMjguMDE2LS4wNDQuMDA3LS4wNTMtLjAwOC0uMTAzLS4wMDktLjE1NCAwLS4wNTEuMDE0LS4xLjAwNS0uMTUxLS4wMDItLjAxNi0uMDEzLS4wMjctLjAxNi0uMDQzLS4wMTUtLjA2OS0uMDQ1LS4xMzEtLjA3NC0uMTk0LS4wMjUtLjA1Ny0uMDQ1LS4xMTUtLjA4LS4xNjUtLjAzMi0uMDQ3LS4wNzUtLjA4Mi0uMTE1LS4xMjMtLjA1MS0uMDUzLS4wOTktLjEwNS0uMTYtLjE0Ni0uMDQtLjAyNS0uMDg3LS4wMzktLjEzMS0uMDYtLjA3NS0uMDM0LS4xNDgtLjA2Ni0uMjMtLjA4MS0uMDE0LS4wMDMtLjAyNC0uMDEyLS4wMzgtLjAxNC0uMzAxLS4wNDItNy40MTItMS4wMTQtMTIuNjU2IDIuMTMzLS40NzQuMjg0LS42MjcuODk4LS4zNDMgMS4zNzIuMTg4LjMxMi41MTkuNDg1Ljg1OC40ODUuMTc1IDAgLjM1My0uMDQ2LjUxNC0uMTQzIDEuNzY4LTEuMDYxIDMuODMtMS41ODMgNS43MDktMS44MjUtMS40NTEuODAyLTIuOTE1IDEuODktNC4wMjMgMy4zNjgtLjMzMi40NDEtLjI0MiAxLjA2OC4yIDEuMzk5LjE4LjEzNS4zOTEuMi41OTkuMi4zMDQgMCAuNjA0LS4xMzguODAxLS40IDIuNzE3LTMuNjIyIDguMzEtNC42MDQgOC4zNjYtNC42MTMuMDE1LS4wMDMuMDI1LS4wMTIuMDQtLjAxNi4wNzctLjAxNi4xNDQtLjA0OS4yMTQtLjA4Mi4wNDgtLjAyMi4wOTktLjAzOS4xNDItLjA2OS4wNTktLjA0LjEwNC0uMDkzLjE1Mi0uMTQ0LjAzOS0uMDQyLjA4Mi0uMDc5LjExNC0uMTI4eiIvPjxwYXRoIGZpbGw9IiMyNzJCMkIiIGQ9Ik0xMCAyMHMwLTIgMi0yIDIgMiAyIDJ2MnMwIDItMiAyLTItMi0yLTJ2LTJ6bTEyIDBzMC0yIDItMiAyIDIgMiAydjJzMCAyLTIgMi0yLTItMi0ydi0yeiIvPjwvc3ZnPg=="}],"icons":{"paw":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003ccircle cx=\"11\" cy=\"4\" r=\"2\"/>\u003ccircle cx=\"18\" cy=\"8\" r=\"2\"/>\u003ccircle cx=\"20\" cy=\"16\" r=\"2\"/>\u003cpath d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z\"/>\u003c/svg>","arrow":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003cpath d=\"M5 12h14\"/>\u003cpath d=\"m12 5 7 7-7 7\"/>\u003c/svg>","sliders":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003cpath d=\"M10 5H3\"/>\u003cpath d=\"M12 19H3\"/>\u003cpath d=\"M14 3v4\"/>\u003cpath d=\"M16 17v4\"/>\u003cpath d=\"M21 12h-9\"/>\u003cpath d=\"M21 19h-5\"/>\u003cpath d=\"M21 5h-7\"/>\u003cpath d=\"M8 10v4\"/>\u003cpath d=\"M8 12H3\"/>\u003c/svg>","smile":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003ccircle cx=\"12\" cy=\"12\" r=\"10\"/>\u003cpath d=\"M8 14s1.5 2 4 2 4-2 4-2\"/>\u003cline x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\"/>\u003cline x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\"/>\u003c/svg>","pointer":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003cpath d=\"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z\"/>\u003c/svg>","moon":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003cpath d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>\u003c/svg>","x":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003cpath d=\"M18 6 6 18\"/>\u003cpath d=\"m6 6 12 12\"/>\u003c/svg>","image":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003crect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/>\u003ccircle cx=\"9\" cy=\"9\" r=\"2\"/>\u003cpath d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>\u003c/svg>","check":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003cpath d=\"M20 6 9 17l-5-5\"/>\u003c/svg>","book":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003cpath d=\"M12 7v14\"/>\u003cpath d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>\u003c/svg>","volume":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003cpath d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/>\u003cpath d=\"M16 9a5 5 0 0 1 0 6\"/>\u003cpath d=\"M19.364 18.364a9 9 0 0 0 0-12.728\"/>\u003c/svg>","power":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003cpath d=\"M12 2v10\"/>\u003cpath d=\"M18.4 6.6a9 9 0 1 1-12.77.04\"/>\u003c/svg>","plus":"\u003csvg viewBox=\"0 0 24 24\" aria-hidden=\"true\">\u003cpath d=\"M5 12h14\"/>\u003cpath d=\"M12 5v14\"/>\u003c/svg>"},"model":{"name":"A-OS AI Mini 1.0","algorithm":"TF-IDF nearest-centroid intent classifier","examples":171,"idf":{"hello":4.355735007585398,"hi":5.454347296253507,"hey":5.454347296253507,"good":4.761200115693562,"morning":5.454347296253507,"good_morning":5.454347296253507,"evening":5.454347296253507,"good_evening":5.454347296253507,"pet":3.9502698994772336,"hello_pet":5.454347296253507,"say":5.048882188145344,"say_hello":5.454347296253507,"friend":5.454347296253507,"hello_friend":5.454347296253507,"joke":4.538056564379353,"tell_a":5.454347296253507,"a_joke":5.048882188145344,"funny":5.048882188145344,"something_funny":5.454347296253507,"make":5.048882188145344,"laugh":5.454347296253507,"make_me":5.454347296253507,"me_laugh":5.454347296253507,"joke_please":5.454347296253507,"another":4.761200115693562,"another_joke":5.454347296253507,"cheer":5.454347296253507,"up":4.761200115693562,"cheer_me":5.454347296253507,"me_up":5.454347296253507,"up_with":5.454347296253507,"with_a":5.454347296253507,"story":5.454347296253507,"tell_me":3.7495992040150825,"me_a":4.761200115693562,"a_funny":5.454347296253507,"funny_story":5.454347296253507,"follow":3.8449093838194073,"follow_me":4.538056564379353,"mouse":4.761200115693562,"follow_the":5.454347296253507,"the_mouse":5.048882188145344,"come":4.761200115693562,"along":5.454347296253507,"come_along":5.454347296253507,"here":5.048882188145344,"come_here":5.454347296253507,"walk":5.454347296253507,"walk_with":5.454347296253507,"with_me":5.454347296253507,"chase":5.454347296253507,"pointer":5.048882188145344,"chase_my":5.454347296253507,"my_pointer":5.454347296253507,"cursor":5.048882188145344,"follow_cursor":5.454347296253507,"follow_my":5.454347296253507,"my_mouse":5.454347296253507,"mouse_pointer":5.454347296253507,"stop":4.355735007585398,"following":5.454347296253507,"stop_following":5.454347296253507,"following_me":5.454347296253507,"stay":5.048882188145344,"stay_here":5.454347296253507,"still":5.454347296253507,"stay_still":5.454347296253507,"not":4.761200115693562,"do_not":4.761200115693562,"not_follow":4.761200115693562,"dont":5.048882188145344,"dont_follow":5.048882188145344,"please_do":5.454347296253507,"moving":5.454347296253507,"stop_moving":5.454347296253507,"chasing":5.454347296253507,"stop_chasing":5.454347296253507,"chasing_my":5.454347296253507,"my_cursor":5.454347296253507,"leave":5.454347296253507,"alone":5.454347296253507,"leave_the":5.454347296253507,"mouse_alone":5.454347296253507,"take":5.048882188145344,"nap":4.761200115693562,"take_a":5.454347296253507,"a_nap":5.048882188145344,"sleep":5.048882188145344,"now":5.454347296253507,"sleep_now":5.454347296253507,"go":5.048882188145344,"bed":5.454347296253507,"go_to":5.048882188145344,"to_bed":5.454347296253507,"rest":5.454347296253507,"bit":5.454347296253507,"rest_for":5.454347296253507,"for_a":5.048882188145344,"a_bit":5.454347296253507,"bedtime":5.454347296253507,"time":4.0680529351336165,"time_for":5.454347296253507,"to_sleep":5.454347296253507,"wake":5.048882188145344,"wake_up":5.454347296253507,"get":5.454347296253507,"get_up":5.454347296253507,"awake":5.454347296253507,"sleeping":5.454347296253507,"stop_sleeping":5.454347296253507,"over":5.454347296253507,"nap_is":5.454347296253507,"is_over":5.454347296253507,"wake_please":5.454347296253507,"rise":5.454347296253507,"shine":5.454347296253507,"rise_and":5.454347296253507,"and_shine":5.454347296253507,"dance":4.761200115693562,"do_a":5.048882188145344,"a_dance":5.454347296253507,"wiggle":5.454347296253507,"show":5.454347296253507,"moves":5.454347296253507,"show_your":5.454347296253507,"your_moves":5.454347296253507,"little":5.454347296253507,"jig":5.454347296253507,"a_little":5.454347296253507,"little_jig":5.454347296253507,"dance_for":5.454347296253507,"for_me":5.454347296253507,"boogie":5.454347296253507,"have_a":5.454347296253507,"a_boogie":5.454347296253507,"wave":4.538056564379353,"give_me":5.454347296253507,"a_wave":5.454347296253507,"wave_hello":5.454347296253507,"wave_at":5.454347296253507,"at_me":5.454347296253507,"goodbye":5.454347296253507,"say_goodbye":5.454347296253507,"bye":5.454347296253507,"bye_bye":5.454347296253507,"see":5.454347296253507,"later":5.454347296253507,"see_you":5.454347296253507,"you_later":5.454347296253507,"edit":5.048882188145344,"edit_pet":5.454347296253507,"open":5.454347296253507,"settings":5.048882188145344,"open_settings":5.454347296253507,"customize":5.454347296253507,"customise":5.454347296253507,"change":5.048882188145344,"size":5.454347296253507,"change_your":5.454347296253507,"your_size":5.454347296253507,"name":3.7495992040150825,"edit_your":5.454347296253507,"your_name":4.355735007585398,"pet_settings":5.454347296253507,"smaller":5.454347296253507,"make_you":5.454347296253507,"you_smaller":5.454347296253507,"choose":5.454347296253507,"choose_a":5.454347296253507,"a_pet":5.454347296253507,"change_pet":5.454347296253507,"switch":5.454347296253507,"animal":5.454347296253507,"switch_animal":5.454347296253507,"become":5.454347296253507,"penguin":5.454347296253507,"become_a":5.454347296253507,"a_penguin":5.454347296253507,"be":5.048882188145344,"cat":5.454347296253507,"be_a":5.454347296253507,"a_cat":5.454347296253507,"otter":5.454347296253507,"be_an":5.454347296253507,"an_otter":5.454347296253507,"pick":5.454347296253507,"pick_another":5.454347296253507,"another_pet":5.454347296253507,"what_time":5.454347296253507,"time_is":5.454347296253507,"is_it":4.538056564379353,"tell_the":5.454347296253507,"the_time":5.048882188145344,"current":5.454347296253507,"current_time":5.454347296253507,"check":5.454347296253507,"clock":5.048882188145344,"check_the":5.454347296253507,"the_clock":5.454347296253507,"time_please":5.454347296253507,"got":5.454347296253507,"have_you":5.454347296253507,"you_got":5.454347296253507,"got_the":5.454347296253507,"day":4.761200115693562,"what_day":5.454347296253507,"day_is":5.454347296253507,"todays":5.454347296253507,"date":4.538056564379353,"todays_date":5.454347296253507,"what_is":4.355735007585398,"is_the":5.048882188145344,"the_date":5.454347296253507,"week":5.454347296253507,"day_of":5.454347296253507,"of_the":5.454347296253507,"the_week":5.454347296253507,"calendar":5.454347296253507,"calendar_date":5.454347296253507,"monday":5.454347296253507,"it_monday":5.454347296253507,"date_please":5.454347296253507,"is_my":5.454347296253507,"my_name":4.538056564379353,"who":5.048882188145344,"who_am":5.454347296253507,"am_i":5.454347296253507,"remember":5.454347296253507,"remember_my":5.454347296253507,"me_my":5.454347296253507,"know":5.454347296253507,"do_you":5.454347296253507,"you_know":5.454347296253507,"know_my":5.454347296253507,"who_are":5.454347296253507,"are_you":4.355735007585398,"is_your":5.454347296253507,"me_your":5.454347296253507,"name_please":5.454347296253507,"whats":5.454347296253507,"whats_your":5.454347296253507,"which":5.048882188145344,"ai":5.454347296253507,"which_ai":5.454347296253507,"ai_are":5.454347296253507,"alexa":5.454347296253507,"you_alexa":5.454347296253507,"artuai":5.454347296253507,"you_artuai":5.454347296253507,"model":5.454347296253507,"what_model":5.454347296253507,"model_are":5.454347296253507,"yourself":5.454347296253507,"about_yourself":5.454347296253507,"thanks":5.454347296253507,"thank":5.048882188145344,"thank_you":5.048882188145344,"much":5.454347296253507,"you_very":5.454347296253507,"very_much":5.454347296253507,"cheers":5.454347296253507,"that":5.454347296253507,"helped":5.454347296253507,"that_helped":5.454347296253507,"appreciate":5.454347296253507,"appreciate_it":5.454347296253507,"sad":5.454347296253507,"i_am":5.048882188145344,"am_sad":5.454347296253507,"feeling":5.048882188145344,"lonely":5.454347296253507,"feeling_lonely":5.454347296253507,"having":5.454347296253507,"bad":5.454347296253507,"having_a":5.454347296253507,"a_bad":5.454347296253507,"bad_day":5.454347296253507,"feel":5.454347296253507,"upset":5.454347296253507,"i_feel":5.454347296253507,"feel_upset":5.454347296253507,"keep":5.454347296253507,"company":5.454347296253507,"keep_me":5.454347296253507,"me_company":5.454347296253507,"bored":5.454347296253507,"am_bored":5.454347296253507,"down":5.454347296253507,"feeling_down":5.454347296253507,"cute":5.454347296253507,"you_are":5.048882188145344,"are_cute":5.454347296253507,"like":5.454347296253507,"i_like":5.454347296253507,"like_you":5.454347296253507,"nice":5.454347296253507,"are_nice":5.454347296253507,"love":5.454347296253507,"love_you":5.454347296253507,"lovely":5.454347296253507,"lovely_pet":5.454347296253507,"good_pet":5.454347296253507,"adorable":5.454347296253507,"fact":3.7495992040150825,"a_fact":5.454347296253507,"interesting":5.048882188145344,"something_interesting":5.454347296253507,"teach":5.454347296253507,"teach_me":5.454347296253507,"me_something":5.454347296253507,"random":5.454347296253507,"random_fact":5.454347296253507,"fun":5.454347296253507,"fun_fact":5.454347296253507,"another_fact":5.454347296253507,"surprise":5.454347296253507,"surprise_me":5.454347296253507,"trivia":5.454347296253507,"interesting_trivia":5.454347296253507,"long":5.454347296253507,"sunlight":4.355735007585398,"reach":5.048882188145344,"earth":3.9502698994772336,"how_long":5.454347296253507,"long_does":5.454347296253507,"does_sunlight":5.048882188145344,"sunlight_take":5.454347296253507,"take_to":5.454347296253507,"to_reach":5.454347296253507,"reach_earth":5.454347296253507,"light":5.454347296253507,"from":5.048882188145344,"sun":5.048882188145344,"light_from":5.454347296253507,"from_the":5.454347296253507,"the_sun":5.048882188145344,"travel":5.454347296253507,"sunlight_travel":5.454347296253507,"travel_time":5.454347296253507,"fast":5.454347296253507,"us":5.454347296253507,"how_fast":5.454347296253507,"fast_does":5.454347296253507,"sunlight_reach":5.454347296253507,"reach_us":5.454347296253507,"sunlight_fact":5.454347296253507,"me_about":4.201584327758139,"about_sunlight":5.454347296253507,"why":5.048882188145344,"we":5.454347296253507,"seasons":5.048882188145344,"why_do":5.454347296253507,"do_we":5.454347296253507,"we_have":5.454347296253507,"have_seasons":5.454347296253507,"tilted":5.454347296253507,"axis":5.454347296253507,"earth_tilted":5.454347296253507,"tilted_axis":5.454347296253507,"summer":5.454347296253507,"why_is":5.454347296253507,"it_summer":5.454347296253507,"causes":5.454347296253507,"winter":5.454347296253507,"what_causes":5.454347296253507,"causes_winter":5.454347296253507,"about_seasons":5.454347296253507,"season":5.454347296253507,"season_fact":5.454347296253507,"about_earth":5.454347296253507,"earth_fact":5.454347296253507,"our":5.454347296253507,"planet":5.454347296253507,"our_planet":5.454347296253507,"planet_earth":5.454347296253507,"large":5.454347296253507,"how_large":5.454347296253507,"large_is":5.454347296253507,"is_earth":5.048882188145344,"compared":5.454347296253507,"other":5.454347296253507,"planets":4.355735007585398,"earth_compared":5.454347296253507,"compared_to":5.454347296253507,"to_other":5.454347296253507,"other_planets":5.454347296253507,"solar":5.048882188145344,"system":5.048882188145344,"about_the":5.454347296253507,"the_solar":5.454347296253507,"solar_system":5.048882188145344,"what_are":5.048882188145344,"are_the":5.454347296253507,"the_planets":5.048882188145344,"name_the":5.454347296253507,"order":5.454347296253507,"planets_in":5.454347296253507,"in_order":5.454347296253507,"system_fact":5.454347296253507,"orbit":5.454347296253507,"which_planets":5.454347296253507,"planets_orbit":5.454347296253507,"orbit_the":5.454347296253507,"many":5.454347296253507,"hearts":4.761200115693562,"octopus":4.761200115693562,"how_many":5.454347296253507,"many_hearts":5.454347296253507,"hearts_does":5.454347296253507,"does_an":5.454347296253507,"an_octopus":5.454347296253507,"octopus_have":5.454347296253507,"octopuses":4.761200115693562,"about_octopuses":5.454347296253507,"octopus_fact":5.454347296253507,"three":5.454347296253507,"do_octopuses":5.454347296253507,"octopuses_have":5.454347296253507,"have_three":5.454347296253507,"three_hearts":5.454347296253507,"octopus_hearts":5.454347296253507,"are_octopuses":5.454347296253507,"water":5.048882188145344,"cycle":5.048882188145344,"the_water":5.454347296253507,"water_cycle":5.048882188145344,"explain":5.454347296253507,"evaporation":5.048882188145344,"explain_evaporation":5.454347296253507,"rain":5.048882188145344,"about_rain":5.454347296253507,"cycle_fact":5.454347296253507,"where":5.454347296253507,"where_does":5.454347296253507,"does_rain":5.454347296253507,"rain_come":5.454347296253507,"come_from":5.454347296253507,"condensation":5.454347296253507,"precipitation":5.454347296253507,"evaporation_condensation":5.454347296253507,"condensation_precipitation":5.454347296253507},"centroids":{"hello":{"hello":0.6988769,"hi":0.2751051,"hey":0.2751051,"good":0.2889957,"morning":0.1655342,"good_morning":0.1655342,"evening":0.1655342,"good_evening":0.1655342,"pet":0.1354967,"hello_pet":0.1870875,"say":0.1612324,"say_hello":0.1741806,"friend":0.1693883,"hello_friend":0.1693883},"joke":{"joke":0.6057713,"tell_a":0.189756,"a_joke":0.2793668,"funny":0.3300885,"something_funny":0.2223306,"make":0.1427985,"laugh":0.1542664,"make_me":0.1542664,"me_laugh":0.1542664,"joke_please":0.2328934,"another":0.1688124,"another_joke":0.1933885,"cheer":0.1120462,"up":0.0978072,"cheer_me":0.1120462,"me_up":0.1120462,"up_with":0.1120462,"with_a":0.1120462,"story":0.1342666,"tell_me":0.0923018,"me_a":0.1172038,"a_funny":0.1342666,"funny_story":0.1342666},"follow":{"follow":0.5300579,"follow_me":0.2225834,"mouse":0.2568613,"follow_the":0.1652735,"the_mouse":0.1529874,"come":0.3105951,"along":0.1755393,"come_along":0.1755393,"here":0.1668719,"come_here":0.1802731,"walk":0.1684319,"walk_with":0.1684319,"with_me":0.1684319,"chase":0.1485486,"pointer":0.2568998,"chase_my":0.1485486,"my_pointer":0.1485486,"cursor":0.1760173,"follow_cursor":0.1901529,"follow_my":0.1289823,"my_mouse":0.1289823,"mouse_pointer":0.1289823},"stay":{"stop":0.4426855,"following":0.1031069,"stop_following":0.1031069,"following_me":0.1031069,"stay":0.218202,"here":0.1105031,"stay_here":0.1193773,"still":0.116348,"stay_still":0.116348,"not":0.2761363,"follow":0.3975953,"do_not":0.2761363,"not_follow":0.2761363,"dont":0.229275,"dont_follow":0.229275,"follow_me":0.2611463,"please_do":0.092961,"moving":0.1210842,"stop_moving":0.1210842,"chasing":0.0838949,"cursor":0.0776583,"stop_chasing":0.0838949,"chasing_my":0.0838949,"my_cursor":0.0838949,"leave":0.0829621,"mouse":0.0724191,"alone":0.0829621,"leave_the":0.0829621,"the_mouse":0.0767948,"mouse_alone":0.0829621},"sleep":{"take":0.1591759,"nap":0.2894734,"take_a":0.171959,"a_nap":0.306964,"sleep":0.3326186,"now":0.1896712,"sleep_now":0.1896712,"go":0.3110378,"bed":0.1663573,"go_to":0.3110378,"to_bed":0.1663573,"rest":0.1454681,"bit":0.1454681,"rest_for":0.1454681,"for_a":0.2824425,"a_bit":0.1454681,"bedtime":0.3205865,"time":0.1190778,"time_for":0.1596567,"to_sleep":0.1696593},"wake":{"wake":0.4331941,"up":0.3685771,"wake_up":0.2139265,"get":0.208309,"get_up":0.208309,"awake":0.3461934,"stop":0.1702245,"sleeping":0.2131589,"stop_sleeping":0.2131589,"nap":0.1558059,"over":0.1784884,"nap_is":0.1784884,"is_over":0.1784884,"wake_please":0.2540565,"rise":0.1730967,"shine":0.1730967,"rise_and":0.1730967,"and_shine":0.1730967},"dance":{"dance":0.647216,"do_a":0.3109749,"a_dance":0.1937078,"wiggle":0.3134739,"show":0.156737,"moves":0.156737,"show_your":0.156737,"your_moves":0.156737,"little":0.1422408,"jig":0.1422408,"a_little":0.1422408,"little_jig":0.1422408,"dance_for":0.1886213,"for_me":0.1886213,"boogie":0.1809842,"have_a":0.1809842,"a_boogie":0.1809842},"wave":{"wave":0.7373321,"give_me":0.1587017,"me_a":0.1385336,"a_wave":0.1587017,"hello":0.1543123,"wave_hello":0.1932332,"wave_at":0.1797629,"at_me":0.1797629,"say":0.1615346,"goodbye":0.1745071,"say_goodbye":0.1745071,"bye":0.2638164,"bye_bye":0.1319082,"see":0.1474778,"later":0.1474778,"see_you":0.1474778,"you_later":0.1474778},"edit":{"edit":0.3643483,"pet":0.3007258,"edit_pet":0.207614,"open":0.1895514,"settings":0.367641,"open_settings":0.1895514,"customize":0.320384,"customise":0.320384,"change":0.1510104,"size":0.1631377,"change_your":0.1631377,"your_size":0.1631377,"name":0.127862,"edit_your":0.1859943,"your_name":0.1485314,"pet_settings":0.207614,"make":0.1510104,"smaller":0.1631377,"make_you":0.1631377,"you_smaller":0.1631377},"choose":{"choose":0.1837339,"pet":0.4156162,"choose_a":0.1837339,"a_pet":0.1837339,"change":0.2069083,"change_pet":0.2235247,"switch":0.1991494,"animal":0.1991494,"switch_animal":0.1991494,"become":0.1724684,"penguin":0.1724684,"become_a":0.1724684,"a_penguin":0.1724684,"be":0.3251664,"cat":0.1756399,"be_a":0.1756399,"a_cat":0.1756399,"otter":0.1756399,"be_an":0.1756399,"an_otter":0.1756399,"pick":0.1666048,"another":0.1454324,"pick_another":0.1666048,"another_pet":0.1666048},"time":{"time":0.6437736,"what_time":0.1567382,"time_is":0.1567382,"is_it":0.1304073,"tell_the":0.1818558,"the_time":0.2807316,"current":0.1766905,"current_time":0.1766905,"check":0.1438469,"clock":0.4156526,"check_the":0.1438469,"the_clock":0.1438469,"time_please":0.2264509,"got":0.1214208,"have_you":0.1214208,"you_got":0.1214208,"got_the":0.1214208},"date":{"day":0.2600711,"what_day":0.1608979,"day_is":0.1608979,"is_it":0.285502,"todays":0.1822506,"date":0.6338983,"todays_date":0.1822506,"what_is":0.1337721,"is_the":0.1550599,"the_date":0.1675124,"week":0.137035,"day_of":0.137035,"of_the":0.137035,"the_week":0.137035,"calendar":0.1822506,"calendar_date":0.1822506,"monday":0.1822506,"it_monday":0.1822506,"date_please":0.2298768},"myname":{"name":0.5003035,"what_is":0.1567159,"is_my":0.1962431,"my_name":0.6055062,"who":0.1799204,"who_am":0.1943694,"am_i":0.1943694,"remember":0.1846701,"remember_my":0.1846701,"tell_me":0.1390671,"me_my":0.2022937,"know":0.1445585,"do_you":0.1445585,"you_know":0.1445585,"know_my":0.1445585},"identity":{"who":0.1334796,"who_are":0.144199,"are_you":0.5202763,"name":0.3884225,"what_is":0.1097154,"is_your":0.137388,"your_name":0.4512123,"tell_me":0.0974201,"me_your":0.141712,"name_please":0.1567787,"whats":0.1291394,"whats_your":0.1291394,"which":0.0994418,"ai":0.1074278,"which_ai":0.1074278,"ai_are":0.1074278,"alexa":0.1402316,"you_alexa":0.1402316,"artuai":0.1402316,"you_artuai":0.1402316,"model":0.1194114,"what_model":0.1194114,"model_are":0.1194114,"yourself":0.1610446,"about_yourself":0.1610446},"thanks":{"thanks":0.372525,"thank":0.4222429,"thank_you":0.4222429,"much":0.1715831,"you_very":0.1715831,"very_much":0.1715831,"cheers":0.372525,"that":0.2150774,"helped":0.2150774,"that_helped":0.2150774,"appreciate":0.263415,"appreciate_it":0.263415},"comfort":{"sad":0.2066127,"i_am":0.382507,"am_sad":0.2066127,"feeling":0.382507,"lonely":0.2066127,"feeling_lonely":0.2066127,"having":0.1454838,"bad":0.1454838,"day":0.1269955,"having_a":0.1454838,"a_bad":0.1454838,"bad_day":0.1454838,"feel":0.1746106,"upset":0.1746106,"i_feel":0.1746106,"feel_upset":0.1746106,"keep":0.1746106,"company":0.1746106,"keep_me":0.1746106,"me_company":0.1746106,"bored":0.2066127,"am_bored":0.2066127,"down":0.2066127,"feeling_down":0.2066127},"compliment":{"cute":0.2087002,"you_are":0.3863718,"are_cute":0.2087002,"like":0.2036601,"i_like":0.2036601,"like_you":0.2036601,"nice":0.2087002,"are_nice":0.2087002,"love":0.2494317,"love_you":0.2494317,"lovely":0.2220121,"pet":0.3297428,"lovely_pet":0.2220121,"good":0.2036355,"good_pet":0.2332812,"adorable":0.3527497},"fact":{"fact":0.5271797,"tell_me":0.1257166,"me_a":0.1596335,"a_fact":0.1828734,"interesting":0.3691804,"something_interesting":0.2208104,"teach":0.173719,"teach_me":0.173719,"me_something":0.173719,"random":0.1913515,"random_fact":0.1913515,"fun":0.1913515,"fun_fact":0.1913515,"another":0.175705,"another_fact":0.2012845,"surprise":0.2127614,"surprise_me":0.2127614,"trivia":0.1780181,"interesting_trivia":0.1780181},"sunlight":{"long":0.0999807,"sunlight":0.6372197,"take":0.0925484,"reach":0.1974652,"earth":0.0724103,"how_long":0.0999807,"long_does":0.0999807,"does_sunlight":0.1974652,"sunlight_take":0.0999807,"take_to":0.0999807,"to_reach":0.0999807,"reach_earth":0.0999807,"light":0.1387791,"from":0.1284625,"sun":0.1284625,"light_from":0.1387791,"from_the":0.1387791,"the_sun":0.1284625,"travel":0.1599406,"time":0.1192896,"sunlight_travel":0.1599406,"travel_time":0.1599406,"fast":0.1133424,"us":0.1133424,"how_fast":0.1133424,"fast_does":0.1133424,"sunlight_reach":0.1133424,"reach_us":0.1133424,"fact":0.1550033,"sunlight_fact":0.2254752,"tell_me":0.1369415,"me_about":0.1534487,"about_sunlight":0.1992016},"seasons":{"why":0.3057561,"we":0.1491353,"seasons":0.3472732,"why_do":0.1491353,"do_we":0.1491353,"we_have":0.1491353,"have_seasons":0.1491353,"earth":0.1315706,"tilted":0.1816665,"axis":0.1816665,"earth_tilted":0.1816665,"tilted_axis":0.1816665,"summer":0.1811754,"why_is":0.1811754,"is_it":0.1507393,"it_summer":0.1811754,"causes":0.1932108,"winter":0.1932108,"what_causes":0.1932108,"causes_winter":0.1932108,"tell_me":0.1553824,"me_about":0.1741125,"about_seasons":0.2260266,"season":0.2457454,"fact":0.168938,"season_fact":0.2457454},"earth":{"earth":0.7181098,"tell_me":0.1262603,"me_about":0.14148,"about_earth":0.1836643,"fact":0.1437995,"earth_fact":0.2091777,"our":0.138973,"planet":0.138973,"our_planet":0.138973,"planet_earth":0.138973,"large":0.1412251,"how_large":0.1412251,"large_is":0.1412251,"is_earth":0.3232972,"what_is":0.1661331,"compared":0.1104567,"other":0.1104567,"planets":0.0882086,"earth_compared":0.1104567,"compared_to":0.1104567,"to_other":0.1104567,"other_planets":0.1104567},"solar":{"solar":0.2749511,"system":0.2749511,"tell_me":0.0936365,"me_about":0.1049237,"about_the":0.1362082,"the_solar":0.1362082,"solar_system":0.2749511,"planets":0.5225661,"what_are":0.1635109,"are_the":0.1766421,"the_planets":0.3372871,"name":0.1290566,"name_the":0.1877319,"order":0.1695485,"planets_in":0.1695485,"in_order":0.1695485,"fact":0.1105584,"system_fact":0.1608236,"which":0.1114926,"orbit":0.1204463,"sun":0.1114926,"which_planets":0.1204463,"planets_orbit":0.1204463,"orbit_the":0.1204463,"the_sun":0.1114926},"octopus":{"many":0.1110596,"hearts":0.3859193,"octopus":0.46445,"how_many":0.1110596,"many_hearts":0.1110596,"hearts_does":0.1110596,"does_an":0.1110596,"an_octopus":0.1110596,"octopus_have":0.1110596,"octopuses":0.4540282,"tell_me":0.1325507,"me_about":0.1485287,"about_octopuses":0.1928146,"fact":0.1491151,"octopus_fact":0.21691,"three":0.1269466,"do_octopuses":0.1269466,"octopuses_have":0.1269466,"have_three":0.1269466,"three_hearts":0.1269466,"octopus_hearts":0.2040961,"what_are":0.1854707,"are_octopuses":0.2003655},"water":{"water":0.3088964,"cycle":0.3088964,"what_is":0.1257454,"is_the":0.1457559,"the_water":0.1574612,"water_cycle":0.3088964,"explain":0.2096646,"evaporation":0.342927,"explain_evaporation":0.2096646,"rain":0.3118519,"tell_me":0.1424981,"me_about":0.1596752,"about_rain":0.2072847,"fact":0.1211579,"cycle_fact":0.1762421,"where":0.1296115,"come":0.1131402,"from":0.1199764,"where_does":0.1296115,"does_rain":0.1296115,"rain_come":0.1296115,"come_from":0.1296115,"condensation":0.1608021,"precipitation":0.1608021,"evaporation_condensation":0.1608021,"condensation_precipitation":0.1608021}}},"facts":{"sunlight":{"text":"Sunlight takes about eight minutes to travel from the Sun to Earth.","source":"NASA","url":"https://science.nasa.gov/earth/facts/"},"seasons":{"text":"Earth's tilted axis gives us our seasons. As Earth orbits the Sun, each hemisphere gets its turn leaning toward it.","source":"NASA","url":"https://science.nasa.gov/earth/facts/"},"earth":{"text":"Earth is the fifth-largest planet in our solar system, and the largest of its rocky planets.","source":"NASA","url":"https://science.nasa.gov/earth/facts/"},"solar":{"text":"From the Sun outward, the planets are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.","source":"NASA","url":"https://science.nasa.gov/solar-system/solar-system-facts/"},"octopus":{"text":"An octopus has three hearts. It belongs to a group of animals called cephalopods, along with squid and cuttlefish.","source":"Smithsonian Ocean","url":"https://ocean.si.edu/ocean-life/invertebrates/octopuses-squids-and-relatives"},"water":{"text":"In the water cycle, water evaporates into the air, condenses into droplets, and returns as precipitation such as rain or snow.","source":"USGS","url":"https://www.usgs.gov/water-science-school/water-cycle"}}};</script>
<script>// Shared tokenizer and inference for the build-time trained TF-IDF intent model.
const AOSPetAI = (() => {
  const stop = new Set("a an the is are am i me you your my it to of in on at for with and or please can could would will do does did what how have has tell about something some give really very".split(" "));
  function tokens(text) {
    const words = String(text).toLowerCase().replace(/['\u2019]/g, "").match(/[a-z0-9]+/g) || [];
    const useful = words.filter(word => !stop.has(word));
    return useful.concat(words.slice(1).map((word, index) => words[index] + "_" + word));
  }
  function vector(text, idf) {
    const values = {};
    for (const word of tokens(text)) if (Object.hasOwn(idf, word)) values[word] = (values[word] || 0) + idf[word];
    const length = Math.hypot(...Object.values(values)) || 1;
    for (const word of Object.keys(values)) values[word] /= length;
    return values;
  }
  function classify(text, model) {
    const query = vector(text, model.idf);
    const scores = Object.entries(model.centroids).map(([intent, weights]) => ({intent,
      score: Object.entries(query).reduce((sum, [word, value]) => sum + value * (weights[word] || 0), 0)})).sort((a, b) => b.score - a.score);
    const best = scores[0];
    const margin = best.score - (scores[1]?.score || 0);
    return {intent: best.score >= .24 && margin >= .045 ? best.intent : "unknown", score: best.score, margin};
  }
  return {tokens, vector, classify};
})();
if (typeof module !== "undefined") module.exports = AOSPetAI;
</script>
<script>"use strict";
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
</script>
<script>mountAOSPet(document);</script>
</body>
</html>
