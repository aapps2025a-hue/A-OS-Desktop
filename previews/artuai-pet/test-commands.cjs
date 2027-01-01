const assert = require("node:assert/strict");
const {mkdirSync} = require("node:fs");
const {join} = require("node:path");
const {tmpdir} = require("node:os");
const {chromium} = require("playwright");
const BASE = process.env.AOS_PREVIEW_URL || "http://127.0.0.1:5019";
const OUT = join(tmpdir(), "aos-pet-tests");
const WIKI = "https://en.wikipedia.org/w/api.php*";
const pending = new Map();

async function ask(page, text) {
  await page.locator("#chat-input").fill(text);
  await page.locator("#chat-input").press("Enter");
}
async function state(page, value) {
  await page.waitForFunction(expected => {
    const root = document.querySelector("#aos-pet-desktop")?.shadowRoot || document;
    return root.querySelector("#pet")?.dataset.state === expected;
  }, value);
}
async function mockWikipedia(page) {
  await page.route(WIKI, async route => {
    const params = new URL(route.request().url()).searchParams;
    assert.equal(params.get("origin"), "*");
    assert.equal(params.get("explaintext"), "1");
    const query = params.get("gsrsearch");
    if (query.startsWith("slow")) await new Promise(resolve => pending.set(query, resolve));
    if (query === "network failure") { await route.abort(); return; }
    const body = query === "missing topic" ? {batchcomplete: true}
      : query === "api error" ? {error: {code: "ratelimited"}}
      : {query: {pages: [{title: query, extract: query === "unsafe text" ? '<img src=x onerror="alert(1)"> stays text.' : query === "long article" ? "A long Wikipedia excerpt with enough text to need a scrollbar. ".repeat(20) : query + " is a test Wikipedia excerpt."}]}};
    await route.fulfill({contentType: "application/json", body: JSON.stringify(body)}).catch(() => {});
  });
}
function speechMock() {
  window.__spoken = [];
  window.__speechError = false;
  Object.defineProperty(window, "speechSynthesis", {configurable: true, value: {
    speak(value) {
      window.__spoken.push(value.text);
      if (window.__speechError) value.onerror?.({error: "not-allowed"});
    }, cancel() {}, getVoices() { return []; }, addEventListener() {}
  }});
}

(async () => {
  mkdirSync(OUT, {recursive: true});
  const browser = await chromium.launch({headless: true, executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"});
  try {
    const page = await browser.newPage({viewport: {width: 1280, height: 900}});
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.addInitScript(speechMock);
    await page.goto(BASE + "/a-os-pet", {waitUntil: "networkidle"});
    await page.locator("#your-name").fill("Artur");
    await page.locator("#start-button").click();
    await state(page, "idle");
    assert.equal(await page.locator("#pet-label").innerText(), "Pixel Penguin");
    assert.match(await page.locator("#pet-image").getAttribute("src"), /^data:image\/jpeg/);
    assert.deepEqual(await page.locator(".pet-art").evaluate(el => [el.offsetWidth, el.offsetHeight]), [50, 50]);

    await ask(page, "say Hello Artur, welcome to A-OS!");
    assert.equal(await page.locator("#bubble-text").innerText(), "Hello Artur, welcome to A-OS!");
    assert.equal(await page.evaluate(() => __spoken.at(-1)), "Hello Artur, welcome to A-OS!");
    assert.equal(await page.locator("#voice-button").getAttribute("aria-pressed"), "false", "explicit say does not change automatic voice preference");
    await page.evaluate(() => { __speechError = true; });
    await ask(page, "repeat A visible reply");
    assert.equal(await page.locator("#voice-status").isVisible(), true);
    await page.evaluate(() => { __speechError = false; });

    await ask(page, "run around");
    await state(page, "run");
    const before = await page.locator("#pet").boundingBox();
    await page.waitForTimeout(500);
    const after = await page.locator("#pet").boundingBox();
    assert.ok(Math.abs(after.x - before.x) > 40, "run command really moves the pet");
    const runImage = await page.locator("#pet-image").getAttribute("src");
    assert.match(runImage, /^data:image\/gif/);
    await ask(page, "stop running");
    await state(page, "idle");
    const stopped = await page.locator("#pet").boundingBox();
    await page.waitForTimeout(150);
    assert.deepEqual(await page.locator("#pet").boundingBox(), stopped);
    await ask(page, "sleep");
    await state(page, "sleep");
    const sleepImage = await page.locator("#pet-image").getAttribute("src");
    assert.match(sleepImage, /^data:image\/gif/);
    assert.notEqual(sleepImage, runImage);
    await ask(page, "wake up");
    await state(page, "idle");

    // Exercise the real public API and browser CORS, not just mocked results.
    await ask(page, "search Wikipedia for Saturn");
    await page.locator("#fact-source").waitFor({timeout: 20000});
    assert.match(await page.locator("#fact-source").getAttribute("href"), /^https:\/\/en\.wikipedia\.org\/wiki\//);
    assert.match(await page.locator("#bubble-text").innerText(), /Saturn/);
    console.log("PASS real Wikipedia request and CORS, linked article and readable excerpt.");

    await mockWikipedia(page);
    await ask(page, "Wikipedia slow thinking");
    await state(page, "thinking");
    const thinkingImage = await page.locator("#pet-image").getAttribute("src");
    assert.match(thinkingImage, /^data:image\/gif/);
    assert.notEqual(thinkingImage, sleepImage);
    assert.equal(await page.locator("#pet").getAttribute("aria-busy"), "true");
    await page.waitForTimeout(100);
    await page.screenshot({path: join(OUT, "pixel-penguin-thinking.png")});
    pending.get("slow thinking")();
    await state(page, "idle");
    assert.match(await page.locator("#bubble-text").innerText(), /test Wikipedia excerpt/);

    await ask(page, "Wikipedia slow stale");
    await state(page, "thinking");
    await page.waitForTimeout(100);
    await ask(page, "say A newer reply");
    pending.get("slow stale")();
    await page.waitForTimeout(200);
    assert.equal(await page.locator("#bubble-text").innerText(), "A newer reply");
    await ask(page, "Wikipedia slow sleep");
    await state(page, "thinking");
    await page.waitForTimeout(100);
    await ask(page, "sleep");
    pending.get("slow sleep")();
    await state(page, "sleep");
    await page.waitForTimeout(100);
    assert.match(await page.locator("#bubble-text").innerText(), /nap/);
    await ask(page, "Wikipedia missing topic");
    await state(page, "idle");
    assert.match(await page.locator("#bubble-text").innerText(), /couldn't find/);
    await ask(page, "Wikipedia network failure");
    await state(page, "idle");
    assert.match(await page.locator("#bubble-text").innerText(), /couldn't reach/);
    await ask(page, "Wikipedia api error");
    await state(page, "idle");
    assert.match(await page.locator("#bubble-text").innerText(), /couldn't reach/);
    await ask(page, "Wikipedia unsafe text");
    await state(page, "idle");
    assert.equal(await page.locator("#bubble-text img").count(), 0, "API text never becomes executable HTML");
    assert.match(await page.locator("#bubble-text").innerText(), /<img/);
    await page.context().setOffline(true);
    await ask(page, "Wikipedia Moon");
    assert.match(await page.locator("#bubble-text").innerText(), /offline/);
    await page.context().setOffline(false);

    await page.locator("#search-button").click();
    await ask(page, "A search button topic");
    await state(page, "idle");
    assert.match(await page.locator("#bubble-text").innerText(), /A search button topic/);
    assert.equal(await page.locator("#search-button").getAttribute("aria-pressed"), "false");
    await ask(page, "search Wikipedia");
    assert.equal(await page.locator("#search-button").getAttribute("aria-pressed"), "true");
    await ask(page, "Earth");
    await state(page, "idle");
    assert.match(await page.locator("#bubble-text").innerText(), /Earth is a test/);
    await page.emulateMedia({reducedMotion: "reduce"});
    await ask(page, "sleep");
    assert.match(await page.locator("#pet-image").getAttribute("src"), /^data:image\/jpeg/);
    await ask(page, "run");
    assert.match(await page.locator("#bubble-text").innerText(), /reduced motion/);
    await page.emulateMedia({reducedMotion: "no-preference"});
    await ask(page, "Wikipedia slow timeout");
    await state(page, "thinking");
    await page.waitForTimeout(12500);
    assert.match(await page.locator("#bubble-text").innerText(), /too long/);
    assert.equal(await page.locator("#pet").getAttribute("aria-busy"), "false");
    pending.get("slow timeout")();
    assert.deepEqual(errors, []);
    console.log("PASS say/voice fallback, four artwork states, real movement/stop, sleep/wake, search loading, cancellation, offline/errors/timeout, safe text and reduced motion.");

    const desktop = await browser.newPage({viewport: {width: 1440, height: 1000}});
    await desktop.addInitScript(speechMock);
    await desktop.goto(BASE + "/", {waitUntil: "domcontentloaded"});
    await desktop.waitForFunction(() => !document.getElementById("run-check").disabled, null, {timeout: 60000});
    await desktop.goto(BASE + "/a-os.html?pet-preview=1", {waitUntil: "domcontentloaded"});
    await desktop.waitForFunction(() => document.querySelector(".desktop") || document.querySelector('input[type="password"]'), null, {timeout: 60000});
    if (await desktop.locator('input[type="password"]').isVisible()) {
      await desktop.locator('input[type="password"]').fill("PreviewOnly123!");
      await desktop.getByRole("button", {name: "Continue", exact: true}).click();
    }
    await desktop.waitForFunction(() => window.AOS_PET && document.querySelector(".desktop"));
    await desktop.evaluate(() => AOS_PET.open());
    await desktop.locator("#your-name").fill("Artur");
    await desktop.locator("#start-button").click();
    await desktop.locator("#pet").click();
    await ask(desktop, "say Hello from Pixel Penguin!");
    assert.match(await desktop.locator("#pet-image").getAttribute("src"), /idle\.jpg$/);
    await mockWikipedia(desktop);
    await ask(desktop, "Wikipedia slow disable");
    await state(desktop, "thinking");
    await desktop.waitForTimeout(300);
    assert.equal(await desktop.locator("#pet-image").evaluate(el => el.complete && el.naturalWidth > 0), true);
    await desktop.screenshot({path: join(OUT, "pixel-penguin-desktop.png")});
    await desktop.evaluate(() => AOS_PET.disable());
    pending.get("slow disable")();
    await desktop.waitForTimeout(150);
    assert.equal(await desktop.locator("#pet").isVisible(), false);
    await desktop.evaluate(() => AOS_PET.open());
    await desktop.locator("#pet").click();
    assert.match(await desktop.locator("#bubble-text").innerText(), /Hi Artur/);
    await ask(desktop, "Wikipedia slow hide");
    await state(desktop, "thinking");
    await desktop.waitForTimeout(100);
    await desktop.getByRole("button", {name: "Settings", exact: true}).click();
    await desktop.locator("#aos-pet-desktop").waitFor({state: "hidden"});
    pending.get("slow hide")();
    await desktop.keyboard.press("Control+Shift+Meta");
    await desktop.locator("#aos-pet-desktop").waitFor({state: "visible"});
    assert.equal(await desktop.locator("#bubble").isVisible(), false);
    assert.equal(await desktop.locator("#pet").getAttribute("aria-busy"), "false");
    console.log("PASS desktop artwork loading and disabling/hiding cancels searches without stale replies.");
    for (const viewport of [{width: 1065, height: 572}, {width: 390, height: 844}]) {
      await desktop.setViewportSize(viewport);
      await ask(desktop, "Wikipedia long article");
      await state(desktop, "idle");
      const reply = await desktop.locator("#bubble").boundingBox();
      const pet = await desktop.locator("#pet").boundingBox();
      const composer = await desktop.locator(".composer-wrap").boundingBox();
      const overlaps = (a, b) => a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
      assert.equal(overlaps(reply, pet), false, "long reply does not cover the pet");
      assert.equal(overlaps(reply, composer), false, "long reply does not cover chat controls");
      assert.ok(reply.x >= 0 && reply.x + reply.width <= viewport.width);
      assert.equal(await desktop.locator("#bubble").evaluate(el => el.scrollHeight > el.clientHeight), true);
      await desktop.screenshot({path: join(OUT, `pixel-penguin-${viewport.width}.png`)});
    }
    console.log("PASS short desktop and mobile: long replies scroll without covering pet or composer.");
  } finally {
    for (const resolve of pending.values()) resolve();
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
