const assert=require("node:assert/strict");
module.exports=async ({page,desktop,root})=>{
  const l=s=>page.locator(s);
  await page.evaluate(()=>{
    const files=JSON.parse(localStorage.getItem("aos-files"));
    files.push({id:"fixture-note",name:"My Sketch.app",parent:"documents",type:"file",content:"<main>Opened from Documents</main>"});
    AOS_SYSTEM_FILES.save(files);
  });
  await l(".launcher-button").first().click();
  const search=page.getByPlaceholder("Search apps",{exact:true});
  await search.fill("My Sketch.app");
  await l(".launcher [data-aos-package]").filter({hasText:"My Sketch"}).waitFor();
  await search.press("Enter");
  await page.frameLocator(".aos-uploader-host iframe").getByText("Opened from Documents").waitFor();
  console.log("PASS search and sandboxed launch of a .app authored in Files");
  async function settings(tab) {
    await page.keyboard.press("Control+Shift+Alt+r");
    const field=l(".cmd-runner[open]").getByRole("textbox");
    await field.fill("Settings");
    await field.press("Enter");
    await l(".chrome-app aside").getByText(tab,{exact:true}).click();
  }
  await settings("Apps");
  for(const cls of [".aos-family-settings-button",".aos-organization-settings-button"]){
    const icon=cls.includes("family")?l(cls+" img"):l(".chrome-app aside button").filter({hasText:"Organization"}).locator("img");
    await icon.waitFor();
    await page.waitForFunction(img=>img.naturalWidth>0,await icon.elementHandle());
  }
  const taskbar=l(".shelf .status").first();
  await taskbar.locator(".aos-status-date").waitFor();
  assert.equal(await taskbar.locator("img").count(),0);
  const before=(await taskbar.boundingBox()).width;
  await l(".aos-option-row input").check();
  await taskbar.locator(".aos-status-date").waitFor({state:"hidden"});
  assert.equal(await taskbar.locator(".aos-status-battery").isVisible(),false);
  assert.ok((await taskbar.boundingBox()).width<before);
  await page.evaluate(()=>{
    AOS_CENTER.push("Friends","New post");
    AOS_CENTER.push("Test","Latest");
  });
  await taskbar.click();
  assert.match(await l(".aos-alert-item").first().innerText(),/Latest/);
  await l(".aos-alerts-heading button").click();
  assert.equal(await l(".aos-alert-item").count(),0);
  await taskbar.click();
  await l(".chrome-app aside").getByText("Device",{exact:true}).click();
  await page.getByRole("button",{name:"Update",exact:true}).first().click();
  const versions=await page.evaluate(()=>AOS_RELEASES);
  assert.equal(versions.length,10);
  assert.equal(await l(".aos-restore-row").count(),11);
  const old=versions.at(-1).id;
  await l('input[value="'+old+'"]').check();
  await l(".aos-restore-actions button").last().click();
  await page.waitForURL("**/aos-builds/"+old+".html",{waitUntil:"domcontentloaded"});
  await desktop();
  assert.equal(await page.evaluate(()=>AOS_HISTORY.current),old);
  await page.goto(root,{waitUntil:"domcontentloaded"});
  await page.waitForURL("**/aos-builds/"+old+".html",{waitUntil:"domcontentloaded"});
  await l(".aos-restore-return").click();
  await l("input[value=latest]").check();
  await l(".aos-restore-actions button").last().click();
  await page.waitForURL("**/a-os.html*",{waitUntil:"domcontentloaded"});
  await desktop();
  assert.equal(await page.evaluate(()=>AOS_HISTORY.current),"latest");
  assert.equal(await taskbar.locator(".aos-status-date").isVisible(),false);
  console.log("PASS Settings images, notifications, compact taskbar, 10 restore choices, persistent rollback and return");
};
