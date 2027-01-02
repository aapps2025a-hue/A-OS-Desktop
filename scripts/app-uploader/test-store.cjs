// npm run test:store runs against local files and stubs the public catalog.
const {chromium}=require("playwright-core");
const {zipSync,unzipSync}=require("fflate");
const assert=require("node:assert/strict");
const {createHash}=require("node:crypto");
const path=require("node:path");
const fs=require("node:fs");
const root=path.resolve(__dirname,"../../public");
const {createServer}=require("node:http");
const extension={".js":"application/javascript",".html":"text/html",".css":"text/css",".svg":"image/svg+xml",".png":"image/png"};
async function run(){
  const {unpack}=await import("./store-policy.mjs");
  const browser=await chromium.launch({executablePath:process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe",headless:true});
  // Opaque Guest frames need real script responses from the same server as A-OS.
  const server=createServer((req,res)=>{
    const file=path.resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname));
    if(!file.startsWith(root+path.sep)||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()) return res.writeHead(404).end();
    res.setHeader("Content-Type",extension[path.extname(file)]||"application/octet-stream");
    fs.createReadStream(file).pipe(res);
  });
  try {
    await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
    const origin="http://127.0.0.1:"+server.address().port;
    const p=await browser.newPage({viewport:{width:1366,height:840}});
    const errors=[];
    p.on("pageerror",err=>errors.push(err.message));
    let apps=[],bytes;
    const l=s=>p.locator(s);
    p.setDefaultTimeout(6000);
    await p.route("**/*",r=>{
      const url=new URL(r.request().url());
      if(url.origin===origin) return r.continue();
      if(url.hostname==="scramjet.mercurywork.shop") return r.fulfill({contentType:"text/html",
        body:'<body style="padding:120px"><button onclick="parent.postMessage({type:\'aos-new-tab\',url:\'https://example.org/next\'},\'*\')">Web link</button></body>'});
      if(url.hostname==="raw.githubusercontent.com"){
        const headers={"access-control-allow-origin":"*"};
        if(url.pathname.endsWith("/catalog.json"))return r.fulfill({headers,json:{apps,commit:"a".repeat(40)}});
        if(url.pathname.endsWith("/apps/app.app"))return r.fulfill({headers,body:bytes});
      }
      return r.abort();
    });
    await p.goto(origin+"/store-dev.html");
    const getPackage=async()=>{
      const d=p.waitForEvent("download");
      await l("#export").click();
      const download=await d;
      assert.equal(download.suggestedFilename(),"app.app");
      await l("#done[open]").waitFor();
      assert.equal(await l("#upload").getAttribute("href"),"https://github.com/aapps2025a-hue/A-Store-Apps/upload/main/apps");
      await l("#done button").click();
      return fs.readFileSync(await download.path());
    };
    const original=await getPackage();
    const {manifest:m}=await unpack(original);
    assert.deepEqual(m,{id:"app",name:"A-Paint",version:"1.3.0",description:"Notes that save themselves",icon:"icon.png",entry:"index.html",
      window:{width:480,height:420,minWidth:280,minHeight:200},permissions:[]});
    for(const mutate of [
      f=>delete f["manifest.json"], f=>delete f["index.html"],f=>delete f["icon.png"],
      f=>f["manifest.json"]=Buffer.from(JSON.stringify({...m,permissions:["unknown"]})),
      f=>f["manifest.json"]=Buffer.from(JSON.stringify({...m,window:{...m.window,minWidth:999}})),
      f=>f["other.txt"]=Buffer.from("static test fixture mentioning document.cookie"),
      f=>f["test.js"]=Buffer.from('window.open("file:///example.html")'),
      f=>f["test.js"]=Buffer.from('window.open("https://example.com"); fetch("https://example.com")'),
      f=>f["test.js"]=Buffer.from('window.open("https://user:pass@example.com")'),
      f=>f["test.html"]=Buffer.from('<a target="_blank" href="https://example.com/">A</a><script src="https://example.com/file.js"></script>'),
      f=>f["extra.bin"]=Buffer.from("invalid")
    ]){
      const changed=unzipSync(original);
      mutate(changed);
      await assert.rejects(unpack(zipSync(changed)));
    }
    await l("#transparent").check();
    for(const box of await l("#access input").all()) await box.check();
    const custom=await getPackage();
    const edited=await unpack(custom);
    assert.equal(edited.manifest.window.transparent,true);
    assert.deepEqual(edited.manifest.permissions,["file-saving","pc-control","app-control","file-control"]);
    await l("#files").getByText("manifest.json").click();
    await l(".cm-content").click();
    await p.keyboard.press("Control+a");
    await p.keyboard.insertText("{}");
    await l("#export").click();
    assert.match(await l("#notice").innerText(),/unique id/);
    assert.equal(await l("#done[open]").count(),0);
    await p.waitForTimeout(400);
    await p.reload();
    await l("#notice.error").waitFor();
    for(const width of [320,390,768,1024,1440]){
      await p.setViewportSize({width,height:800});
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    const demo=unzipSync(original);
    demo["index.html"]=Buffer.from('<main><button onclick="notify(\'Studio notification\')">Send</button><a target="_blank" href="help.html">Help</a></main>');
    demo["help.html"]=Buffer.from("<main>Help preview</main>");
    p.once("dialog",d=>d.accept());
    await l("#picker").setInputFiles({name:"demo.app",mimeType:"application/zip",buffer:Buffer.from(zipSync(demo))});
    const preview=p.frameLocator("#preview iframe");
    await preview.getByText("Send").click();
    await l("#notice").filter({hasText:"Studio notification"}).waitFor();
    await preview.getByText("Help").click();
    await p.frameLocator("dialog.link-preview iframe").getByText("Help preview").waitFor();
    await l("dialog.link-preview button").click();
    const icon="data:image/png;base64,"+Buffer.from(edited.files.get("icon.png")).toString("base64");
    const record=(manifest,data)=>({...manifest,icon,sha256:createHash("sha256").update(data).digest("hex")});
    bytes=custom;
    apps=[record(m,original)];
    await p.goto(origin+"/store.html");
    const card=l('[data-slug="app"]');
    await card.waitFor();
    await card.locator("[data-astore-action]").click();
    await l(".astore-toast").filter({hasText:/does not match/}).waitFor();
    assert.equal(await l(".astore-app-instance").count(),0);
    bytes=original;
    await card.getByText("Install",{exact:true}).click();
    await card.getByText("Open",{exact:true}).click();
    const live=p.frameLocator(".astore-app-window iframe");
    const canvas=live.locator("canvas");
    await live.getByText("Clear").click();
    await canvas.evaluate(()=>notify("App notification"));
    await l(".astore-toast").filter({hasText:"App notification"}).waitFor();
    assert.deepEqual(await canvas.evaluate(()=>[typeof AOS.files,typeof AOS.openApp,typeof os.fs]),["undefined","undefined","undefined"]);
    await p.waitForTimeout(220);
    await l(".astore-close").click();
    await p.reload();
    await card.getByText("Open",{exact:true}).click();
    await canvas.waitFor();
    await p.waitForTimeout(250);
    assert.equal(await canvas.evaluate(c=>c.getContext("2d").getImageData(626,215,1,1).data[3]),0);
    await l(".astore-close").click();
    await card.getByText("Uninstall",{exact:true}).click();
    await card.getByText("Install",{exact:true}).waitFor();
    apps=[record(edited.manifest,custom)];bytes=custom;
    await p.reload();
    p.once("dialog",d=>d.dismiss());
    await card.getByText("Install",{exact:true}).click();
    await card.getByText("Install",{exact:true}).waitFor();
    p.once("dialog",d=>d.accept());
    await card.getByText("Install",{exact:true}).click();
    await card.getByText("Open",{exact:true}).click();
    await canvas.waitFor();
    assert.deepEqual(await canvas.evaluate(()=>[typeof AOS.files,typeof AOS.saveFile,typeof AOS.openApp,typeof AOS.closeApp,typeof AOS.fullscreen]),["object","function","function","function","function"]);
    assert(await canvas.evaluate(async()=>{
      const name=os.app.dataDir+"/test.txt";
      await AOS.files.writeFile(name,"round trip");
      return (await AOS.files.readText(name))==="round trip";
    }));
    assert.equal(await canvas.evaluate(()=>getComputedStyle(document.body).backgroundColor),"rgba(0, 0, 0, 0)");
    assert.deepEqual(errors,[]);
    console.log("PASS Studio, package rejection, live checks, drafts, mobile layout, hash mismatch, install, permissions, private files and transparency");
    // Exercise the same package through the actual desktop in two isolated profiles.
    bytes=original;
    apps=[record(m,bytes)];
    await p.evaluate(()=>Object.assign(localStorage,{
      "aos-configured":"true","aos-profile":"StoreTest","aos-profile-password-StoreTest":"TestPassword42",
      "aos-password":"TestPassword42","aos-username":"StoreTest","aos-last-seen-release":"4.1","aos-install-release":"4.1"
    }));
    await p.goto(origin+"/a-os.html",{waitUntil:"domcontentloaded"});
    const password=l('input[type="password"]:visible').first();
    await password.waitFor({timeout:20000});
    const launch=async cmd=>{
      await p.keyboard.press("Control+Shift+Alt+r");
      const box=l(".cmd-runner[open]").getByRole("textbox");
      await box.fill(cmd);
      await box.press("Enter");
    };
    const checkStore=async host=>{
      const store=host.locator("[data-astore-desktop]");
      await store.waitFor({timeout:16000});
      await host.locator(".url-install-trigger").click();
      await host.locator(".url-installer").waitFor();
      await host.locator(".url-install-trigger").click();
      await store.locator(".store-grid").getByText("ChatGPT",{exact:true}).first().waitFor();
      await store.locator(".store-grid").getByText("A-Paint",{exact:true}).first().waitFor();
      await store.locator("[data-dev]").click();
      const studio=host.frameLocator("#astore-studio iframe");
      await studio.frameLocator("#preview iframe").locator("canvas").waitFor();
      await studio.locator("#close").click();
      await host.locator("#astore-studio").waitFor({state:"detached"});
      await store.locator("header input").fill("A-Paint");
      const listing=store.locator('[data-slug="app"]');
      await listing.waitFor();
      assert.equal(await store.locator(".store-grid article").count(),1);
      await listing.getByText("Install",{exact:true}).click();
      await listing.getByText("Open",{exact:true}).click();
      await host.frameLocator(".astore-app-window iframe").locator("canvas").waitFor();
      await host.locator(".astore-close").click();
      await host.locator(".astore-app-window").waitFor({state:"detached"});
    };
    await launch("A-Store");
    await checkStore(p.frameLocator(".cmd-guest iframe"));
    await p.getByText("Leave guest",{exact:true}).click();
    await launch("A-Store");
    await p.frameLocator(".cmd-guest iframe").locator('[data-slug="app"]').getByText("Install",{exact:true}).waitFor({timeout:16000});
    await p.getByText("Leave guest",{exact:true}).click();
    await password.fill("TestPassword42");
    await p.getByRole("button",{name:"Continue",exact:true}).click();
    await l(".shelf:visible,.cmd-restart:visible").first().waitFor({timeout:16000});
    if(await l(".cmd-restart").isVisible()) await launch("desktop");
    await l(".shelf").first().waitFor();
    await launch("A-Store");
    await checkStore(p);
    await l(".launcher-button").first().click();
    await l(".launcher [data-astore-installed]").first().click();
    await canvas.waitFor();
    assert.equal(await canvas.evaluate(()=>typeof AOS.openByName),"undefined");
    const upgrade=unzipSync(original);
    const m2={...m,version:"1.4.0"};
    upgrade["manifest.json"]=Buffer.from(JSON.stringify(m2));
    upgrade["index.html"]=Buffer.from("<main>Updated copy</main>");
    bytes=Buffer.from(zipSync(upgrade));
    apps=[record(m2,bytes)];
    await p.waitForFunction(()=>!AOS_STORE_PLATFORM.getState().loading);
    await p.evaluate(()=>AOS_STORE_PLATFORM.loadCatalog(true));
    await l(".astore-update").waitFor();
    assert.match(await l(".astore-update").innerText(),/10s/);
    await live.getByText("Updated copy").waitFor({timeout:16000});
    const [previous]=await p.evaluate(()=>AOS_MARKET.restoreOptions());
    assert.equal(previous.previous,m.version);
    await launch("Settings");
    await l(".chrome-app aside").getByText("Apps",{exact:true}).click();
    await p.getByRole("button",{name:"Restore",exact:true}).click();
    p.once("dialog",d=>d.accept());
    await p.getByRole("button",{name:"Restore A-Paint"}).click();
    await l("dialog.aos-restore").getByText(/restored to 1.3.0/).waitFor();
    await l("dialog.aos-restore button[aria-label=Close]").click();
    await canvas.waitFor();
    await p.evaluate(()=>AOS_STORE_PLATFORM.loadCatalog(true));
    assert.equal(await l(".astore-update").count(),0);
    assert.equal(await p.evaluate(()=>AOS_MARKET.installed()[0].version),m.version);
    console.log("PASS automatic 10s update, Settings restore, and version hold");
    await l(".astore-close").press("Enter");
    await l(".astore-app-window").waitFor({state:"detached"});
    // Model a concurrent uninstall on the same database during a download.
    await p.route("**/apps/app.app",async route=>{
      await p.evaluate(()=>AOS_MARKET.remove({slug:"app"}));
      await route.fulfill({headers:{"access-control-allow-origin":"*"},body:bytes});
    },{times:1});
    const result=await p.evaluate(async()=>{
      const listing=AOS_STORE_PLATFORM.getState().apps.find(app=>app.slug==="app");
      return AOS_MARKET.install(listing).catch(error=>error.message);
    });
    assert.match(result,/Installation changed/);
    await p.evaluate(()=>AOS_STORE_PLATFORM.loadCatalog(true));
    assert.equal(await p.evaluate(()=>AOS_MARKET.installed().length),0);
    console.log("PASS concurrent uninstall stays uninstalled");
    const launchFiles=unzipSync(original);
    launchFiles["manifest.json"]=Buffer.from(JSON.stringify({...m,id:"pointer-test",name:"Pointer test",permissions:["app-control"]}));
    launchFiles["index.html"]=Buffer.from('<main><button onclick="AOS.openByName(\'Calculator\').then(value=>this.textContent=value)">Open</button>'+
      '<button onclick="notify(\'Message from my app\')">Send</button><button onclick="sound(\'Comet\')">Play</button>'+
      '<button onclick="pickMedia().then(files=>{window.picked=files;this.textContent=files.length?files[0].name:\'No selection\'})">Media</button>'+
      '<a href="docs/info.html" target="_blank">Help</a>'+
      '<button onclick="window.open(\'https://example.com/\',\'_blank\'); window.open(\'https://example.com/\')">Link</button>'+
      '<script>window.open("https://example.com/auto")</script></main>');
    launchFiles["docs/info.html"]=Buffer.from('<main>Help in this package</main>');
    await launch(".app Uploader");
    await l(".upload-drop input").setInputFiles({name:"pointer-test.app",mimeType:"application/zip",buffer:Buffer.from(zipSync(launchFiles))});
    p.once("dialog",d=>d.accept());
    await l(".upload-list").getByText("Open",{exact:true}).click();
    const pointer=p.frameLocator('iframe[title="Pointer test"]');
    await pointer.getByText("Open").waitFor();
    assert.equal(await l(".astore-app-instance").count(),0);
    let nativeDialogs=0;
    p.on("filechooser",()=>nativeDialogs++);
    const picker=p.getByRole("dialog",{name:"Choose a file from A-OS Files"});
    await pointer.getByText("Media",{exact:true}).press("Enter");
    await picker.waitFor();
    assert.equal(await picker.getByText("system_specs.pdf",{exact:true}).count(),0);
    await picker.getByText("A-OS 4 Notification.wav",{exact:true}).click();
    await picker.getByPlaceholder("Search storage files...").fill("splash.png");
    await picker.getByText("splash.png",{exact:true}).first().click();
    await picker.getByText("Use Selected").click();
    const pickedButton=pointer.getByText("A-OS 4 Notification.wav",{exact:true});
    await pickedButton.waitFor();
    assert.deepEqual(await pickedButton.evaluate(async()=>Promise.all(window.picked.map(async file=>[
      file instanceof File,file.type,[...new Uint8Array(await file.slice(0,4).arrayBuffer())]
    ]))),[[true,"audio/wav",[82,73,70,70]],[true,"image/png",[137,80,78,71]]]);
    await pickedButton.press("Enter");
    await picker.waitFor();
    assert.equal(await picker.getByPlaceholder("Search storage files...").inputValue(),"");
    await p.keyboard.press("Escape");
    await pointer.getByText("No selection",{exact:true}).waitFor();
    assert.equal(nativeDialogs,0);
    console.log("PASS A-OS media picker, real file bytes, multiple selections and cancellation");
    await p.evaluate(()=>{
      window.startedAudio=[];
      const play=HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play=function(...args){
        this.addEventListener("playing",()=>startedAudio.push(new URL(this.src).pathname),{once:true});
        return play.apply(this,args);
      };
    });
    await pointer.getByText("Send").press("Enter");
    await l(".toast").getByText("Message from my app",{exact:true}).waitFor();
    await pointer.getByText("Play").press("Enter");
    await p.waitForFunction(()=>startedAudio.some(path=>path.endsWith("Comet.wav")));
    await pointer.getByText("Help").press("Enter");
    await p.frameLocator(".astore-app-instance iframe").getByText("Help in this package").waitFor();
    await l(".astore-close").click();
    await p.waitForTimeout(700);
    await pointer.getByText("Link").press("Enter");
    const site=l(".astore-app-instance iframe[data-web-app]");
    await site.waitFor();
    assert.equal(await site.count(),1);
    assert.equal(await site.getAttribute("data-web-app"),"https://example.com/");
    await l(".astore-close").click();
    console.log("PASS A-OS notifications, named WAV playback, packaged links, web windows and popup limits");
    p.once("dialog",d=>d.dismiss());
    await pointer.getByRole("button",{name:"Open"}).press("Enter");
    await pointer.getByText("cancelled",{exact:true}).waitFor();
    assert.equal(await l(".aos-calculator-host").count(),0);
    await p.waitForTimeout(1550);
    p.once("dialog",d=>d.accept());
    await pointer.getByRole("button",{name:"cancelled"}).press("Enter");
    await p.frameLocator(".aos-calculator-host iframe").getByRole("button",{name:"Equals"}).waitFor();
    console.log("PASS desktop launch permission, cancellation and approved Calculator launch");
    await launch("OSInternet");
    await p.frameLocator(".aos-browser iframe").getByText("Web link").press("Enter");
    await p.waitForFunction(()=>JSON.parse(localStorage.getItem("aos-browser-tabs")||"[]").some(t=>t.url==="https://example.org/next"));
    assert.equal(await l(".astore-app-instance").count(),0);
    assert.equal(p.context().pages().length,1);
    console.log("PASS OSInternet opens a web request in its own tab");
    assert.deepEqual(errors,[]);
    console.log("PASS A-OS desktop and Guest stores, web installer, Studio, search, guest isolation and launcher");
  }finally{server.close();await browser.close();}
}
run().catch(e=>{console.error(e.stack.slice(0,800));process.exitCode=1;});
