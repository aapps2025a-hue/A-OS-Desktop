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
    assert.deepEqual(errors,[]);
    console.log("PASS A-OS desktop and Guest stores, web installer, Studio, search, guest isolation and launcher");
  }finally{server.close();await browser.close();}
}
run().catch(e=>{console.error(e.stack.slice(0,800));process.exitCode=1;});
