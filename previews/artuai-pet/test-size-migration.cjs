const assert = require("node:assert/strict");
const {chromium} = require("playwright");
const BASE = process.env.AOS_PREVIEW_URL || "http://127.0.0.1:5019";

(async () => {
  const browser = await chromium.launch({headless: true, executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"});
  try {
    const page = await browser.newPage();
    await page.goto(BASE + "/a-os-pet", {waitUntil: "domcontentloaded"});
    await page.evaluate(() => localStorage.setItem("aos-pet-v2", JSON.stringify({name: "Migration test", pet: "panda", petName: "Panda", size: 102.4, speed: 4, motion: false, voice: false, model: "1.0"})));
    await page.reload({waitUntil: "domcontentloaded"});
    await page.locator("#pet").waitFor();
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("aos-pet-v4")));
    assert.equal(saved.size, 50);
    assert.equal(saved.pet, "panda");
    assert.equal(saved.name, "Migration test");
    assert.equal(saved.speed, 4);
    assert.equal(saved.motion, false);
    assert.equal(saved.model, "1.0");
    for (let index = 0; index < 2; index++) {
      await page.reload({waitUntil: "domcontentloaded"});
      await page.locator("#pet").waitFor();
      assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem("aos-pet-v4"))), saved);
    }
    await page.locator("#edit-button").click();
    await page.locator("#pet-size").fill("70");
    await page.locator("#done-button").click();
    await page.reload({waitUntil: "domcontentloaded"});
    await page.locator("#pet").waitFor();
    assert.equal(await page.locator(".pet-art").evaluate(element => parseFloat(getComputedStyle(element).width)), 70);
    await page.evaluate(() => {
      localStorage.removeItem("aos-pet-v4");
      localStorage.setItem("aos-pet-v3", JSON.stringify({name: "Preview migration", pet: "cat", petName: "Cat", size: 102.4 / 15, motion: false}));
    });
    await page.reload({waitUntil: "domcontentloaded"});
    await page.locator("#pet").waitFor();
    assert.equal(await page.locator(".pet-art").evaluate(element => parseFloat(getComputedStyle(element).width)), 50);
    assert.equal(await page.locator("#pet-image").getAttribute("alt"), "Cat");
    console.log("PASS existing pets and tiny preview pets migrate to 50px once, preserve preferences and respect later size edits.");
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
