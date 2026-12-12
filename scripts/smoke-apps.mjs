import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const chrome = process.env.AOS_CHROME_BIN;
const url = process.env.AOS_SMOKE_URL || "http://127.0.0.1:8765/";
const port = Number(process.env.AOS_CDP_PORT || 9339);
const nativeIso = new URL(url).searchParams.get("aosLiveIso") === "1";
const profile = mkdtempSync(join(tmpdir(), "aos-app-smoke-"));
const requiredApps = [
  "OSInternet",
  "Files",
  "A-Store",
  "Camera",
  "File Assist",
  "Settings",
  "Terminal",
  "Storage",
  "MediaView",
  "DeviceSource"
];

if (!chrome) throw new Error("Set AOS_CHROME_BIN to a Chromium or Chrome executable");
if (typeof WebSocket !== "function") throw new Error("This smoke test requires Node.js with WebSocket support");

const browser = spawn(chrome, [
  "--headless=new",
  "--no-sandbox",
  "--disable-gpu",
  "--disable-dev-shm-usage",
  "--window-size=1365,768",
  "--no-first-run",
  "--no-default-browser-check",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  url
], { stdio: "ignore" });

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function target() {
  const deadline = Date.now() + 15000;
  const expectedOrigin = new URL(url).origin;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await response.json();
      const page = targets.find((item) => item.type === "page" && item.url.startsWith(expectedOrigin));
      if (page) return page;
    } catch (_) {}
    await sleep(150);
  }
  throw new Error("Chrome DevTools did not become ready");
}

function connect(webSocketDebuggerUrl) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(webSocketDebuggerUrl);
    const pending = new Map();
    let nextId = 1;
    socket.addEventListener("open", () => {
      resolve({
        socket,
        send(method, params = {}) {
          const id = nextId++;
          socket.send(JSON.stringify({ id, method, params }));
          return new Promise((resolveCommand, rejectCommand) => pending.set(id, { resolveCommand, rejectCommand }));
        }
      });
    });
    socket.addEventListener("message", (event) => {
      const message = JSON.parse(String(event.data));
      if (!message.id || !pending.has(message.id)) return;
      const request = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) request.rejectCommand(new Error(message.error.message));
      else request.resolveCommand(message.result);
    });
    socket.addEventListener("error", () => reject(new Error("Chrome DevTools WebSocket failed")));
  });
}

async function main() {
  const page = await target();
  const cdp = await connect(page.webSocketDebuggerUrl);
  const evaluate = async (expression) => {
    const result = await cdp.send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) {
      const description = result.exceptionDetails.exception && result.exceptionDetails.exception.description;
      throw new Error(description || result.exceptionDetails.text || "Browser evaluation failed");
    }
    return result.result.value;
  };
  const waitFor = async (expression, label, timeout = 30000) => {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      if (await evaluate(expression)) return;
      await sleep(200);
    }
    const pageText = await evaluate("document.body ? document.body.innerText.replace(/\\s+/g, ' ').slice(0, 500) : 'no document body'");
    throw new Error(`Timed out waiting for ${label}. Page text: ${pageText}`);
  };
  const appButton = (label) => `[...document.querySelectorAll("button")].find((button) => button.getAttribute("aria-label") === ${JSON.stringify(label)})`;

  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Page.navigate", { url });
  await waitFor("document.readyState === 'complete'", "the initial page");
  if (process.env.AOS_WIFI_SMOKE === "1") {
    await evaluate(`(async () => {
      window.AOS_NATIVE_BRIDGE = {state:{wifi:{enabled:true}}, refresh:async()=>({wifi:{enabled:true}})};
      window.aosNetworkBridge = {
        scan: async()=>[{ssid:"Test Network",secure:true,strength:80}],
        connect: async()=>{throw new Error("No Wi-Fi adapter available (test)");}
      };
      await new Promise((resolve,reject)=>{
        const script=document.createElement("script");script.src="./aos-live-native-runtime.js?wifi-test=1";
        script.onload=resolve;script.onerror=reject;document.body.appendChild(script);
      });
      const tiles=document.createElement("div");tiles.className="quick-tiles";
      tiles.innerHTML="<button><b>Wi-Fi</b></button>";
      document.body.appendChild(tiles);
      tiles.querySelector("button").click();
    })()`);
    await waitFor(`Boolean(document.querySelector('.aos-native-device input'))`, "Wi-Fi panel from immediate Quick Settings click");
    await evaluate(`document.querySelector('.aos-native-device button').click()`);
    await waitFor(`document.querySelector('.aos-native-wifi-status').textContent.includes('No Wi-Fi adapter available')`, "visible connection error");
    await evaluate(`window.aosNetworkBridge.connect=async()=>true;document.querySelector('.aos-native-device button').click()`);
    await waitFor(`Boolean(document.querySelector('.aos-native-device button')) && !document.querySelector('.aos-native-device button').disabled`, "connection retry completing");
    console.log("PASS: immediate Quick Settings click opens Wi-Fi, failed connections show inline errors, retry completes");
    cdp.socket.close();
    return;
  }
  await waitFor(
    `(() => { try { localStorage.getItem("aos-configured"); return location.origin === ${JSON.stringify(new URL(url).origin)}; } catch (_) { return false; } })()`,
    "A-OS origin storage"
  );
  await evaluate(`
    localStorage.setItem("aos-configured", "true");
    localStorage.setItem("aos-no-locking", "true");
    localStorage.setItem("aos-profile", "Person");
    localStorage.setItem("aos-profile-password-Person", "AosTest123!");
    localStorage.setItem("aos-password", "AosTest123!");
    localStorage.setItem("aos-username", "ISO App Test");
    localStorage.setItem("aos-files", JSON.stringify([{
      id: "smoke-iso",
      name: "A-OS Desktop.iso",
      type: "file",
      parent: "root",
      content: "",
      icon: "Downloads.png",
      mime: "application/x-iso9660-image"
    }]));
    location.reload();
  `);
  const desktopDeadline = Date.now() + 50000;
  while (Date.now() < desktopDeadline && !(await evaluate(`${appButton("Files")} != null`))) {
    await evaluate(`(() => {
      const setInput = (input, value) => {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
        setter.call(input, value);
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
      };
      const passwordInputs = [...document.querySelectorAll('input[type="password"]')];
      passwordInputs.forEach((input) => setInput(input, "AosTest123!"));
      const unlock = document.querySelector('input[placeholder="Enter password"]');
      if (unlock) setInput(unlock, "AosTest123!");
      const labels = ["Continue", "Finish setup", "Complete setup", "Unlock", "Sign in", "Start A-OS"];
      const button = [...document.querySelectorAll("button")].find((item) => {
        const text = item.textContent.trim();
        const style = getComputedStyle(item);
        return !item.disabled && style.display !== "none" && style.visibility !== "hidden" && labels.includes(text);
      });
      if (button) button.click();
      return Boolean(button);
    })()`);
    await sleep(250);
  }
  await waitFor(`${appButton("Files")} != null`, "the A-OS desktop", 1000);
  await waitFor(`Boolean(window.AOS_LINUX_APPS && ${appButton("Linux Apps")} && ${appButton("Advanced Terminal")})`, "the Linux Apps and Advanced Terminal launchers");
  await evaluate(`${appButton("Linux Apps")}.click()`);
  await waitFor(`Boolean(document.querySelector('#aos-linux-apps-window:not([hidden]) [data-linux-grid]'))`, "the Linux Apps browser");
  await evaluate(`document.querySelector('#aos-linux-apps-window [aria-label="Close"]').click()`);
  await waitFor(`!document.querySelector('#aos-linux-apps-window')`, "the Linux Apps browser to close");
  await evaluate(`${appButton("Advanced Terminal")}.click()`);
  await waitFor(`Boolean(document.querySelector('#aos-advanced-terminal-window:not([hidden]) [data-advanced-terminal-input]'))`, "Advanced Terminal");
  const advancedTerminal = await evaluate(`({
    title: document.querySelector('#aos-advanced-terminal-window header').innerText,
    output: document.querySelector('.aos-advanced-terminal-output').innerText,
    icon: document.querySelector('#aos-advanced-terminal-window header img').getAttribute('src')
  })`);
  if (!advancedTerminal.title.includes("Advanced Terminal") || !advancedTerminal.output.includes("Debian shell and Python 3") || !advancedTerminal.icon.includes("Advanced%20Terminal.png")) {
    throw new Error(`Advanced Terminal did not load correctly: ${JSON.stringify(advancedTerminal)}`);
  }
  await evaluate(`document.querySelector('#aos-advanced-terminal-window [aria-label="Close"]').click()`);
  await waitFor(`!document.querySelector('#aos-advanced-terminal-window')`, "Advanced Terminal to close");

  if (process.env.AOS_LINUX_APPS_SMOKE === "1") {
    const visibleArea = await evaluate("document.body.getBoundingClientRect().width > 900 && document.body.getBoundingClientRect().height > 500");
    if (!visibleArea) throw new Error("A-OS rendered an empty or undersized page");
    console.log("A-OS Linux Apps and Advanced Terminal smoke test passed");
    cdp.socket.close();
    return;
  }

  if (process.env.AOS_AI_HOME_SMOKE === "1") {
    await waitFor(`Boolean(window.AOS_AI_HOME_BRIDGE && ${appButton("AI shortcut")})`, "the A-AI Home desktop bridge");
    await evaluate(`${appButton("AI shortcut")}.click()`);
    await waitFor(`Boolean(document.querySelector('.aos-ai-home-window iframe'))`, "the A-AI Home window");
    await waitFor(`Boolean(document.querySelector('.aos-ai-home-window iframe').contentWindow.AOS_AI_HOME)`, "the A-AI Home assistant runtime");
    const initialAssistant = await evaluate(`(() => {
      const windowElement = document.querySelector('.aos-ai-home-window');
      const frameDocument = windowElement.querySelector('iframe').contentDocument;
      return {
        title: windowElement.querySelector('header').innerText,
        prompt: frameDocument.querySelector('#assistantInput').placeholder,
        voice: frameDocument.querySelector('#voiceSupport').textContent,
        remoteOverlay: Boolean(document.querySelector('.sparkle-embed'))
      };
    })()`);
    if (!initialAssistant.title.includes("A-AI Home") || !initialAssistant.prompt.includes("Ask A-AI") || initialAssistant.remoteOverlay) {
      throw new Error(`A-AI Home window did not replace the old overlay: ${JSON.stringify(initialAssistant)}`);
    }
    await evaluate(`document.querySelector('.aos-ai-home-window iframe').contentWindow.AOS_AI_HOME.ask('What time is it?')`);
    await waitFor(`document.querySelector('.aos-ai-home-window iframe').contentDocument.querySelector('#conversation').innerText.includes('It is')`, "a local A-AI answer");
    await evaluate(`(() => {
      const frameWindow = document.querySelector('.aos-ai-home-window iframe').contentWindow;
      frameWindow.__aosLastSpoken = '';
      Object.defineProperty(frameWindow, 'speechSynthesis', { configurable:true, value:{
        cancel(){},
        speak(utterance){ frameWindow.__aosLastSpoken = utterance.text; utterance.onstart?.(); utterance.onend?.(); }
      }});
      frameWindow.fetch = async () => new frameWindow.Response(JSON.stringify({answer:'The A-AI model is speaking from the A-OS home screen.'}), {status:200, headers:{'Content-Type':'application/json'}});
      frameWindow.AOS_AI_HOME.ask('Explain where you are answering from.');
    })()`);
    await waitFor(`document.querySelector('.aos-ai-home-window iframe').contentDocument.querySelector('#conversation').innerText.includes('A-AI model is speaking')`, "the A-AI model answer on the home screen");
    const spokenModelAnswer = await evaluate(`document.querySelector('.aos-ai-home-window iframe').contentWindow.__aosLastSpoken`);
    if (!spokenModelAnswer.includes("A-AI model is speaking")) throw new Error(`A-AI did not speak the model answer: ${spokenModelAnswer}`);
    await evaluate(`document.querySelector('.aos-ai-home-window iframe').contentWindow.AOS_AI_HOME.ask('Open Files')`);
    await waitFor(`Boolean([...document.querySelectorAll('.system-window')].find((item) => item.innerText.includes('Files')))`, "A-AI opening Files");
    await waitFor(`Boolean([...document.querySelectorAll('.system-window')].find((item) => item.innerText.includes('Files') && item.classList.contains('aos-window-fullscreen')))`, "A-AI opening Files in full screen");
    const assistantMinimized = await evaluate(`document.querySelector('.aos-ai-home-window').dataset.minimized === 'true'`);
    if (!assistantMinimized) throw new Error("A-AI Home did not minimize after opening an A-OS app");
    await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: `
      class AOSVoiceEndRecognition {
        start() {
          this.onstart?.();
          setTimeout(() => {
            this.onresult?.({resultIndex:0,results:[{0:{transcript:'What time is it'},length:1,isFinal:false}]});
            setTimeout(() => this.onend?.(), 30);
          }, 30);
        }
        stop() { this.onend?.(); }
      }
      window.SpeechRecognition = AOSVoiceEndRecognition;
      window.webkitSpeechRecognition = AOSVoiceEndRecognition;
    `});
    const assistantUrl = new URL("a-os-ai.html", url).href;
    await cdp.send("Page.navigate", {url: assistantUrl});
    await waitFor(`Boolean(window.AOS_AI_HOME && document.querySelector('#appHost'))`, "the standalone A-AI Home app host");
    await evaluate(`window.AOS_AI_HOME.listen()`);
    await waitFor(`document.querySelector('#conversation').innerText.includes('What time is it') && document.querySelector('#conversation').innerText.includes('It is')`, "voice input to submit when speech ends");
    await evaluate(`window.AOS_AI_HOME.ask('Open Settings')`);
    await waitFor(`document.body.dataset.appOpen === 'true' && document.querySelector('#appBar:not([hidden])')`, "the standalone A-AI app title bar");
    await waitFor(`Boolean(document.querySelector('#appFrame').contentWindow.AOS_AI_HOME_BRIDGE)`, "the embedded A-OS desktop bridge", 50000);
    try {
      await waitFor(`Boolean([...document.querySelector('#appFrame').contentDocument.querySelectorAll('.system-window')].find((item) => item.innerText.includes('Settings') && item.classList.contains('aos-window-fullscreen')))`, "Settings opening full screen inside standalone A-AI", 50000);
    } catch (error) {
      const frameDebug = await evaluate(`(() => {
        const frame = document.querySelector('#appFrame');
        const frameDocument = frame && frame.contentDocument;
        return {
          src: frame && frame.getAttribute('src'),
          readyState: frameDocument && frameDocument.readyState,
          title: frameDocument && frameDocument.title,
          text: frameDocument && frameDocument.body && frameDocument.body.innerText.replace(/\\s+/g, ' ').slice(0, 700),
          buttons: frameDocument ? [...frameDocument.querySelectorAll('button')].map((button) => button.getAttribute('aria-label') || button.textContent.trim()).filter(Boolean).slice(0, 80) : [],
          bridge: Boolean(frame && frame.contentWindow && frame.contentWindow.AOS_AI_HOME_BRIDGE),
          hostReady: document.querySelector('#appHost').dataset.ready,
          loading: document.querySelector('#appLoading').innerText
        };
      })()`);
      throw new Error(`${error.message} Frame debug: ${JSON.stringify(frameDebug)}`);
    }
    const appChrome = await evaluate(`({
      title: document.querySelector('#appBarTitle').textContent,
      time: document.querySelector('#appBarTime').textContent,
      minimize: document.querySelector('#appMinimize').getAttribute('aria-label'),
      maximize: document.querySelector('#appMaximize').getAttribute('aria-label'),
      close: document.querySelector('#appClose').getAttribute('aria-label')
    })`);
    if (appChrome.title !== "Settings" || !/^\d{2}:\d{2}$/.test(appChrome.time) || !appChrome.minimize.includes("Minimize") || !appChrome.maximize.includes("Restore") || !appChrome.close.includes("Close")) {
      throw new Error(`Standalone A-AI app chrome is incomplete: ${JSON.stringify(appChrome)}`);
    }
    console.log("PASS: A-AI auto-submits speech, answers with voice, and opens real A-OS apps full screen with clock and window controls");
    cdp.socket.close();
    return;
  }

  if (process.env.AOS_SYS_SMOKE === "1") {
    await waitFor(`Boolean(window.AOS_SYS_USER && document.querySelector('.desktop.aos-reference-shell'))`, "the SYS User runtime and reference shell");
    const initial = await evaluate(`(() => {
      const profiles = JSON.parse(localStorage.getItem('aos-profiles') || '[]');
      const files = JSON.parse(localStorage.getItem('aos-files') || '[]');
      return {
        hidden:!profiles.some((profile) => profile && profile.name === 'SYS User') && !document.querySelector('[data-aos-sys-user-launcher]'),
        password:localStorage.getItem('aos-profile-password-SYS%20User'),
        folder:Boolean(files.find((file) => file.id === 'aos-sys-user-home' && file.systemPath === 'C://Users/SYSUSER')),
        app:Boolean(files.find((file) => file.id === 'aos-sys-user-open-app' && file.name === 'open.app')),
        commandCount:Number((window.AOS_SYS_USER.commands()[0].match(/command set \\((\\d+)/i) || [])[1] || 0)
      };
    })()`);
    if (!initial.hidden || !initial.folder || !initial.app || initial.password !== "AOS4-SYS" || initial.commandCount < 20) {
      throw new Error(`SYS User provisioning failed: ${JSON.stringify(initial)}`);
    }

    await evaluate(`(() => {
      ${appButton("Files")}.click();
      window.dispatchEvent(new CustomEvent('aos-files-navigate', {detail:{path:'C://Users/SYSUSER/'}}));
    })()`);
    await waitFor(`Boolean(document.querySelector('.aos-files-location-input') && document.querySelector('.aos-files-location-input').value === 'C://Users/SYSUSER/')`, "the hidden SYSUSER folder path");
    await waitFor(`Boolean([...document.querySelectorAll('.system-window button b')].find((item) => item.textContent.trim() === 'open.app'))`, "open.app inside the hidden SYSUSER folder");
    await evaluate(`(() => {
      const name = [...document.querySelectorAll('.system-window button b')].find((item) => item.textContent.trim() === 'open.app');
      name.closest('button').dispatchEvent(new MouseEvent('dblclick', {bubbles:true, cancelable:true, view:window}));
    })()`);
    await waitFor(`Boolean(document.querySelector('.aos-sys-auth input[type="password"]'))`, "the hidden SYS User password dialog");
    await evaluate(`(() => {
      const input = document.querySelector('.aos-sys-auth input[type="password"]');
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(input, 'AOS4-SYS');
      input.dispatchEvent(new Event('input', {bubbles:true}));
      input.closest('form').requestSubmit();
    })()`);
    await waitFor(`Boolean(window.AOS_SYS_USER && window.AOS_SYS_USER.isActive())`, "the hidden SYS User session", 1000);
    await evaluate(`${appButton("Terminal")}.click()`);
    await waitFor(`Boolean(document.querySelector('.system-terminal form input'))`, "the SYS User terminal");
    const terminalResult = await evaluate(`(async () => {
      const terminal = document.querySelector('.system-terminal');
      const form = terminal.querySelector('form');
      const input = form.querySelector('input');
      const setInput = (value) => {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
        setter.call(input, value);
        input.dispatchEvent(new Event('input', {bubbles:true}));
      };
      localStorage.setItem('aos-system-log', 'smoke log');
      window.confirm = () => true;
      for (const command of ['whoami', 'help', 'touch "SYS Test.txt"', 'ls', 'logs clear']) {
        setInput(command);
        form.requestSubmit();
        await new Promise((resolve) => setTimeout(resolve, 80));
      }
      const text = terminal.querySelector('main').innerText;
      const file = JSON.parse(localStorage.getItem('aos-files') || '[]').find((item) => item && item.name === 'SYS Test.txt');
      return {
        title:terminal.querySelector('header').innerText,
        whoami:text.includes('SYS User (administrator session)'),
        help:text.includes('42 commands'),
        file:Boolean(file),
        listed:text.includes('[file] SYS Test.txt'),
        logsCleared:localStorage.getItem('aos-system-log') === null
      };
    })()`);
    if (!terminalResult.title.includes("A-OS Terminal 4.0 SYS") || !terminalResult.whoami || !terminalResult.help || !terminalResult.file || !terminalResult.listed || !terminalResult.logsCleared) {
      throw new Error(`SYS User terminal failed: ${JSON.stringify(terminalResult)}`);
    }

    await evaluate(`${appButton("Settings")}.click()`);
    await waitFor(`Boolean(document.querySelector('.aos-sys-admin-panel [data-sys-action="logs"]'))`, "the SYS User Settings panel");
    const shell = await evaluate(`(() => {
      const shelf = document.querySelector('.desktop > .shelf');
      const launcher = shelf.querySelector(':scope > .launcher-button');
      const search = shelf.querySelector(':scope > .search-pill');
      const status = shelf.querySelector(':scope > .status');
      const avatar = document.querySelector('.aos-reference-avatar');
      const bounds = shelf.getBoundingClientRect();
      return {
        fullWidth:Math.abs(bounds.left) < 1 && Math.abs(bounds.right - innerWidth) < 1,
        bottom:Math.abs(bounds.bottom - innerHeight) < 1,
        bounds:{left:Math.round(bounds.left), right:Math.round(bounds.right), width:Math.round(bounds.width), viewport:innerWidth},
        shelfClass:shelf.className,
        desktopClass:shelf.parentElement.className,
        strongSelector:shelf.matches('html body .desktop.aos-reference-shell > .shelf'),
        sysSheet:[...document.styleSheets].some((sheet) => String(sheet.href || '').includes('aos-sys-user.css')),
        background:getComputedStyle(shelf).backgroundColor,
        launcherRound:getComputedStyle(launcher).borderRadius === '50%',
        searchLabel:getComputedStyle(search, '::before').content.includes('Search'),
        status:Boolean(status.querySelector('.aos-reference-language') && status.querySelector('.aos-reference-time')),
        avatar:Boolean(avatar && avatar.textContent === 'A'),
        panel:Boolean(document.querySelector('.aos-sys-admin-panel'))
      };
    })()`);
    if (!shell.fullWidth || !shell.bottom || shell.background !== "rgb(57, 175, 242)" || !shell.launcherRound || !shell.searchLabel || !shell.status || !shell.avatar || !shell.panel) {
      throw new Error(`Reference shell failed: ${JSON.stringify(shell)}`);
    }
    console.log("PASS: hidden open.app SYS session, reference desktop shell, 42 Terminal commands, A-OS file creation, and Settings controls");
    cdp.socket.close();
    return;
  }

  if (process.env.AOS_WINDOW_BAR_SMOKE === "1") {
    await waitFor(`Boolean(window.AOS_FILEDROP && window.AOS_AI_CHAT_BRIDGE && window.AOS_STORE_PLATFORM)`, "window-bar app runtimes");
    const result = await evaluate(`(async () => {
      ${appButton("Files")}.click();
      window.AOS_FILEDROP.open();
      const chat = window.AOS_AI_CHAT_BRIDGE.saveChat({title:"Window Bar Test", transcript:"Title-bar visual test"}, 180, 160);
      window.AOS_AI_CHAT_BRIDGE.openChat(chat);
      window.AOS_STORE_PLATFORM.openApp({
        slug:"window-bar-test",
        name:"Window Bar Test",
        version:"1.0",
        category:"Utilities",
        description:"A title-bar smoke fixture",
        logo:"./assets/icons/Code.png",
        windowMode:"default",
        devCode:"<!doctype html><title>Window Bar Test</title><p>Window bar test</p>"
      });
      await new Promise((resolve) => setTimeout(resolve, 420));
      const entries = [
        ["Files", document.querySelector('.system-window:not(.aos-filedrop-window):not(.aos-screenshot-window) > header'), '.window-controls-center', ':scope > div:first-child', ':scope > div:last-child img'],
        ["FileDrop", document.querySelector('.aos-filedrop-titlebar'), '.aos-filedrop-controls', ':scope > span', ':scope > img'],
        ["A-AI", document.querySelector('.aos-ai-chat-window > header'), '.aos-unified-window-controls', ':scope > span', ':scope > img'],
        ["A-Store app", document.querySelector('.astore-app-window > .astore-window-head'), '.astore-window-controls', ':scope > span', ':scope > img']
      ];
      const inspected = entries.map(([name, header, controlSelector, titleSelector, iconSelector]) => {
        if (!header) return {name, present:false};
        const control = header.querySelector(controlSelector);
        const title = header.querySelector(titleSelector);
        const icon = header.querySelector(iconSelector);
        const headerBounds = header.getBoundingClientRect();
        const controlBounds = control && control.getBoundingClientRect();
        const centerDelta = controlBounds ? Math.abs((controlBounds.left + controlBounds.width / 2) - (headerBounds.left + headerBounds.width / 2)) : 999;
        return {
          name,
          present:true,
          height:Math.round(headerBounds.height),
          cssHeight:getComputedStyle(header).height,
          hostTransform:getComputedStyle(header.parentElement).transform,
          background:getComputedStyle(header).backgroundColor,
          blur:getComputedStyle(header).backdropFilter,
          controls:control ? control.querySelectorAll('button').length : 0,
          centerDelta:Math.round(centerDelta),
          titleLeft:Boolean(title && title.getBoundingClientRect().left < headerBounds.left + headerBounds.width / 2),
          iconRight:Boolean(icon && icon.getBoundingClientRect().right > headerBounds.left + headerBounds.width * .75)
        };
      });
      const reference = inspected[0];
      const aiWindow = document.querySelector('.aos-ai-chat-window');
      const fullscreen = aiWindow && aiWindow.querySelector('[data-aos-unified-control="fullscreen"]');
      if (fullscreen) fullscreen.click();
      const fullscreenWorks = Boolean(aiWindow && aiWindow.classList.contains('aos-window-fullscreen'));
      if (fullscreen) fullscreen.click();
      const filesWindow = document.querySelector('.system-window:not(.aos-filedrop-window):not(.aos-screenshot-window)');
      const filesFullscreen = filesWindow && [...filesWindow.querySelectorAll('.aos-unified-window-controls button')].find((button) => /maximize|fullscreen|restore/i.test(button.getAttribute('aria-label') || button.title || ''));
      if (filesFullscreen) filesFullscreen.click();
      const systemFullscreenWorks = Boolean(filesWindow && filesWindow.classList.contains('aos-window-fullscreen'));
      if (filesFullscreen) filesFullscreen.click();
      const close = aiWindow && aiWindow.querySelector('.aos-unified-window-close');
      if (close) close.click();
      const closingStarted = Boolean(aiWindow && aiWindow.classList.contains('aos-window-closing'));
      await new Promise((resolve) => setTimeout(resolve, 240));
      const closingFinished = Boolean(aiWindow && (!aiWindow.isConnected || aiWindow.hidden || getComputedStyle(aiWindow).display === 'none'));
      const closeAnimationWorks = Boolean(close && closingStarted && closingFinished);
      return {inspected, fullscreenWorks, systemFullscreenWorks, closeAnimationWorks, passed:fullscreenWorks && systemFullscreenWorks && closeAnimationWorks && inspected.every((item) => item.present && item.cssHeight === '43px' && item.background === reference.background && item.blur !== 'none' && item.controls >= 3 && item.centerDelta <= 2 && item.titleLeft && item.iconRight)};
    })()`);
    if (!result.passed) throw new Error(`Classic window-bar smoke failed: ${JSON.stringify(result.inspected)}`);
    await cdp.send("Emulation.setDeviceMetricsOverride", {width:390,height:844,deviceScaleFactor:1,mobile:true,screenWidth:390,screenHeight:844});
    await sleep(320);
    const mobileBars = await evaluate(`(() => {
      const headers = [...document.querySelectorAll('.aos-unified-titlebar')].filter((header) => header.getClientRects().length);
      return headers.map((header) => {
        const controls = header.querySelector('.aos-unified-window-controls');
        const hb = header.getBoundingClientRect();
        const cb = controls && controls.getBoundingClientRect();
        return {inside:Boolean(cb && cb.left >= hb.left - 1 && cb.right <= hb.right + 1), height:getComputedStyle(header).height};
      });
    })()`);
    if (!mobileBars.length || mobileBars.some((item) => !item.inside || item.height !== "43px")) throw new Error(`Mobile window-bar layout failed: ${JSON.stringify(mobileBars)}`);
    console.log("PASS: Files, FileDrop, A-AI, and A-Store apps share the original A-OS title bar");
    cdp.socket.close();
    return;
  }

  if (process.env.AOS_AI_CHAT_SMOKE === "1") {
    await waitFor(`Boolean(window.AOS_AI_CHAT_BRIDGE)`, "the A-AI chat bridge");
    const result = await evaluate(`(async () => {
      const api = window.AOS_AI_CHAT_BRIDGE;
      const files = JSON.parse(localStorage.getItem("aos-files") || "[]");
      files.push({
        id: "ai-edit-smoke",
        name: "AI Notes.txt",
        type: "file",
        parent: "root",
        content: "before",
        mime: "text/plain"
      });
      localStorage.setItem("aos-files", JSON.stringify(files));
      window.dispatchEvent(new CustomEvent("aos-files-change"));

      const aiButton = [...document.querySelectorAll("button")].find((button) => button.getAttribute("aria-label") === "AI shortcut");
      if (aiButton) aiButton.click();
      await new Promise((resolve) => setTimeout(resolve, 250));
      api.refresh();
      const toolbar = document.querySelector(".sparkle-embed .aos-ai-chat-tools");
      const saved = api.saveChat({title:"Smoke Chat", transcript:"A saved A-AI chat"}, 260, 210);
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const shortcut = document.querySelector('[data-aos-ai-chat="' + CSS.escape(saved.id) + '"]');
      const chatFile = JSON.parse(localStorage.getItem("aos-files") || "[]").find((file) => file.id === saved.fileId);
      const chatWindow = api.openChat(saved);
      const sourceFile = JSON.parse(localStorage.getItem("aos-files") || "[]").find((file) => file.id === "ai-edit-smoke");
      const workspace = api.shareFile(sourceFile, chatWindow.querySelector("iframe"));
      const workspaceDraft = workspace && workspace.querySelector('textarea[aria-label="A-AI draft for AI Notes.txt"]');
      const workspaceReview = workspace && workspace.querySelector('button[aria-label="Review A-AI changes to AI Notes.txt"]');
      const editPromise = api.requestFileEdit({fileId:"ai-edit-smoke", content:"after", summary:"Smoke test edit"});
      await new Promise((resolve) => setTimeout(resolve, 80));
      const editDialog = document.querySelector(".aos-ai-file-dialog");
      const previews = editDialog ? [...editDialog.querySelectorAll("textarea")].map((item) => item.value) : [];
      const apply = editDialog && editDialog.querySelector('button[data-primary="true"]');
      if (apply) apply.click();
      const editResult = await editPromise;
      const edited = JSON.parse(localStorage.getItem("aos-files") || "[]").find((file) => file.id === "ai-edit-smoke");
      return {
        toolbar: Boolean(toolbar && toolbar.querySelector('[draggable="true"]')),
        shortcut: Boolean(shortcut && shortcut.draggable),
        chatFile: Boolean(chatFile && chatFile.name.endsWith(".aichat") && chatFile.mime === "application/x-aos-ai-chat"),
        window: Boolean(chatWindow && chatWindow.querySelector('iframe[src^="https://a-ai.web.app/"]') && chatWindow.querySelector(".aos-ai-window-share")),
        workspace: Boolean(workspace && workspaceDraft && workspaceDraft.value === "before" && workspaceReview),
        preview: previews[0] === "before" && previews[1] === "after",
        edit: Boolean(editResult.ok && edited && edited.content === "after")
      };
    })()`);
    const failed = Object.entries(result).filter(([, passed]) => !passed).map(([name]) => name);
    if (failed.length) throw new Error(`A-AI chat bridge smoke failed: ${failed.join(", ")}`);
    console.log("PASS: A-AI chats save to the desktop and Files, open as embeds, expose a shared draft, and apply confirmed file edits");
    cdp.socket.close();
    return;
  }

  if (process.env.AOS_TWEMOJI_SMOKE === "1") {
    await evaluate(`${appButton("Settings")}.click()`);
    await waitFor(`[...document.querySelectorAll("button")].some(button => button.textContent.trim() === "Power Preferences")`, "Power Preferences settings");
    await evaluate(`[...document.querySelectorAll("button")].find(button => button.textContent.trim() === "Power Preferences").click()`);
    await waitFor(`[...document.querySelectorAll("h3")].some(heading => heading.textContent.trim() === "System Emoji Pack")`, "System Emoji Pack settings");
    await waitFor(`[...document.querySelectorAll("button")].some(button => button.textContent.trim() === "Twitter / Twemoji")`, "Twitter Twemoji option");
    await evaluate(`[...document.querySelectorAll("button")].find(button => button.textContent.trim() === "Twitter / Twemoji").click()`);
    await waitFor(`localStorage.getItem("aos-active-emoji-pack") === "Twitter / Twemoji"`, "saved Twitter Twemoji selection");
    await evaluate(`window.dispatchEvent(new KeyboardEvent("keydown", {key:".",code:"Period",ctrlKey:true,bubbles:true}))`);
    await waitFor(`Boolean(document.querySelector('.aos-complete-emoji-picker'))`, "local Twemoji picker");
    await waitFor(`document.querySelector('.aos-complete-emoji-footer').textContent.includes("Twitter / Twemoji 14.0.2")`, "Twemoji picker label");
    const twemojiImage = await evaluate(`document.querySelector('.aos-complete-emoji-item img').getAttribute('src')`);
    if (!twemojiImage.includes("/assets/emojis/aos-complete/svg/")) throw new Error("Twemoji did not use the local SVG pack");
    console.log("PASS: Twitter / Twemoji settings option persists and opens the local 3,624-image pack");
    cdp.socket.close();
    return;
  }

  if (process.env.AOS_PROFILE_SMOKE === "1") {
    const result = await evaluate(`(() => {
      const api = window.AOS_USER_PROFILES;
      localStorage.setItem("aos-wallpaper", "Porto.png");
      localStorage.setItem("aos-shelf-position", "left");
      localStorage.setItem(api.passwordKey("Second User"), "SecondPassword!");
      api.activate({name:"Second User"}, true);
      if (localStorage.getItem("aos-password") !== "SecondPassword!") throw Error("Wrong second password");
      if (localStorage.getItem("aos-wallpaper") !== null) throw Error("Inherited wallpaper");
      localStorage.setItem("aos-wallpaper", "Faro.jpg");
      localStorage.setItem("aos-shelf-position", "right");
      api.activate({name:"Person"});
      if (localStorage.getItem("aos-password") !== "AosTest123!") throw Error("Wrong first password");
      if (localStorage.getItem("aos-wallpaper") !== "Porto.png") throw Error("Lost first wallpaper");
      if (localStorage.getItem("aos-shelf-position") !== "left") throw Error("Lost taskbar position");
      return true;
    })()`);
    if (!result) throw new Error("Profile switch failed");
    await evaluate("location.reload()");
    await waitFor(`Boolean(document.querySelector('input[type="password"]'))`, "password prompt after reload");
    const enterPassword = async (password) => evaluate(`(() => {
      const input = document.querySelector('input[type="password"]');
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, ${JSON.stringify(password)});
      input.dispatchEvent(new Event("input", {bubbles:true}));
      input.dispatchEvent(new Event("change", {bubbles:true}));
      const form = input.closest("form");
      form.requestSubmit();
    })()`);
    await enterPassword("SecondPassword!");
    await sleep(500);
    if (await evaluate(`Boolean(document.querySelector('.shelf'))`)) throw new Error("Another user's password unlocked this profile");
    await enterPassword("AosTest123!");
    await waitFor(`localStorage.getItem("aos-wallpaper") === "Porto.png" && Boolean(document.querySelector('.shelf'))`, "saved desktop after reload");
    const images = await evaluate(`Promise.all(["Porto.png","Faro.jpg"].map(name => new Promise(resolve => {
      const img = new Image(); img.onload = () => resolve(img.naturalWidth >= 1280); img.onerror = () => resolve(false);
      img.src = './assets/backgrounds/' + name;
    })))`);
    if (images.some(value => !value)) throw new Error("Photographic wallpaper failed to load");
    console.log("PASS: Chrome desktop boots, switches profiles, reloads saved settings and loads both photographs");
    cdp.socket.close();
    return;
  }

  if (process.env.AOS_TASKBAR_SMOKE === "1") {
    await waitFor(`Boolean(window.AOS_TASKBAR_STUDIO && document.querySelector('.shelf .aos-taskbar-resize-handle'))`, "the taskbar studio runtime");
    await evaluate(`${appButton("Settings")}.click()`);
    await waitFor(`[...document.querySelectorAll("button")].some((button) => button.textContent.trim() === "Appearance")`, "Appearance settings");
    await evaluate(`[...document.querySelectorAll("button")].find((button) => button.textContent.trim() === "Appearance").click()`);
    await waitFor(`document.querySelectorAll('[data-aos-taskbar-layout]').length === 5`, "the five taskbar layouts");
    const taskbarResult = await evaluate(`(async () => {
      const api = window.AOS_TASKBAR_STUDIO;
      localStorage.removeItem('aos-taskbar-layout');
      api.apply();
      const defaultLayout = document.querySelector('.desktop').classList.contains('aos-taskbar-layout-floating-segmented');
      api.setLayout('floating-segmented');
      api.setSize(76);
      const shelf = document.querySelector('.desktop > .shelf');
      const apps = [...shelf.querySelectorAll('.shelf-icon, .astore-shelf-button, .aos-filedrop-taskbar')];
      const first = apps[apps.length - 1];
      const second = apps.find((button) => button !== first && !['Files', 'OSInternet'].includes(button.getAttribute('aria-label')));
      const before = apps.map((button) => button.getAttribute('aria-label'));
      const transfer = new DataTransfer();
      first.dispatchEvent(new DragEvent('dragstart', {bubbles:true,dataTransfer:transfer}));
      const bounds = second.getBoundingClientRect();
      second.dispatchEvent(new DragEvent('dragover', {bubbles:true,cancelable:true,dataTransfer:transfer,clientX:bounds.right-1,clientY:bounds.top+4}));
      shelf.dispatchEvent(new DragEvent('drop', {bubbles:true,cancelable:true,dataTransfer:transfer}));
      first.dispatchEvent(new DragEvent('dragend', {bubbles:true,dataTransfer:transfer}));
      const after = [...shelf.querySelectorAll('.shelf-icon, .astore-shelf-button, .aos-filedrop-taskbar')].map((button) => button.getAttribute('aria-label'));
      const search = shelf.querySelector('.search-pill');
      const status = shelf.querySelector('.status');
      const launcher = shelf.querySelector('.launcher-button');
      const controlTarget = shelf.querySelector('[data-aos-taskbar-drag="ready"]:not(.search-pill)');
      const controlBefore = [...shelf.querySelectorAll('[data-aos-taskbar-drag="ready"]')].indexOf(search);
      const controlTransfer = new DataTransfer();
      search.dispatchEvent(new DragEvent('dragstart', {bubbles:true,dataTransfer:controlTransfer}));
      const controlBounds = controlTarget.getBoundingClientRect();
      controlTarget.dispatchEvent(new DragEvent('dragover', {bubbles:true,cancelable:true,dataTransfer:controlTransfer,clientX:controlBounds.left+1,clientY:controlBounds.top+4}));
      shelf.dispatchEvent(new DragEvent('drop', {bubbles:true,cancelable:true,dataTransfer:controlTransfer}));
      search.dispatchEvent(new DragEvent('dragend', {bubbles:true,dataTransfer:controlTransfer}));
      const controlAfter = [...shelf.querySelectorAll('[data-aos-taskbar-drag="ready"]')].indexOf(search);
      const pointerSource = shelf.querySelector(':scope > .status');
      const pointerTarget = shelf.querySelector(':scope > .launcher-button');
      const pointerItems = () => [...shelf.querySelectorAll('[data-aos-taskbar-drag="ready"]')];
      const pointerBefore = pointerItems().indexOf(pointerSource);
      const pointerStart = pointerSource.getBoundingClientRect();
      const pointerDestination = pointerTarget.getBoundingClientRect();
      pointerSource.dispatchEvent(new PointerEvent('pointerdown', {bubbles:true,cancelable:true,button:0,buttons:1,pointerId:71,pointerType:'mouse',isPrimary:true,clientX:pointerStart.left+pointerStart.width/2,clientY:pointerStart.top+pointerStart.height/2}));
      window.dispatchEvent(new PointerEvent('pointermove', {bubbles:true,cancelable:true,button:-1,buttons:1,pointerId:71,pointerType:'mouse',isPrimary:true,clientX:pointerDestination.left+1,clientY:pointerDestination.top+pointerDestination.height/2}));
      await new Promise((resolve) => setTimeout(resolve, 80));
      const pointerDuring = pointerItems().indexOf(pointerSource);
      window.dispatchEvent(new PointerEvent('pointerup', {bubbles:true,cancelable:true,button:0,buttons:0,pointerId:71,pointerType:'mouse',isPrimary:true,clientX:pointerDestination.left+1,clientY:pointerDestination.top+pointerDestination.height/2}));
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const pointerAfter = pointerItems().indexOf(pointerSource);
      const pointerReorder = pointerBefore !== pointerAfter && pointerDuring === pointerAfter && JSON.parse(localStorage.getItem('aos-taskbar-order') || '[]').indexOf('control:status') === pointerAfter;
      const desktopDropSource = apps.find((button) => !['Files', 'OSInternet', 'Settings'].includes(button.getAttribute('aria-label')));
      const desktopDropLabel = desktopDropSource && desktopDropSource.getAttribute('aria-label');
      const desktop = document.querySelector('.desktop');
      const blockedDropSelector = '.shelf, #aos-desktop-widgets-layer, .system-window, .aos-sys-search, .quick, .sparkle-embed, .aos-child-launcher, .aos-family-app';
      const dropCandidates = [
        {x: 24, y: 52},
        {x: innerWidth - 24, y: 52},
        {x: 24, y: innerHeight - 150},
        {x: innerWidth - 24, y: innerHeight - 150}
      ];
      const desktopDropPoint = dropCandidates.find((point) => {
        const target = document.elementFromPoint(point.x, point.y);
        return target && desktop.contains(target) && !target.closest(blockedDropSelector);
      });
      let pointerDesktopDrop = false;
      if (desktopDropSource && desktopDropLabel && desktopDropPoint) {
        const existingShortcuts = JSON.parse(localStorage.getItem('aos-taskbar-desktop-shortcuts') || '[]').filter((shortcut) => shortcut.label !== desktopDropLabel);
        localStorage.setItem('aos-taskbar-desktop-shortcuts', JSON.stringify(existingShortcuts));
        const desktopDropStart = desktopDropSource.getBoundingClientRect();
        desktopDropSource.dispatchEvent(new PointerEvent('pointerdown', {bubbles:true,cancelable:true,button:0,buttons:1,pointerId:75,pointerType:'mouse',isPrimary:true,clientX:desktopDropStart.left+desktopDropStart.width/2,clientY:desktopDropStart.top+desktopDropStart.height/2}));
        window.dispatchEvent(new PointerEvent('pointermove', {bubbles:true,cancelable:true,button:-1,buttons:1,pointerId:75,pointerType:'mouse',isPrimary:true,clientX:desktopDropPoint.x,clientY:desktopDropPoint.y}));
        await new Promise((resolve) => setTimeout(resolve, 80));
        window.dispatchEvent(new PointerEvent('pointerup', {bubbles:true,cancelable:true,button:0,buttons:0,pointerId:75,pointerType:'mouse',isPrimary:true,clientX:desktopDropPoint.x,clientY:desktopDropPoint.y}));
        await new Promise((resolve) => requestAnimationFrame(resolve));
        const shortcutRecord = JSON.parse(localStorage.getItem('aos-taskbar-desktop-shortcuts') || '[]').find((shortcut) => shortcut.label === desktopDropLabel);
        const shortcutElement = [...document.querySelectorAll('.aos-taskbar-desktop-shortcut')].find((button) => button.dataset.aosAppLabel === desktopDropLabel);
        pointerDesktopDrop = Boolean(shortcutRecord && shortcutElement && !document.querySelector('.aos-taskbar-pointer-ghost') && !desktop.classList.contains('aos-desktop-app-drop-ready'));
      }
      const settings = ${appButton("Settings")};
      const icon = settings.querySelector('img') ? settings.querySelector('img').src : '';
      api.createDesktopShortcut('Settings', icon, 500, 180);
      api.addShortcutFile('Settings', icon);
      api.addBrowserPin('Settings', icon);
      const layer = document.querySelector('#aos-desktop-widgets-layer');
      const weatherWidget = layer.querySelector('[data-aos-widget-kind="weather"]');
      const weatherFrame = weatherWidget && weatherWidget.querySelector('iframe[title="A-OS Weather Station"]');
      const weatherFrameRect = weatherFrame && weatherFrame.getBoundingClientRect();
      const weatherFrameStyle = weatherFrame && getComputedStyle(weatherFrame);
      const widgetWeatherUrl = Boolean(weatherFrame && weatherFrame.src === 'https://a-os--weather.oneapp.dev/w' && weatherWidget.querySelector('.aos-modern-weather') && weatherFrameRect.width > 200 && weatherFrameRect.height > 70 && weatherFrameStyle.display !== 'none' && weatherFrameStyle.visibility !== 'hidden' && Number(weatherFrameStyle.opacity) > 0);
      const clockWidget = layer.querySelector('[data-aos-widget-kind="clock"]');
      const widgetClockModern = Boolean(clockWidget && clockWidget.querySelector('.aos-modern-clock time') && clockWidget.querySelector('[data-clock-action="stopwatch"]') && clockWidget.querySelector('[data-clock-action="alarm"]'));
      localStorage.removeItem('aos-clock-stopwatch');
      localStorage.removeItem('aos-clock-alarms');
      clockWidget.querySelector('[data-clock-action="stopwatch"]').click();
      await new Promise((resolve) => setTimeout(resolve, 60));
      let clockPanel = clockWidget.querySelector('.aos-clock-panel[data-mode="stopwatch"]:not([hidden])');
      clockPanel.querySelector('[data-clock-command="stopwatch-toggle"]').click();
      await new Promise((resolve) => setTimeout(resolve, 260));
      clockPanel.querySelector('[data-clock-command="stopwatch-toggle"]').click();
      const stopwatchState = JSON.parse(localStorage.getItem('aos-clock-stopwatch') || '{}');
      const stopwatchFunctional = Number(stopwatchState.elapsed) >= 150 && stopwatchState.running === false && clockPanel.querySelector('[data-stopwatch-time]').textContent !== '00:00.0';
      clockPanel.querySelector('[data-clock-command="stopwatch-reset"]').click();
      clockPanel.querySelector('[data-clock-command="close"]').click();
      clockWidget.querySelector('[data-clock-action="alarm"]').click();
      await new Promise((resolve) => setTimeout(resolve, 60));
      clockPanel = clockWidget.querySelector('.aos-clock-panel[data-mode="alarm"]:not([hidden])');
      const alarmTime = new Date(Date.now() + 5 * 60 * 1000);
      const alarmValue = String(alarmTime.getHours()).padStart(2, '0') + ':' + String(alarmTime.getMinutes()).padStart(2, '0');
      clockPanel.querySelector('input[type="time"]').value = alarmValue;
      clockPanel.querySelector('[data-clock-command="alarm-save"]').click();
      const alarmState = JSON.parse(localStorage.getItem('aos-clock-alarms') || '[]');
      const alarmFunctional = alarmState.some((alarm) => alarm.time === alarmValue && alarm.enabled === true) && Boolean(clockPanel.querySelector('[data-alarm-id]'));
      clockPanel.querySelector('[data-clock-command="alarm-remove"]').click();
      clockPanel.querySelector('[data-clock-command="close"]').click();
      const widgetClockFunctional = stopwatchFunctional && alarmFunctional;
      const widgetControls = Boolean(weatherWidget && clockWidget && [weatherWidget, clockWidget].every((widget) => widget.querySelector(':scope > [data-aos-widget-move]') && widget.querySelector(':scope > [data-aos-widget-resize]')));
      const moveHandle = clockWidget.querySelector(':scope > [data-aos-widget-move]');
      const moveRecordBefore = JSON.parse(localStorage.getItem('aos-desktop-widgets') || '[]').find((widget) => widget.id === clockWidget.dataset.aosWidgetId);
      const moveStart = moveHandle.getBoundingClientRect();
      moveHandle.dispatchEvent(new PointerEvent('pointerdown', {bubbles:true,cancelable:true,button:0,buttons:1,pointerId:74,pointerType:'mouse',isPrimary:true,clientX:moveStart.left+moveStart.width/2,clientY:moveStart.top+moveStart.height/2}));
      window.dispatchEvent(new PointerEvent('pointermove', {bubbles:true,cancelable:true,button:-1,buttons:1,pointerId:74,pointerType:'mouse',isPrimary:true,clientX:moveStart.left+moveStart.width/2-28,clientY:moveStart.top+moveStart.height/2+16}));
      window.dispatchEvent(new PointerEvent('pointerup', {bubbles:true,cancelable:true,button:0,buttons:0,pointerId:74,pointerType:'mouse',isPrimary:true,clientX:moveStart.left+moveStart.width/2-28,clientY:moveStart.top+moveStart.height/2+16}));
      await new Promise((resolve) => setTimeout(resolve, 120));
      const moveRecordAfter = JSON.parse(localStorage.getItem('aos-desktop-widgets') || '[]').find((widget) => widget.id === clockWidget.dataset.aosWidgetId);
      const widgetMove = Boolean(moveRecordBefore && moveRecordAfter && Math.abs(moveRecordAfter.x - moveRecordBefore.x) >= 20 && Math.abs(moveRecordAfter.y - moveRecordBefore.y) >= 10);
      const resizeHandle = clockWidget.querySelector(':scope > [data-aos-widget-resize]');
      const resizeBefore = clockWidget.getBoundingClientRect();
      const resizeStart = resizeHandle.getBoundingClientRect();
      resizeHandle.dispatchEvent(new PointerEvent('pointerdown', {bubbles:true,cancelable:true,button:0,buttons:1,pointerId:73,pointerType:'mouse',isPrimary:true,clientX:resizeStart.left+resizeStart.width/2,clientY:resizeStart.top+resizeStart.height/2}));
      window.dispatchEvent(new PointerEvent('pointermove', {bubbles:true,cancelable:true,button:-1,buttons:1,pointerId:73,pointerType:'mouse',isPrimary:true,clientX:resizeStart.left+resizeStart.width/2-34,clientY:resizeStart.top+resizeStart.height/2+24}));
      window.dispatchEvent(new PointerEvent('pointerup', {bubbles:true,cancelable:true,button:0,buttons:0,pointerId:73,pointerType:'mouse',isPrimary:true,clientX:resizeStart.left+resizeStart.width/2-34,clientY:resizeStart.top+resizeStart.height/2+24}));
      await new Promise((resolve) => setTimeout(resolve, 120));
      const resizeAfter = clockWidget.getBoundingClientRect();
      const resizedClockRecord = JSON.parse(localStorage.getItem('aos-desktop-widgets') || '[]').find((widget) => widget.id === clockWidget.dataset.aosWidgetId);
      const widgetResize = Boolean(resizeAfter.width <= resizeBefore.width - 30 && resizeAfter.height >= resizeBefore.height + 20 && resizedClockRecord && Math.abs(resizedClockRecord.width - resizeAfter.width) < 2 && Math.abs(resizedClockRecord.height - resizeAfter.height) < 2);
      layer.querySelectorAll('.aos-taskbar-smoke-widget').forEach((item) => item.remove());
      for (const name of ['Smoke one', 'Smoke two']) {
        const widget = document.createElement('div');
        widget.className = 'aos-taskbar-smoke-widget';
        widget.style.cssText = 'position:absolute;left:24px;top:24px;width:190px;height:100px;background:#fff;';
        widget.innerHTML = '<span class="truncate">' + name + '</span>';
        layer.appendChild(widget);
      }
      localStorage.removeItem('aos-widget-safe-positions');
      await new Promise((resolve) => requestAnimationFrame(resolve));
      api.resolveWidgets();
      await new Promise((resolve) => setTimeout(resolve, 260));
      const widgets = [...layer.querySelectorAll('.aos-taskbar-smoke-widget')].map((item) => item.getBoundingClientRect());
      const reservedElements = [...document.querySelectorAll('.desktop-files > button, .desk-shortcut, .wallmark img, .aos-widget-launcher, .shelf')];
      const reserved = reservedElements.map((item) => item.getBoundingClientRect());
      const overlap = (a, b) => a.left < b.right + 1 && a.right + 1 > b.left && a.top < b.bottom + 1 && a.bottom + 1 > b.top;
      const widgetSafe = widgets.length === 2 && !overlap(widgets[0], widgets[1]) && widgets.every((widget) => reserved.every((item) => !overlap(widget, item)));
      const soundFiles = JSON.parse(localStorage.getItem('aos-files') || '[]');
      const soundResponses = await Promise.all(['/assets/sounds/aos-4-notification.wav', '/assets/sounds/aos-4-ringtone.wav'].map((url) => fetch(url)));
      const customPointerControl = document.querySelector('.aos-custom-pointer-setting');
      localStorage.setItem('aos-show-system-status-bar', 'true');
      document.querySelector('.desktop').classList.add('aos-status-bar-visible');
      const menuText = (name) => {
        const trigger = document.querySelector('[data-status-action="' + name + '"]');
        trigger.click();
        return [...document.querySelector('[data-status-menu="' + name + '"]').querySelectorAll('[role="menuitem"]')].map((item) => item.textContent.trim());
      };
      const openBoxMenu = menuText('openbox');
      const fileMenu = menuText('files');
      const editMenu = menuText('edit');
      document.body.click();
      document.querySelector('[data-status-action="openbox"]').click();
      document.querySelector('[data-status-command="open-terminal"]').click();
      await new Promise((resolve) => setTimeout(resolve, 200));
      const terminalOpened = ${appButton("Terminal")}.classList.contains('state-open');
      document.querySelector('[data-status-action="files"]').click();
      document.querySelector('[data-status-command="open-files"]').click();
      await new Promise((resolve) => setTimeout(resolve, 200));
      const filesOpened = ${appButton("Files")}.classList.contains('state-open');
      document.querySelector('[data-status-action="edit"]').click();
      document.querySelector('[data-status-command="hide-status-bar"]').click();
      const statusBarHidden = !document.querySelector('.desktop').classList.contains('aos-status-bar-visible');
      localStorage.setItem('aos-show-system-status-bar', 'true');
      document.querySelector('.desktop').classList.add('aos-status-bar-visible');

      const isAbove = (overlay, anchor) => {
        if (!overlay || !anchor) return false;
        const panel = overlay.getBoundingClientRect();
        const control = anchor.getBoundingClientRect();
        const centre = control.left + control.width / 2;
        return panel.bottom <= control.top - 4 && panel.left <= centre && panel.right >= centre;
      };
      const overlaySnapshot = (overlay, anchor, ok) => overlay ? {
        panel: Object.fromEntries(['left','top','right','bottom'].map((key) => [key, Math.round(overlay.getBoundingClientRect()[key])])),
        anchor: Object.fromEntries(['left','top','right','bottom'].map((key) => [key, Math.round(anchor.getBoundingClientRect()[key])])),
        key: overlay.dataset.aosTaskbarAnchor,
        ok
      } : null;
      search.click();
      await new Promise((resolve) => setTimeout(resolve, 300));
      api.positionOverlays();
      const searchPanel = document.querySelector('.aos-sys-search:not([hidden])');
      const searchAbove = isAbove(searchPanel, search) && searchPanel.dataset.aosTaskbarAnchor === 'control:search';
      const searchDetail = overlaySnapshot(searchPanel, search, searchAbove);
      searchPanel.querySelector('[data-sys-search-close]').click();

      status.click();
      await new Promise((resolve) => setTimeout(resolve, 300));
      api.positionOverlays();
      const quickPanel = document.querySelector('.quick');
      const quickAbove = isAbove(quickPanel, status) && quickPanel.dataset.aosTaskbarAnchor === 'control:status';
      const quickDetail = overlaySnapshot(quickPanel, status, quickAbove);
      const statusNetwork = status.querySelector('.aos-network-signal');
      const quickNetwork = quickPanel.querySelector('.aos-network-signal');
      const validNetworkSignal = (signal) => Boolean(signal && signal.children.length === 4 && ['true', 'false'].includes(signal.dataset.online) && /^[0-4]$/.test(signal.dataset.level || '') && signal.getAttribute('aria-label'));
      const validNetworkSignals = validNetworkSignal(statusNetwork) && validNetworkSignal(quickNetwork);
      window.dispatchEvent(new Event('offline'));
      const offlineNetworkSignal = [statusNetwork, quickNetwork].every((signal) => signal.dataset.online === 'false' && signal.dataset.level === '0' && signal.getAttribute('aria-label') === 'No internet connection') && getComputedStyle(statusNetwork, '::before').content !== 'none';
      window.dispatchEvent(new Event('online'));
      const networkSignal = validNetworkSignals && offlineNetworkSignal;
      const quickTiles = [...quickPanel.querySelectorAll('.quick-tiles > button')];
      const quickSource = quickTiles[quickTiles.length - 1];
      const quickTarget = quickTiles[0];
      const quickBefore = [...quickPanel.querySelectorAll('.quick-tiles > button')].indexOf(quickSource);
      const quickStart = quickSource.getBoundingClientRect();
      const quickDestination = quickTarget.getBoundingClientRect();
      quickSource.dispatchEvent(new PointerEvent('pointerdown', {bubbles:true,cancelable:true,button:0,buttons:1,pointerId:72,pointerType:'mouse',isPrimary:true,clientX:quickStart.left+quickStart.width/2,clientY:quickStart.top+quickStart.height/2}));
      window.dispatchEvent(new PointerEvent('pointermove', {bubbles:true,cancelable:true,button:-1,buttons:1,pointerId:72,pointerType:'mouse',isPrimary:true,clientX:quickDestination.left+1,clientY:quickDestination.top+quickDestination.height/2}));
      await new Promise((resolve) => setTimeout(resolve, 80));
      const quickDuring = [...quickPanel.querySelectorAll('.quick-tiles > button')].indexOf(quickSource);
      window.dispatchEvent(new PointerEvent('pointerup', {bubbles:true,cancelable:true,button:0,buttons:0,pointerId:72,pointerType:'mouse',isPrimary:true,clientX:quickDestination.left+1,clientY:quickDestination.top+quickDestination.height/2}));
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const quickAfter = [...quickPanel.querySelectorAll('.quick-tiles > button')].indexOf(quickSource);
      const quickPointerReorder = quickBefore !== quickAfter && quickDuring === quickAfter;
      status.click();

      const ai = shelf.querySelector('[aria-label="AI shortcut"]');
      ai.click();
      await new Promise((resolve) => setTimeout(resolve, 300));
      api.positionOverlays();
      const aiPanel = document.querySelector('.sparkle-embed');
      const aiAbove = isAbove(aiPanel, ai) && aiPanel.dataset.aosTaskbarAnchor === 'control:ai';
      const aiDetail = overlaySnapshot(aiPanel, ai, aiAbove);
      if (aiPanel) aiPanel.querySelector(':scope > button').click();
      const widgetLauncher = document.querySelector('.desktop > .aos-widget-launcher');
      localStorage.removeItem('aos-widget-launcher-position');
      const launcherDesktopRect = document.querySelector('.desktop').getBoundingClientRect();
      const widgetLauncherStart = widgetLauncher.getBoundingClientRect();
      const launcherTargetLeft = widgetLauncherStart.left - launcherDesktopRect.left < launcherDesktopRect.width / 2 ? launcherDesktopRect.width - 112 : 72;
      const launcherTargetTop = 110;
      widgetLauncher.dispatchEvent(new PointerEvent('pointerdown', {bubbles:true,cancelable:true,button:0,buttons:1,pointerId:73,pointerType:'mouse',isPrimary:true,clientX:widgetLauncherStart.left+widgetLauncherStart.width/2,clientY:widgetLauncherStart.top+widgetLauncherStart.height/2}));
      window.dispatchEvent(new PointerEvent('pointermove', {bubbles:true,cancelable:true,button:-1,buttons:1,pointerId:73,pointerType:'mouse',isPrimary:true,clientX:launcherDesktopRect.left+launcherTargetLeft+widgetLauncherStart.width/2,clientY:launcherDesktopRect.top+launcherTargetTop+widgetLauncherStart.height/2}));
      await new Promise((resolve) => setTimeout(resolve, 80));
      window.dispatchEvent(new PointerEvent('pointerup', {bubbles:true,cancelable:true,button:0,buttons:0,pointerId:73,pointerType:'mouse',isPrimary:true,clientX:launcherDesktopRect.left+launcherTargetLeft+widgetLauncherStart.width/2,clientY:launcherDesktopRect.top+launcherTargetTop+widgetLauncherStart.height/2}));
      await new Promise((resolve) => setTimeout(resolve, 300));
      const widgetLauncherEnd = widgetLauncher.getBoundingClientRect();
      const savedLauncherPosition = JSON.parse(localStorage.getItem('aos-widget-launcher-position') || 'null');
      window.AOS_WIDGETS.refresh();
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const widgetLauncherReapplied = widgetLauncher.getBoundingClientRect();
      const widgetLauncherMove = Boolean(savedLauncherPosition && widgetLauncher.dataset.aosWidgetLauncherPositioned === 'true' && !widgetLauncher.classList.contains('aos-widget-launcher-moving') && (Math.abs(widgetLauncherEnd.left - widgetLauncherStart.left) > 20 || Math.abs(widgetLauncherEnd.top - widgetLauncherStart.top) > 20) && Math.abs(widgetLauncherReapplied.left - widgetLauncherEnd.left) < 2 && Math.abs(widgetLauncherReapplied.top - widgetLauncherEnd.top) < 2);
      widgetLauncher.click();
      await new Promise((resolve) => setTimeout(resolve, 180));
      const widgetHubHeading = [...document.querySelectorAll('h1,h2,h3')].find((heading) => heading.textContent.trim() === 'Desktop Widgets Hub');
      const widgetHub = Boolean(widgetLauncher && widgetLauncher.getAttribute('aria-label') === 'Add widgets' && widgetHubHeading);
      if (widgetHubHeading) {
        const hub = widgetHubHeading.closest('section, [role="dialog"], .fixed') || widgetHubHeading.parentElement;
        const closeHub = [...hub.querySelectorAll('button')].find((button) => /close|done/i.test((button.getAttribute('aria-label') || '') + ' ' + button.textContent));
        if (closeHub) closeHub.click();
      }
      return {
        referenceHidden: !document.querySelector('.aos-taskbar-reference'),
        defaultLayout,
        layout: document.querySelector('.desktop').classList.contains('aos-taskbar-layout-floating-segmented'),
        size: localStorage.getItem('aos-taskbar-size') === '76',
        reorder: before.join('|') !== after.join('|'),
        draggable: apps.every((button) => button.draggable),
        controlReorder: controlBefore !== controlAfter,
        pointerReorder,
        pointerDesktopDrop,
        quickPointerReorder,
        controlsDraggable: [search, status, launcher].every((item) => item && item.draggable),
        pointerSort: search && search.dataset.aosPointerSort === 'ready',
        customPointer: Boolean(window.AOS_POINTERS && customPointerControl && customPointerControl.querySelector('input[type="file"][data-aos-allowed-picker="true"]:not(:disabled)')),
        shortcut: Boolean(document.querySelector('.aos-taskbar-desktop-shortcut')),
        file: JSON.parse(localStorage.getItem('aos-files') || '[]').some((file) => file.name === 'Settings.aoslink'),
        pins: JSON.parse(localStorage.getItem('aos-taskbar-browser-pins') || '[]').some((pin) => pin.label === 'Settings'),
        widgets: widgetSafe,
        widgetWeatherUrl,
        widgetClockModern,
        widgetClockFunctional,
        widgetLauncher: Boolean(widgetLauncher),
        widgetLauncherMove,
        widgetHub,
        widgetControls,
        widgetMove,
        widgetResize,
        status: Boolean(document.querySelector('.status.aos-status-modern .aos-status-date')),
        networkSignal,
        networkDetail: networkSignal ? null : {
          status: statusNetwork ? statusNetwork.outerHTML : null,
          quick: quickNetwork ? quickNetwork.outerHTML : null,
          quickWifiCount: quickPanel.querySelectorAll('.wifi-icon').length
        },
        handle: Boolean(document.querySelector('.aos-taskbar-resize-handle')),
        overlays: searchAbove && quickAbove && aiAbove,
        overlayDetail: {
          search: searchDetail,
          quick: quickDetail,
          ai: aiDetail
        },
        statusMenus: JSON.stringify(openBoxMenu) === JSON.stringify(['Files', 'Terminal', 'Exit A-OS', 'Exit OpenBox']) && JSON.stringify(fileMenu) === JSON.stringify(['Files', 'New Folder', 'New File', 'A-OS Folder', 'Root', 'Reload']) && JSON.stringify(editMenu) === JSON.stringify(['Settings', 'Change Background', 'Hide Status Bar', 'Lock']),
        statusMenuActions: terminalOpened && filesOpened && statusBarHidden,
        sounds: localStorage.getItem('aos-notification-tone') === 'file:aos-4-default-notification' && localStorage.getItem('aos-ringtone-tone') === 'file:aos-4-default-ringtone' && soundFiles.some((file) => file.id === 'aos-4-default-notification' && file.parent === 'os-root' && file.mime === 'audio/wav' && /\.wav$/i.test(file.name)) && soundFiles.some((file) => file.id === 'aos-4-default-ringtone' && file.parent === 'os-root' && file.mime === 'audio/wav' && /\.wav$/i.test(file.name)) && soundResponses.every((response) => response.ok),
        widgetDetail: widgetSafe ? null : {
          widgets: widgets.map((rect) => ({left:rect.left,top:rect.top,right:rect.right,bottom:rect.bottom})),
          hits: reservedElements.filter((item, index) => widgets.some((widget) => overlap(widget, reserved[index]))).map((item) => {
            const rect = item.getBoundingClientRect();
            return {name:item.getAttribute('aria-label') || item.className,left:rect.left,top:rect.top,right:rect.right,bottom:rect.bottom};
          }),
          dragging: layer.dataset.aosWidgetDragging || '',
          reservedCount: reserved.length,
          saved: localStorage.getItem('aos-widget-safe-positions'),
          desktop: (() => { const rect = document.querySelector('.desktop').getBoundingClientRect(); return {left:rect.left,top:rect.top,width:rect.width,height:rect.height}; })()
        }
      };
    })()`);
    const taskbarChecks = ["referenceHidden", "defaultLayout", "layout", "size", "reorder", "draggable", "controlReorder", "pointerReorder", "pointerDesktopDrop", "quickPointerReorder", "controlsDraggable", "pointerSort", "customPointer", "shortcut", "file", "pins", "widgets", "widgetWeatherUrl", "widgetClockModern", "widgetClockFunctional", "widgetLauncher", "widgetLauncherMove", "widgetHub", "widgetControls", "widgetMove", "widgetResize", "status", "networkSignal", "handle", "overlays", "statusMenus", "statusMenuActions", "sounds"];
    if (taskbarChecks.some((key) => taskbarResult[key] !== true)) {
      throw new Error(`Taskbar studio regression: ${JSON.stringify(taskbarResult)}`);
    }
    await evaluate(`${appButton("OSInternet")}.click()`);
    await waitFor(`Boolean(document.querySelector('.browser-bookmarks .aos-app-browser-pin'))`, "the app pin inside OSInternet");
    console.log("PASS: A-OS 4.0 taskbar controls, pointer desktop drops, anchored overlays, OpenBox menus, sounds, resizing, Files/browser drops and widget collision avoidance");
    cdp.socket.close();
    return;
  }

  if (nativeIso) {
    await evaluate(`document.querySelector(".shelf button.status").click()`);
    await waitFor(`Boolean(document.querySelector(".quick"))`, "the ISO quick settings panel");
    await waitFor(
      `Boolean(document.querySelector('.quick label[data-aos-hardware-control="volume"] input[type="range"]'))`,
      "the native sound control"
    );
    await waitFor(
      `Boolean(document.querySelector('.quick label[data-aos-hardware-control="brightness"] input[type="range"]'))`,
      "the native brightness control"
    );
    await evaluate(`document.querySelector(".shelf button.status").click()`);
  }

  await waitFor(`${appButton("FileDrop")} != null`, "the FileDrop desktop app");
  await evaluate(`${appButton("FileDrop")}.click()`);
  await waitFor(
    `Boolean(document.querySelector('.aos-filedrop-window:not([hidden])') && document.querySelector('.aos-filedrop-taskbar'))`,
    "FileDrop to open in a window and appear on the taskbar"
  );
  const fileDropBrowser = await evaluate(`(async () => {
    const upload = document.querySelector('.aos-filedrop-window [data-fd-upload]');
    const picker = document.querySelector('.aos-filedrop-window [data-fd-upload-input]');
    const windowRect = document.querySelector('.aos-filedrop-window').getBoundingClientRect();
    await window.AOS_FILEDROP.importFiles([new File(['FileDrop browser test'], 'browser-filedrop.txt', {type:'text/plain'})]);
    const files = JSON.parse(localStorage.getItem('aos-files') || '[]');
    return {
      noExe: document.querySelector('.aos-filedrop-window').textContent.includes('No app or EXE needed'),
      upload: Boolean(upload),
      picker: Boolean(picker && picker.dataset.aosAllowedPicker === 'true' && !picker.disabled),
      fits: windowRect.top >= 0 && windowRect.bottom <= innerHeight,
      bounds: {top: windowRect.top, bottom: windowRect.bottom, height: windowRect.height, viewport: innerHeight},
      imported: files.some((file) => file.name === 'browser-filedrop.txt' && file.parent === 'downloads')
    };
  })()`);
  if (fileDropBrowser.noExe || !fileDropBrowser.upload || !fileDropBrowser.picker || !fileDropBrowser.fits || !fileDropBrowser.imported) {
    throw new Error(`FileDrop browser mode regression: ${JSON.stringify(fileDropBrowser)}`);
  }
  await evaluate(`(() => {
    const toggle = document.querySelector('.aos-filedrop-window [data-fd-enabled]');
    if (!toggle.checked) toggle.click();
  })()`);
  await waitFor(
    `document.querySelector('.aos-filedrop-window [data-fd-enabled]').checked && JSON.parse(localStorage.getItem('aos-filedrop-browser-state') || '{}').enabled === true`,
    "FileDrop to stay enabled in browser mode"
  );
  await evaluate(`document.querySelector('.aos-filedrop-window [data-fd-close]').click()`);
  await waitFor(
    `document.querySelector('.aos-filedrop-window').hidden && !document.querySelector('.aos-filedrop-taskbar')`,
    "FileDrop to close and leave the taskbar"
  );

  await evaluate(`document.dispatchEvent(new KeyboardEvent("keydown", {key:"s",code:"KeyS",ctrlKey:true,bubbles:true,cancelable:true}))`);
  await waitFor(`Boolean(document.querySelector('.aos-screenshot-selector'))`, "Ctrl+S screenshot selection");
  await evaluate(`(() => {
    const selector = document.querySelector('.aos-screenshot-selector');
    selector.dispatchEvent(new PointerEvent('pointerdown', {bubbles:true,button:0,clientX:80,clientY:90,pointerId:31}));
    selector.dispatchEvent(new PointerEvent('pointermove', {bubbles:true,buttons:1,clientX:420,clientY:310,pointerId:31}));
    selector.dispatchEvent(new PointerEvent('pointerup', {bubbles:true,button:0,clientX:420,clientY:310,pointerId:31}));
  })()`);
  await waitFor(
    `Boolean(document.querySelector('.aos-screenshot-window:not([hidden]) canvas') && document.querySelector('.aos-screenshot-window canvas').width > 100)`,
    "the screenshot crop-and-paint window",
    30000
  );
  await evaluate(`document.querySelector('.aos-screenshot-window [data-screenshot-save]').click()`);
  await waitFor(
    `JSON.parse(localStorage.getItem('aos-files') || '[]').some(file => /^Screenshot .*\\.png$/.test(file.name) && file.source === 'A-OS Screenshot Studio')`,
    "the screenshot saved in A-OS Files"
  );
  await evaluate(`document.querySelector('.aos-screenshot-window [data-screenshot-close]').click()`);

  for (const label of requiredApps) {
    await waitFor(`${appButton(label)} != null`, `${label} on the taskbar`);
    await evaluate(`${appButton(label)}.click()`);
    await waitFor(`${appButton(label)}.classList.contains("state-open")`, `${label} to open`);
  }

  await waitFor(
    `JSON.parse(localStorage.getItem("aos-files") || "[]").some((file) => file.name === "A-OS Desktop.iso" && file.icon === "ISO.png")`,
    "the custom ISO extension mapping"
  );
  const isoIconResponse = await evaluate(`fetch("./assets/icons/ISO.png").then((response) => ({
    ok: response.ok,
    contentType: response.headers.get("content-type") || "",
    size: Number(response.headers.get("content-length") || 0)
  }))`);
  if (!isoIconResponse.ok || !isoIconResponse.contentType.includes("image/png") || isoIconResponse.size < 1000) {
    throw new Error(`The custom ISO icon did not load correctly: ${JSON.stringify(isoIconResponse)}`);
  }

  await evaluate(`${appButton("Settings")}.click()`);
  await waitFor(`[...document.querySelectorAll("button")].some((button) => button.textContent.trim() === "Appearance")`, "Appearance settings");
  await evaluate(`[...document.querySelectorAll("button")].find((button) => button.textContent.trim() === "Appearance").click()`);
  await waitFor(
    `["Porto", "Faro"].every((name) => [...document.querySelectorAll(".wall-grid button span")].some((item) => item.textContent.trim() === name))`,
    "the restored Porto and Faro wallpapers"
  );
  const wallpaperPaths = await evaluate(`[
    window.getSystemWallpaper("Porto.png"),
    window.getSystemWallpaper("Faro.jpg")
  ]`);
  if (!wallpaperPaths[0].endsWith("/assets/backgrounds/Porto.png") || !wallpaperPaths[1].endsWith("/assets/backgrounds/Faro.jpg")) {
    throw new Error(`Restored wallpaper resolver returned unexpected paths: ${wallpaperPaths.join(", ")}`);
  }

  await waitFor(
    `Boolean(window.AOS_FAMILY_DEVICE && typeof window.AOS_FAMILY_DEVICE.open === "function")`,
    "the A-OS 3.5 Family Device runtime"
  );
  await evaluate("window.AOS_FAMILY_DEVICE.open()");
  await waitFor(
    `Boolean(document.querySelector("#aos-family-app") && document.querySelector("#aos-family-app").textContent.includes("Family Device"))`,
    "the Family Device app"
  );
  await evaluate(`document.querySelector("#aos-family-app [data-family-close]").click()`);
  await waitFor(`!document.querySelector("#aos-family-app")`, "the Family Device app to close");

  const syncResponse = await evaluate(`fetch("/api/a-applications-sync").then(async (response) => ({
    status: response.status,
    contentType: response.headers.get("content-type") || "",
    body: await response.text()
  }))`);
  if (syncResponse.status !== 401 || !syncResponse.contentType.includes("application/json") || !syncResponse.body.trim().startsWith("{")) {
    throw new Error(`Account restore did not return a JSON response: ${JSON.stringify(syncResponse)}`);
  }

  const storeWindowResult = await evaluate(`(() => {
    const app = {
      slug: "smoke-window-app",
      name: "Smoke Window App",
      description: "A window lifecycle check",
      category: "Tools",
      version: "1.0.0",
      logo: "/assets/icons/Code.png",
      files: {"index.html": "<!doctype html><title>Smoke</title><main>Store app is running</main>"}
    };
    window.AOS_STORE_PLATFORM.installApp(app);
    window.AOS_STORE_PLATFORM.openApp(app);
    const layer = document.querySelector('[data-a-store-slug="smoke-window-app"]');
    const header = layer && layer.querySelector(".astore-window-head");
    if (!layer || !header) throw Error("A-Store app did not create its own window");
    const start = layer.getBoundingClientRect();
    header.dispatchEvent(new PointerEvent("pointerdown", {bubbles:true,button:0,clientX:start.left+40,clientY:start.top+20,pointerId:4}));
    window.dispatchEvent(new PointerEvent("pointermove", {bubbles:true,clientX:start.left+120,clientY:start.top+65,pointerId:4}));
    window.dispatchEvent(new PointerEvent("pointerup", {bubbles:true,clientX:start.left+120,clientY:start.top+65,pointerId:4}));
    const end = layer.getBoundingClientRect();
    const registered = JSON.parse(localStorage.getItem("aos-dev-apps") || "[]").some((item) => item.storeSlug === app.slug);
    const taskbar = Boolean(document.querySelector('[data-astore-shelf="smoke-window-app"]'));
    return window.AOS_SESSION_PERSISTENCE.save("hibernate").then((snapshot) => ({
      registered,
      taskbar,
      moved: Math.abs(end.left - start.left) > 20 || Math.abs(end.top - start.top) > 20,
      saved: snapshot.apps.some((item) => item.slug === app.slug && item.geometry && item.geometry.width > 300)
    }));
  })()`);
  if (!storeWindowResult.registered || !storeWindowResult.taskbar || !storeWindowResult.moved || !storeWindowResult.saved) {
    throw new Error(`A-Store window or hibernate persistence regression: ${JSON.stringify(storeWindowResult)}`);
  }
  await evaluate(`document.querySelector('[data-a-store-slug="smoke-window-app"] .astore-close').click(); localStorage.removeItem("aos-hibernate-restore-pending")`);
  await waitFor(`!document.querySelector('[data-a-store-slug="smoke-window-app"]') && !document.querySelector('[data-astore-shelf="smoke-window-app"]')`, "the A-Store app window and taskbar entry to close");

  const touchPointerResult = await evaluate(`(() => {
    const pointer = document.querySelector("#aos-custom-pointer");
    window.dispatchEvent(new PointerEvent("pointermove", {bubbles:true,pointerType:"touch",clientX:73,clientY:91,pointerId:8}));
    return {exists:Boolean(pointer), transform:pointer ? pointer.style.transform : "", ready:pointer ? pointer.classList.contains("pointer-ready") : false};
  })()`);
  if (!touchPointerResult.exists || !touchPointerResult.ready || !touchPointerResult.transform.includes("73px") || !touchPointerResult.transform.includes("91px")) {
    throw new Error(`Touch pointer did not follow the contact point: ${JSON.stringify(touchPointerResult)}`);
  }

  await evaluate(`
    localStorage.setItem("aos-family-active-member", JSON.stringify({id:"smoke-child",name:"Alex",ageGroup:"7-",signedInAt:Date.now()}));
    location.reload();
  `);
  const childDesktopDeadline = Date.now() + 30000;
  while (Date.now() < childDesktopDeadline && !(await evaluate(`Boolean(document.querySelector(".aos-child-launcher"))`))) {
    await evaluate(`(() => {
      const input = document.querySelector('input[type="password"]');
      if (input) {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
        setter.call(input, "AosTest123!");
        input.dispatchEvent(new Event("input", {bubbles:true}));
        input.dispatchEvent(new Event("change", {bubbles:true}));
      }
      const button = [...document.querySelectorAll("button")].find((item) => ["Continue", "Unlock", "Sign in"].includes(item.textContent.trim()));
      if (button) button.click();
    })()`);
    await sleep(250);
  }
  await waitFor(`Boolean(document.querySelector(".aos-child-launcher .aos-child-app-grid"))`, "the simplified child launcher", 30000);
  await evaluate(`[...document.querySelectorAll(".aos-child-app-grid button")].find((button) => button.textContent.includes("Paint")).click()`);
  await waitFor(`Boolean(document.querySelector(".paint-app canvas"))`, "Paint to open from the child launcher");
  await evaluate(`[...document.querySelectorAll(".aos-child-app-grid button")].find((button) => button.textContent.includes("Games")).click()`);
  await waitFor(`Boolean(document.querySelector("#aos-child-games"))`, "the child Games screen");
  await evaluate(`document.querySelector('#aos-child-games [data-game="tic"]').click()`);
  await waitFor(`document.querySelectorAll(".aos-child-tic-grid button").length === 9`, "the tic-tac-toe game board");

  const visibleArea = await evaluate("document.body.getBoundingClientRect().width > 900 && document.body.getBoundingClientRect().height > 500");
  if (!visibleArea) throw new Error("A-OS rendered an empty or undersized page");
  console.log(`A-OS app smoke test passed: ${requiredApps.join(", ")}`);
  cdp.socket.close();
}

try {
  await main();
} finally {
  browser.kill("SIGKILL");
  await Promise.race([
    new Promise((resolve) => browser.once("exit", resolve)),
    sleep(3000)
  ]);
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch (error) {
    console.warn(`Could not remove temporary Chrome profile ${profile}: ${error.message}`);
  }
}
