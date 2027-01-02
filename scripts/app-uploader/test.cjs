const {chromium}=require("playwright-core");
const {zipSync,strToU8}=require("fflate");
const path=require("node:path");
const os=require("node:os");
const assert=require("node:assert/strict");
const root=process.env.AOS_WEB_URL || "http://127.0.0.1:5019/a-os.html";
async function run(){
  const browser=await chromium.launch({executablePath:process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe",headless:true,args:["--disable-gpu"]});
  const page=await browser.newPage({viewport:{width:1366,height:840},reducedMotion:"reduce"});
  const snap=name=>page.screenshot({path:path.join(os.tmpdir(),"aos-upload-"+name+".png"),timeout:4000});
  page.setDefaultTimeout(6500);
  const errors=[];
  page.on("pageerror",e=>{errors.push(e.message.slice(0,130));console.log("pageerror",errors.at(-1));});
  page.on("console",m=>{if(m.type()==="error"&& !/Failed to load resource|ERR_|CORS|ERR /i.test(m.text()))console.log("error",m.text().slice(0,115));});
  await page.route("**/*",route=>/^https?:/.test(route.request().url()) && new URL(route.request().url()).origin!==new URL(root).origin?route.abort():route.continue());
  // Exercise the Pages subdirectory and URL rewrites using local files only.
  if(process.env.AOS_TEST_PAGES==="1") {
    const base=path.resolve(__dirname,"../../public");
    await page.route("http://127.0.0.1:5019/A-OS-Desktop/**",async route=>{
      const name=decodeURIComponent(new URL(route.request().url()).pathname).slice("/A-OS-Desktop/".length);
      const file=path.resolve(base,name);
      const fs=require("node:fs");
      if(!file.startsWith(base+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()) return route.fulfill({status:404,body:""});
      const type={".js":"application/javascript",".html":"text/html",".json":"application/json",".css":"text/css"}[path.extname(file)];
      if(!type) return route.fulfill({path:file});
      const body=fs.readFileSync(file,"utf8").replace(/(["'`(])\/assets\//g,"$1./assets/");
      return route.fulfill({body,contentType:type+"; charset=utf-8"});
    });
  }
  await page.addInitScript(()=>{
    if(self!==top) return;
    if (!localStorage.getItem("aos-configured")) {
      for(const [k,v] of Object.entries({"aos-configured":"true","aos-no-locking":"true","aos-profile":"Person","aos-profile-password-Person":"TestPassword42","aos-password":"TestPassword42","aos-username":"Web Test","aos-last-seen-release":"4.1","aos-install-release":"4.1"})) localStorage.setItem(k,v);
    }
  });
  const desktop=async()=>{
    await page.locator('input[type="password"]:visible,.shelf:visible').first().waitFor({timeout:17000});
    const password=page.locator('input[type="password"]').first();
    if(await password.isVisible()){
      await password.fill("TestPassword42");
      await page.getByRole("button",{name:"Continue",exact:true}).click();
    }
    await page.locator("main.desktop").waitFor({timeout:12000});
    if(await page.locator(".cmd-restart").isVisible()){
      if(!await page.evaluate(()=>window.AOS_SYSTEM_FILES.desktopReady())) return;
      await page.locator(".cmd-restart").click();
      await page.locator(".cmd-runner[open]").getByRole("textbox").fill("desktop");
      await page.keyboard.press("Enter");
    }
    await page.locator(".shelf").first().waitFor({timeout:12000});
    await page.waitForTimeout(700);
  };
  try {
    await page.goto(root,{waitUntil:"domcontentloaded"});
    if(process.env.AOS_TEST_DESKTOP==="1") {
      await require("./test-desktop.cjs")({page,snap});
      assert.deepEqual(errors,[]);
      return;
    }
    await desktop();
    if(process.env.AOS_TEST_SIMULATOR==="1") {
      await require("./test-simulator.cjs")({page,desktop});
      assert.deepEqual(errors,[]);
      return;
    }
    if(process.env.AOS_TEST_UPDATES==="1") {
      await require("./test-updates.cjs")({page,desktop,root});
      assert.deepEqual(errors,[]);
      return;
    }
    if(process.env.AOS_TEST_RUNNER==="1") {
      await require("./test-runner.cjs")({page,desktop,snap});
      assert.deepEqual(errors,[]);
      return;
    }
    await page.locator(".launcher-button").first().click();
    await page.locator(".launcher button").filter({hasText:".app Uploader"}).click();
    await page.locator(".upload-drop").waitFor();
    await page.waitForTimeout(400);
    const bounds=await page.locator(".system-window:has(.upload-panel)").boundingBox();
    assert(bounds.y>=0,"The top of the uploader window is clipped.");
    await snap("main");
    const input=page.locator(".upload-drop input");
    const put=async file=>{
      await input.setInputFiles(file);
      await page.waitForFunction(()=>!document.querySelector(".pick-app").disabled);
      const status=await page.locator(".upload-status").textContent();
      console.log(status.slice(0,150));
      return status;
    };
    if(process.env.AOS_TEST_ICONS==="1") {
      await require("./test-icons.cjs")({page,put,desktop});
      assert.deepEqual(errors,[]);
      return;
    }
    assert.match(await put({name:"broken.app",mimeType:"application/octet-stream",buffer:Buffer.from("INVALID")}),/Choose/);
    assert.match(await put({name:"virus.app",mimeType:"text/html",buffer:Buffer.from("<main>Harmless test</main>")}),/blocked/);
    const hello={name:"Greeting.app",mimeType:"text/html",buffer:Buffer.from("<!doctype html><main>Hello from A-OS</main>")};
    await page.locator(".upload-drop").evaluate(pad=>{
      const transfer=new DataTransfer();
      transfer.items.add(new File(["<!doctype html><main>Hello from A-OS</main>"],"Greeting.app",{type:"text/html"}));
      pad.dispatchEvent(new DragEvent("drop",{bubbles:true,cancelable:true,dataTransfer:transfer}));
    });
    await page.locator(".upload-status").filter({hasText:"Greeting.app added"}).waitFor();
    assert.match(await put(hello),/Greeting \(2\).app added/);
    const archive=zipSync({
      "sample/manifest.json":strToU8(JSON.stringify({id:"note",name:"My Notes",version:"1.0.0",entry:"page/main.html"})),
      "sample/page/main.html":strToU8('<!doctype html><html><head><link rel="stylesheet" href="../style.css"></head><body><textarea id="note"></textarea><script src="note.js"></script></body></html>'),
      "sample/style.css":strToU8("textarea{color:rgb(15, 45, 90)}"),
      "sample/page/note.js":strToU8('os.ready.then(async info=>{const note=document.querySelector("#note");note.value=await os.storage.get("text",info.name); note.oninput=()=>os.storage.set("text",note.value);note.className="ready"})')
    });
    assert.match(await put({name:"Notes.app",mimeType:"application/zip",buffer:Buffer.from(archive)}),/added/);
    if(process.env.AOS_OPENER_SAMPLE)assert.match(await put(process.env.AOS_OPENER_SAMPLE),/added/);
    const download=page.waitForEvent("download");
    await page.locator(".upload-list>div").filter({hasText:"Notes.app"}).getByText("Download").click();
    assert.deepEqual(require("fs").readFileSync(await (await download).path()),Buffer.from(archive));
    await snap("installed");
    const close=async()=>{
      const win=page.locator(".system-window").filter({has:page.locator(".aos-uploader-host")}).last();
      await win.locator('button[title="Close"],button[aria-label="Close"]').first().click();
      await page.waitForTimeout(600);
    };
    const launch=async name=>{
      await page.locator(".desktop-files").getByText(name,{exact:true}).dblclick();
      await page.locator(".aos-uploader-host iframe").last().waitFor();
      return page.frameLocator(".aos-uploader-host iframe").last();
    };
    await close();
    await page.locator(".launcher-button").first().click();
    const search=page.getByPlaceholder("Search apps",{exact:true});
    await search.fill("Greeting.app");
    await page.locator(".launcher [data-aos-package]:visible").filter({hasText:"Greeting"}).first().waitFor();
    assert.equal(await page.locator(".launcher [data-family-app-launcher]:visible").count(),0);
    await search.press("Enter");
    const greeting=page.frameLocator(".aos-uploader-host iframe").last();
    await greeting.getByText("Hello from A-OS").waitFor();
    assert.equal(await greeting.locator("main").evaluate(()=>{try {return !!parent.document;}catch{return false;}}),false);
    await greeting.locator("main").evaluate(()=>notify("Hello from a plain .app"));
    await page.locator(".toast").getByText("Hello from a plain .app",{exact:true}).waitFor();
    await page.locator(".shelf .status").first().click();
    const alert=page.locator(".aos-alert-item").filter({hasText:"Hello from a plain .app"});
    await alert.waitFor();
    assert.match(await alert.innerText(),/Greeting/);
    await alert.getByRole("button").click();
    await alert.waitFor({state:"detached"});
    await page.locator(".shelf .status").first().click();
    console.log("PASS uploaded app search, launch by Enter and dismissible app notification");
    await close();
    const note=await launch("Notes.app");
    await note.locator(".ready").waitFor();
    assert.equal(await note.locator("#note").inputValue(),"My Notes");
    assert.equal(await note.locator("#note").evaluate(el=>getComputedStyle(el).color),"rgb(15, 45, 90)");
    await note.locator("#note").fill("Keep this note");
    await page.waitForTimeout(400);
    await page.reload({waitUntil:"domcontentloaded"});
    await desktop();
    await snap("desktop");
    const reopened=await launch("Notes.app");
    await reopened.locator(".ready").waitFor();
    assert.equal(await reopened.locator("#note").inputValue(),"Keep this note");
    await close();
    await require("./test-calculator.cjs")({page,snap});
    await require("./test-system.cjs")({page,desktop,launch,close,snap});
    if(process.env.AOS_OPENER_SAMPLE) {
      const sample=await launch("app-0.1.0.app");
      await sample.getByText("Almost There...").waitFor();
    }
    assert.deepEqual(errors,[]);
    await page.goto(root+"?aosLiveIso=1",{waitUntil:"domcontentloaded"});
    assert.equal(await page.evaluate(()=>typeof window.AOS_APP_UPLOADER),"undefined");
    assert.equal(await page.evaluate(()=>typeof window.AOS_SYSTEM_FILES),"undefined");
    console.log("PASS web-only uploader, files, duplicates, downloads, isolated WebOS, persistence and ISO exclusion");
  } catch(e) {
    console.log((await page.locator("body").innerText({timeout:1400})).slice(-355));
    await snap("error").catch(()=>{});
    throw e;
  } finally{await browser.close();}
}
run().catch(e=>{console.error(e.stack.slice(0,690));process.exitCode=1});
