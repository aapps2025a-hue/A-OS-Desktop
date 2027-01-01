const assert = require("node:assert/strict");
const {mkdirSync} = require("node:fs");
const {join} = require("node:path");
const {tmpdir} = require("node:os");
const {chromium} = require("playwright");
const BASE = process.env.AOS_PREVIEW_URL || "http://127.0.0.1:5019";
const OUTPUT = join(tmpdir(), "aos-pet-tests");

async function unlock(page) {
  await page.waitForFunction(() => document.querySelector(".desktop") || document.querySelector('input[type="password"]'), null, {timeout: 60000});
  if (await page.locator('input[type="password"]').isVisible()) {
    await page.locator('input[type="password"]').fill("PreviewOnly123!");
    await page.getByRole("button", {name: "Continue", exact: true}).click();
  }
  await page.locator("#aos-pet-desktop").waitFor({state: "visible"});
}
async function ask(page, question) {
  await page.locator("#chat-input").fill(question);
  await page.locator("#chat-input").press("Enter");
  return page.locator("#bubble-text").innerText();
}

(async () => {
  mkdirSync(OUTPUT, {recursive: true});
  const browser = await chromium.launch({headless: true, executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"});
  try {
    const page = await browser.newPage({viewport: {width: 1440, height: 1000}});
    await page.addInitScript(() => {
      window.__petSpeech = {texts: [], cancelled: 0};
      Object.defineProperty(window, "speechSynthesis", {value: {
        speak(utterance) { window.__petSpeech.texts.push(utterance.text); },
        cancel() { window.__petSpeech.cancelled++; },
        getVoices() { return []; }, addEventListener() {}
      }, configurable: true});
    });
    const errors = [];
    page.on("pageerror", error => { if (/aos-pet|mountAOSPet|AOSPetAI/.test(error.stack || "")) errors.push(error.message); });
    await page.goto(BASE + "/", {waitUntil: "domcontentloaded"});
    await page.waitForFunction(() => !document.getElementById("run-check").disabled, null, {timeout: 60000});
    await page.goto(BASE + "/a-os.html?pet-preview=1", {waitUntil: "domcontentloaded"});
    await unlock(page);
    const unrelated = await page.evaluate(() => ({files: localStorage.getItem("aos-files"), apps: localStorage.getItem("aos-dev-apps")}));
    await page.getByRole("button", {name: "Launcher", exact: true}).click();
    await page.locator("[data-aos-pet-app]").waitFor();
    await page.getByRole("textbox", {name: "Search apps", exact: true}).fill("A-OS Pet");
    assert.equal(await page.locator("[data-aos-pet-app]").isVisible(), true);
    await page.locator("[data-aos-pet-app]").click();
    await page.locator("#your-name").fill("Artur");
    await page.locator('#setup-pets [data-pet="penguin"]').click();
    await page.locator("#start-button").click();
    const before = await page.locator("#pet").boundingBox();
    assert.equal(before.width, 50);
    assert.deepEqual(await page.locator(".pet-art").evaluate(el => ({width: parseFloat(getComputedStyle(el).width), height: parseFloat(getComputedStyle(el).height)})), {width: 50, height: 50});
    await page.locator("[data-aos-pet-toggle]").waitFor();
    assert.equal(await page.evaluate(() => document.querySelector("#aos-pet-desktop").shadowRoot !== null), true);
    await page.mouse.move(before.x + before.width / 2, before.y + 40);
    await page.mouse.down();
    await page.mouse.move(420, 570, {steps: 15});
    await page.mouse.up();
    const after = await page.locator("#pet").boundingBox();
    assert.ok(Math.abs(after.x - before.x) > 100);
    const savedPosition = await page.evaluate(() => localStorage.getItem("aos-pet-desktop-position"));
    assert.ok(savedPosition);
    await page.locator("#pet").click();
    assert.match(await ask(page, "why do we have seasons"), /tilted axis/);
    assert.equal(await page.locator("#fact-source").getAttribute("href"), "https://science.nasa.gov/earth/facts/");
    assert.match(await ask(page, "how many hearts has an octopus got"), /three hearts/);
    assert.match(await ask(page, "what is your name"), /A-OS AI Mini/);
    assert.match(await ask(page, "tell me about the moon"), /don't know/);
    await ask(page, "follow my cursor");
    await page.mouse.move(700, 250);
    await page.waitForTimeout(600);
    assert.ok(Math.abs((await page.locator("#pet").boundingBox()).x - after.x) > 100);
    await ask(page, "do not follow me");
    assert.equal(await page.locator("#follow-button").getAttribute("aria-pressed"), "false");
    await page.locator("#close-chat").click();
    await page.locator("#pet").click({button: "right"});
    assert.equal(await page.getByRole("menuitem").count(), 5);
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#pet-menu").isVisible(), false);
    await page.locator("#pet").click({button: "right"});
    await page.getByRole("menuitem", {name: "Edit", exact: true}).click();
    await page.getByRole("switch", {name: "Animations", exact: true}).uncheck();
    await page.getByRole("button", {name: "Done", exact: true}).click();
    assert.equal(await page.locator(".pet-art").evaluate(el => getComputedStyle(el).animationName), "none");
    await page.locator("#pet").click({button: "right"});
    await page.getByRole("menuitem", {name: "Edit", exact: true}).click();
    await page.getByRole("switch", {name: "Animations", exact: true}).check();
    await page.getByRole("button", {name: "Done", exact: true}).click();
    assert.notEqual(await page.locator(".pet-art").evaluate(el => getComputedStyle(el).animationName), "none");

    // Opening normal A-OS windows hides the desktop-only companion without changing app data.
    const positionBeforeWindow = await page.locator("#pet").boundingBox();
    await page.getByRole("button", {name: "Settings", exact: true}).click();
    await page.locator(".system-window:visible").first().waitFor();
    await page.locator("#aos-pet-desktop").waitFor({state: "hidden"});
    await page.keyboard.press("Control+Shift+Meta");
    await page.locator("#aos-pet-desktop").waitFor({state: "visible"});
    const positionAfterWindow = await page.locator("#pet").boundingBox();
    assert.ok(Math.abs(positionAfterWindow.x - positionBeforeWindow.x) < 1 && Math.abs(positionAfterWindow.y - positionBeforeWindow.y) < 1, "window hiding preserves desktop position");
    await page.locator("#pet").click();
    await page.locator("#voice-button").click();
    assert.match(await page.evaluate(() => window.__petSpeech.texts.at(-1)), /Spoken replies are on/);
    const cancellations = await page.evaluate(() => window.__petSpeech.cancelled);
    await page.locator("[data-aos-pet-toggle]").click();
    assert.ok(await page.evaluate(() => window.__petSpeech.cancelled) > cancellations, "disable cancels pet speech");
    assert.equal(await page.locator("#pet").isVisible(), false);
    assert.equal(await page.locator(".pet-surface").evaluate(el => el.classList.contains("paused")), true);
    assert.equal(await page.evaluate(() => localStorage.getItem("aos-pet-enabled")), "false");
    await page.reload({waitUntil: "domcontentloaded"});
    await unlock(page);
    assert.equal(await page.locator("#pet").isVisible(), false);
    await page.locator("[data-aos-pet-open]").click();
    assert.equal(await page.locator("#setup").isVisible(), false);
    const positionAfterRestart = await page.locator("#pet").boundingBox();
    assert.ok(Math.abs(positionAfterRestart.x - positionBeforeWindow.x) < 2 && Math.abs(positionAfterRestart.y - positionBeforeWindow.y) < 2, "restart preserves desktop position");
    await page.reload({waitUntil: "domcontentloaded"});
    await unlock(page);
    await page.locator("#pet").waitFor();
    await page.locator("[data-aos-pet-toggle]").waitFor();
    assert.equal(await page.locator("[data-aos-pet-toggle]").innerText(), "Disable pet", "enabled state restores without enabling click");
    const widget = page.locator('[data-aos-widget-id="widget-aos-pet-control"]');
    const widgetMove = widget.getByRole("button", {name: "Move widget", exact: true});
    await page.waitForTimeout(1000);
    await widgetMove.hover();
    const handle = await widgetMove.boundingBox();
    await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2);
    await page.mouse.down();
    assert.equal(await page.locator("#aos-desktop-widgets-layer").getAttribute("data-aos-widget-dragging"), "true", "widget move handle receives pointer input");
    await page.mouse.move(700, 650, {steps: 12});
    await page.mouse.up();
    await page.waitForTimeout(700);
    const widgetGeometry = await page.evaluate(() => JSON.parse(localStorage.getItem("aos-desktop-widgets")).find(item => item.type === "aos-pet-control"));
    assert.ok(widgetGeometry.x < 1000, "native widget drag persists geometry: " + JSON.stringify(widgetGeometry));
    await widget.getByRole("button", {name: "Remove widget", exact: true}).click();
    await widget.waitFor({state: "detached"});
    assert.equal(await page.evaluate(() => window.AOS_PET.enabled), true, "removing the control does not disable the pet");
    await page.reload({waitUntil: "domcontentloaded"});
    await unlock(page);
    await page.locator("#pet").waitFor();
    await page.waitForTimeout(600);
    assert.equal(await page.locator("[data-aos-pet-toggle]").count(), 0, "removed widget stays removed after restart");
    await page.locator("#pet").click();
    await page.locator("#disable-pet-chat").click();
    assert.equal(await page.evaluate(() => window.AOS_PET.enabled), false, "chat can still disable pet without its widget");
    await page.locator(".aos-widget-launcher").click();
    const entry = page.locator("[data-aos-pet-widget-entry]");
    await entry.waitFor();
    await page.getByRole("textbox", {name: "Search desktop widgets", exact: true}).fill("pet");
    await entry.getByRole("button", {name: "Add A-OS Pet widget"}).click();
    await page.locator(".aos-widget-hub-card > div:first-child > button").click();
    await page.locator("[data-aos-pet-toggle]").waitFor();
    assert.equal(await page.locator("[data-aos-pet-toggle]").innerText(), "Enable pet");
    await page.locator("[data-aos-pet-toggle]").click();
    await page.locator("#pet").click();
    await ask(page, "tell me about sunlight");
    await page.waitForTimeout(300);
    await page.screenshot({path: join(OUTPUT, "aos-desktop-pet.png")});
    assert.deepEqual(await page.evaluate(() => ({files: localStorage.getItem("aos-files"), apps: localStorage.getItem("aos-dev-apps")})), unrelated);
    assert.deepEqual(errors, []);
    console.log("PASS real A-OS: app-menu search, 50x50 artwork, drag/follow, AI facts, animations, persistence, native removable widget, restore from Widgets, disable without widget, unrelated files/apps preserved.");

    await page.setViewportSize({width: 390, height: 844});
    await page.waitForTimeout(800);
    await page.locator("#pet").click();
    await ask(page, "tell me a fact");
    await page.waitForTimeout(300);
    for (const selector of ["#pet", "[data-aos-pet-toggle]", ".composer-wrap", "#bubble"]) {
      const rect = await page.locator(selector).boundingBox();
      assert.ok(rect.x >= 0 && rect.x + rect.width <= 391 && rect.y >= 0 && rect.y + rect.height <= 845, selector + " in mobile viewport");
    }
    await page.screenshot({path: join(OUTPUT, "aos-desktop-mobile.png")});
    console.log("PASS mobile A-OS pet bounds.");
  } catch (error) {
    for (const context of browser.contexts()) for (const page of context.pages()) {
      await page.screenshot({path: join(OUTPUT, "desktop-test-failure.png")}).catch(() => {});
    }
    throw error;
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
