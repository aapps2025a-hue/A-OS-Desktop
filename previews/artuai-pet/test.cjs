const assert = require("node:assert/strict");
const {mkdirSync} = require("node:fs");
const {join} = require("node:path");
const {tmpdir} = require("node:os");
const {chromium} = require("playwright");
const BASE = process.env.AOS_PREVIEW_URL || "http://127.0.0.1:5019";
const OUTPUT = join(tmpdir(), "aos-pet-tests");
const APP = join(__dirname, "A-OS Pet.app");

async function start(page, name) {
  await page.locator("#your-name").fill(name);
  await page.getByRole("button", {name: "Let's go", exact: true}).click();
  await page.locator("#room").waitFor();
}

(async () => {
  mkdirSync(OUTPUT, {recursive: true});
  const browser = await chromium.launch({headless: true, executablePath: process.env.AOS_CHROME_BIN || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"});
  try {
    const page = await browser.newPage({viewport: {width: 1440, height: 950}});
    const errors = [];
    const remote = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("request", request => { if (/^https?:/.test(request.url()) && !request.url().startsWith(BASE)) remote.push(request.url()); });
    await page.goto(BASE + "/a-os-pet", {waitUntil: "networkidle"});
    assert.equal(await page.locator("#setup input:not([type=file])").count(), 1);
    assert.equal(await page.locator("#setup-pets button").count(), 26);
    assert.equal(await page.locator("#setup-pets img").evaluateAll(images => images.every(image => image.complete && image.naturalWidth > 0)), true);
    await page.screenshot({path: join(OUTPUT, "desktop-setup.png")});
    await start(page, "Artur");
    assert.deepEqual(await page.locator(".pet-art").evaluate(el => ({width: parseFloat(getComputedStyle(el).width), height: parseFloat(getComputedStyle(el).height)})), {width: 50, height: 50}, "50 by 50 pixel artwork");
    assert.ok((await page.locator("#pet").boundingBox()).width >= 44, "usable transparent hit target");
    assert.match(await page.locator("#bubble-text").innerText(), /Artur/);
    await page.getByRole("button", {name: "Dismiss reply"}).click();

    const before = await page.locator("#pet").boundingBox();
    await page.mouse.move(before.x + before.width / 2, before.y + before.height / 2);
    await page.mouse.down();
    await page.mouse.move(before.x + before.width / 2 + 165, before.y + before.height / 2 - 80, {steps: 10});
    await page.mouse.up();
    const after = await page.locator("#pet").boundingBox();
    assert.ok(after.x - before.x > 150, "left-drag moves the pet");
    assert.ok(before.y - after.y > 65);

    await page.locator("#pet").click({button: "right"});
    assert.equal(await page.locator("#pet-menu [role=menuitem]").count(), 5);
    await page.screenshot({path: join(OUTPUT, "desktop-menu.png")});
    await page.getByRole("menuitem", {name: "Follow pointer", exact: true}).click();
    assert.equal(await page.locator("#follow-button").getAttribute("aria-pressed"), "true");
    const followBefore = await page.locator("#pet").boundingBox();
    await page.mouse.move(300, 430);
    await page.waitForTimeout(700);
    const followAfter = await page.locator("#pet").boundingBox();
    assert.ok(Math.abs(followAfter.x - followBefore.x) > 100, "follow mode moves toward the pointer");
    await page.locator("#follow-button").click();

    await page.locator("#joke-button").click();
    const joke1 = await page.locator("#bubble-text").innerText();
    await page.locator("#joke-button").click();
    assert.notEqual(await page.locator("#bubble-text").innerText(), joke1, "avoid immediately repeated jokes");
    await page.screenshot({path: join(OUTPUT, "desktop-pet.png")});

    await page.getByRole("button", {name: "Edit pet", exact: true}).click();
    await page.getByRole("radio", {name: "Classic", exact: true}).check();
    await page.locator("#edit-pet-name").fill("Pip");
    await page.locator("#pet-size").fill("128");
    await page.locator("#pet-speed").fill("5");
    await page.getByRole("button", {name: "Rose", exact: true}).click();
    await page.getByRole("switch", {name: "Animations", exact: true}).uncheck();
    await page.getByRole("button", {name: "Done", exact: true}).click();
    assert.equal(await page.locator("#mode-label").innerText(), "Classic");
    assert.equal(await page.locator("#pet-label").innerText(), "Pip");
    assert.equal(await page.locator("#pet").evaluate(el => Math.round(el.getBoundingClientRect().width)), 128);
    assert.equal(await page.locator("body").evaluate(el => el.classList.contains("no-motion")), true);
    await page.reload({waitUntil: "networkidle"});
    assert.equal(await page.locator("#setup").isVisible(), false);
    assert.equal(await page.locator("#pet-label").innerText(), "Pip");
    await page.getByRole("button", {name: "Edit pet", exact: true}).click();
    await page.getByRole("radio", {name: "Smooth", exact: true}).check();
    await page.getByRole("switch", {name: "Animations", exact: true}).check();
    await page.getByRole("button", {name: "Done", exact: true}).click();

    await page.locator("#nap-button").click();
    assert.equal(await page.locator("#pet-mood").innerText(), "Sleeping");
    await page.locator("#chat-input").fill("wake up");
    await page.getByRole("button", {name: "Send", exact: true}).click();
    assert.equal(await page.locator("#pet-mood").innerText(), "Happy");
    await page.locator("#chat-input").fill("become an otter");
    await page.getByRole("button", {name: "Send", exact: true}).click();
    assert.equal(await page.locator("#pet-label").innerText(), "Otter");
    await page.locator("#chat-input").fill("dance");
    await page.getByRole("button", {name: "Send", exact: true}).click();
    assert.equal(await page.locator("#pet-mood").innerText(), "Dancing");

    // Every included pet can be selected and has a real rendered asset.
    for (const name of ["Pixel Penguin", "Penguin", "Cat", "Dog", "Fox", "Panda", "Rabbit", "Koala", "Bear", "Tiger", "Lion", "Unicorn", "Horse", "Frog", "Turtle", "Octopus", "Whale", "Dolphin", "Fish", "Parrot", "Owl", "Duck", "Butterfly", "Bee", "Otter", "Hamster"]) {
      await page.getByRole("button", {name: "Choose pet", exact: true}).click();
      await page.locator("#change-pets").getByRole("button", {name, exact: true}).click();
      assert.equal(await page.locator("#pet-label").innerText(), name);
      assert.equal(await page.locator("#pet-image").evaluate(image => image.complete && image.naturalWidth > 0), true);
    }
    await page.getByRole("button", {name: "Edit pet", exact: true}).click();
    await page.locator("#custom-image").setInputFiles({name: "not-an-image.txt", mimeType: "text/plain", buffer: Buffer.from("not an image")});
    assert.equal(await page.locator("#edit-error").isVisible(), true);
    await page.locator("#custom-image").setInputFiles(join(__dirname, "../../public/assets/emojis/aos-3d/emoji-01.png"));
    await page.waitForFunction(() => document.getElementById("custom-name").textContent === "emoji-01.png");
    await page.getByRole("button", {name: "Done", exact: true}).click();
    assert.match(await page.locator("#pet-image").getAttribute("src"), /^data:image\/png;base64,/);
    assert.deepEqual(errors, []);
    assert.deepEqual(remote, [], "no external requests during normal use");
    console.log("PASS desktop: name-only setup, 26 pets, drag, five options, follow, jokes, both modes, editing, persistence, naps, replies, custom images, no remote requests.");

    const mobile = await browser.newPage({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
    await mobile.goto(BASE + "/a-os-pet", {waitUntil: "networkidle"});
    assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    await mobile.screenshot({path: join(OUTPUT, "mobile-setup.png"), fullPage: true});
    await start(mobile, "Artur");
    await mobile.locator("#joke-button").click();
    await mobile.screenshot({path: join(OUTPUT, "mobile-pet.png")});
    await mobile.getByRole("button", {name: "Edit pet", exact: true}).click();
    assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    const rect = await mobile.locator("#edit-dialog").boundingBox();
    assert.ok(rect.x >= 0 && rect.x + rect.width <= 390);
    await mobile.screenshot({path: join(OUTPUT, "mobile-editor.png")});
    await mobile.close();
    console.log("PASS mobile: setup, pet artwork, reply placement, editor bounds and no horizontal overflow.");

    const sandbox = await browser.newPage({viewport: {width: 1280, height: 900}});
    await sandbox.goto(BASE + "/testdash", {waitUntil: "domcontentloaded"});
    await sandbox.locator("#test-upload").setInputFiles(APP);
    await sandbox.waitForFunction(() => document.getElementById("selected-name").textContent === "A-OS Pet.app" && !document.getElementById("remove-test").disabled);
    assert.equal(await sandbox.locator("#open-test").isEnabled(), true, await sandbox.locator("#check-result").innerText());
    await sandbox.getByRole("button", {name: "Open test", exact: true}).click();
    const app = sandbox.frameLocator("#test-frame");
    await app.locator("#your-name").fill("Artur");
    await app.getByRole("button", {name: "Let's go", exact: true}).click();
    await app.locator("#room").waitFor();
    await app.getByRole("button", {name: "Joke", exact: true}).click();
    assert.ok((await app.locator("#bubble-text").innerText()).length > 20);
    await app.getByRole("button", {name: "Edit pet", exact: true}).click();
    assert.match(await app.locator("#storage-state").innerText(), /Session only/);
    await app.getByRole("button", {name: "Done", exact: true}).click();
    await app.locator("#chat-input").fill("my name");
    await app.locator("#chat-input").press("Enter");
    assert.equal(await app.locator("#bubble-text").innerText(), "You're Artur!");
    await sandbox.screenshot({path: join(OUTPUT, "dashboard-pet.png")});
    await sandbox.getByRole("button", {name: "Stop test", exact: true}).click();
    console.log("PASS A-OS dashboard: real checker accepts the .app, sandbox setup and jokes work, storage fallback is explicit.");
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
