import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source = fs.readFileSync(new URL("../public/aos-windows-companion.js", import.meta.url), "utf8");

class Element {
  constructor(tagName) {
    this.tagName = tagName.toUpperCase();
    this.children = [];
    this.dataset = {};
    this.attributes = {};
    this.listeners = {};
    this.parentElement = null;
    this.className = "";
    this.textContent = "";
    this.innerHTML = "";
  }

  append(...children) {
    children.forEach((child) => this.appendChild(child));
  }

  appendChild(child) {
    child.parentElement = this;
    this.children.push(child);
    return child;
  }

  addEventListener(type, listener) {
    (this.listeners[type] ||= []).push(listener);
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
  }

  getAttribute(name) {
    return this.attributes[name] ?? null;
  }

  click() {
    (this.listeners.click || []).forEach((listener) => listener({target: this}));
  }

  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }

  querySelectorAll(selector) {
    const matches = (element) => {
      if (selector.startsWith("#")) return element.id === selector.slice(1);
      if (selector.startsWith(".")) return String(element.className).split(/\s+/).includes(selector.slice(1));
      if (selector === '[data-primary="true"]') return element.dataset.primary === "true";
      return element.tagName === selector.toUpperCase();
    };
    const results = [];
    const visit = (element) => {
      if (matches(element)) results.push(element);
      for (const child of element.children) {
        visit(child);
      }
    };
    visit(this);
    return results;
  }

  focus() {}

  remove() {
    if (!this.parentElement) return;
    this.parentElement.children = this.parentElement.children.filter((child) => child !== this);
  }
}

function harness(search = "") {
  const listeners = {};
  const body = new Element("body");
  const desktop = new Element("main");
  desktop.className = "desktop";
  const shelf = new Element("nav");
  shelf.className = "shelf";
  const launcher = new Element("section");
  launcher.className = "launcher";
  const launcherGrid = new Element("div");
  launcherGrid.appendChild(new Element("button"));
  launcher.appendChild(launcherGrid);
  desktop.append(shelf, launcher);
  body.appendChild(desktop);
  const document = {
    body,
    documentElement: body,
    readyState: "complete",
    createElement: (tagName) => new Element(tagName),
    querySelector: (selector) => body.querySelector(selector),
    querySelectorAll: (selector) => body.querySelectorAll(selector),
    getElementById: (id) => body.querySelector("#" + id),
    addEventListener() {},
  };
  const parent = {postMessage() {}};
  const window = {
    location: {search},
    document,
    parent: search ? parent : null,
    addEventListener(type, listener) {
      (listeners[type] ||= []).push(listener);
    },
    dispatchEvent() {},
    setTimeout,
    clearTimeout,
  };
  if (!window.parent) window.parent = window;
  const context = vm.createContext({
    window,
    document,
    URLSearchParams,
    CustomEvent: class CustomEvent {
      constructor(type, options) { this.type = type; this.detail = options && options.detail; }
    },
    Error,
    Map,
    Promise,
    Date,
    String,
    Array,
    MutationObserver: class MutationObserver { observe() {} },
    setTimeout,
    clearTimeout,
  });
  vm.runInContext(source, context, {filename: "aos-windows-companion.js"});
  return {window, parent, body, listeners};
}

function pressAltSevenTimes(test) {
  const event = {key: "Alt", repeat: false, preventDefault() {}, stopPropagation() {}};
  for (let index = 0; index < 7; index += 1) test.listeners.keydown[0](event);
}

const website = harness();
assert.ok(website.body.querySelector("#aos-windows-apps-taskbar"), "Windows Apps must be present on the taskbar");
assert.ok(website.body.querySelector(".aos-windows-apps-launcher"), "Windows Apps must be present in the app menu");
for (let index = 0; index < 6; index += 1) {
  website.listeners.keydown[0]({key: "Alt", repeat: false, preventDefault() {}, stopPropagation() {}});
}
assert.equal(website.body.querySelector(".aos-windows-companion-layer"), null, "six Alt presses must stay hidden");

const websiteTaskbar = harness();
websiteTaskbar.body.querySelector("#aos-windows-apps-taskbar").click();
assert.ok(websiteTaskbar.body.querySelector(".aos-windows-companion-layer"), "taskbar entry must open the Windows companion panel");

const websiteSeven = harness();
pressAltSevenTimes(websiteSeven);
const installPanel = websiteSeven.body.querySelector(".aos-windows-companion-layer");
assert.ok(installPanel, "seven Alt presses must show the Windows installer panel");
assert.ok(installPanel.querySelector('[data-primary="true"]'), "installer panel must have a primary download action");

const hosted = harness("?aosWindowsHost=1");
hosted.listeners.message[0]({
  source: hosted.parent,
  origin: "http://127.0.0.1:49152",
  data: {type: "aos-windows:host-ready", version: "1.0.0"},
});
pressAltSevenTimes(hosted);
assert.equal(hosted.window.AOS_WINDOWS_COMPANION.connected, true, "loopback host handshake must connect");
assert.ok(hosted.body.querySelector(".aos-windows-companion-layer"), "connected host must show the launcher panel");

console.log("PASS: app menu, taskbar, seven Alt presses, and loopback host all open Windows Apps");
