const {chromium}=require("playwright-core");
const assert=require("node:assert/strict");
const path=require("node:path"),os=require("node:os");
const root=process.env.AOS_WEB_URL || "http://127.0.0.1:5019/a-os.html";

async function test(browser,secure,width,height) {
  const page=await browser.newPage({viewport:{width,height},reducedMotion:"reduce"});
  page.setDefaultTimeout(13000);
  const label=secure?"secure":"local";
  const snap=async n=>{
    if(process.env.AOS_SETUP_SHOTS) await page.screenshot({path:path.join(os.tmpdir(),"hello-"+label+n+".png")});
    assert(await page.locator(".hello-setup").evaluate(el=>el.scrollWidth<=el.clientWidth+1),"Too wide at "+n);
  };
  const button=name=>page.getByRole("button",{name,exact:true});
  const next=()=>button("Next").click();
  const errors=[];
  page.on("pageerror",err=>{errors.push(err.message);console.log("Page error",err.message.slice(0,160));});
  await page.route("**/*",r=>{
    const url=new URL(r.request().url());
    if(url.origin===new URL(root).origin) return r.continue();
    // No real accounts or credentials are used to exercise signup/login.
    if(url.hostname==="identitytoolkit.googleapis.com") return r.fulfill({json:{idToken:"test",refreshToken:"test",localId:"demo",email:"hello@example.test"}});
    return r.abort();
  });
  try {
    if(!secure){
      let release;
      const waiting=new Promise(resolve=>{release=resolve;});
      await page.route("**/aos-web-uploader.js*",async route=>{
        await waiting;
        await route.continue();
      },{times:1});
      await page.goto(root,{waitUntil:"commit"});
      try {
        await page.waitForFunction(()=>!!window.AOS_BOOT_GIF);
        await page.keyboard.press("Control+Shift+Alt+r");
      } finally {release();}
      const pending=page.getByLabel("App name or command");
      await pending.waitFor();
      await page.keyboard.press("Escape");
    } else await page.goto(root,{waitUntil:"domcontentloaded"});
    await page.locator("#aos-boot-sequence").waitFor({state:"detached"});
    await page.locator(".hello-start").waitFor();
    await snap(1);
    if(!secure) {
      await page.keyboard.press("Control+Shift+Alt+r");
      const runner=page.getByLabel("App name or command");
      await runner.fill("calculator");
      await runner.press("Enter");
      const guest=page.frameLocator(".cmd-guest iframe");
      await guest.frameLocator(".aos-calculator-host iframe").getByRole("button",{name:"Equals"}).waitFor();
      await page.getByRole("button",{name:"Leave guest"}).click();
      assert.notEqual(await page.evaluate(()=>localStorage.getItem("aos-configured")),"true");
    }
    await button("Let’s GO!").click();
    await snap(2);
    await page.keyboard.press("Control+Shift+Alt+r");
    const command=page.getByLabel("App name or command");
    await command.fill("setup");
    await command.press("Enter");
    await button("Let’s GO!").click();
    await next();
    await page.getByRole("alert").waitFor();
    await page.getByLabel("Name",{exact:true}).fill("New User");
    if(secure) {
      await page.getByLabel("Password",{exact:true}).fill("test-only");
      await page.getByLabel("Confirm password").fill("no");
      await next();
      await page.getByText("The passwords don’t match.").waitFor();
      await button("Show password").click();
      await page.getByLabel("Confirm password").fill("test-only");
    } else await button("Without Password").click();
    await next();
    await snap(3);
    await button("Back").click();
    assert.equal(await page.getByLabel("Name",{exact:true}).inputValue(),"New User");
    await next();
    if (secure) {
      await page.getByLabel("Email",{exact:true}).fill("hello@example.test");
      await page.getByLabel("A-Applications password").fill("test-only");
      await button("LOGIN!").click();
      await button("Change account").waitFor();
    } else await button("Local Account").click();
    await next();
    await button("GradientIcon").click();
    await page.locator("[data-region]").selectOption("GB");
    await page.locator("[data-logo]").selectOption("OldShadow");
    await snap(4);
    await next();
    await page.locator(".hello-options button").filter({hasText:"DuckDuckGo"}).click();
    await snap(5);
    await next();
    await button("Refresh").click();
    await snap(6);
    await next();
    await page.getByText("Installing... 60% There.").waitFor();
    await snap(7);
    await page.locator(".hello-setup").waitFor({state:"detached"});
    if(secure){
      await page.locator(".login-modern input[type=password]").first().fill("test-only");
      await button("Continue").click();
      await page.locator("main.desktop").waitFor();
      if(await page.locator(".cmd-restart").isVisible()){
        await page.keyboard.press("Control+Shift+Alt+r");
        await page.getByLabel("App name or command").fill("desktop");
        await page.keyboard.press("Enter");
      }
    }
    await page.locator(".shelf").first().waitFor();
    const state=await page.evaluate(()=>({
      configured:localStorage["aos-configured"],name:localStorage["aos-profile"],profiles:JSON.parse(localStorage["aos-profiles"]),
      icons:JSON.parse(localStorage["aos-device-style"]),search:window.AOSSearchURL("test me")
    }));
    assert.equal(state.configured,"true");
    assert.equal(state.name,"New User");
    assert.equal(state.profiles.length,1);
    assert.equal(state.profiles[0].role,"administrator");
    assert.equal(state.profiles[0].aApplicationsEmail,secure?"hello@example.test":undefined);
    assert.deepEqual(state.icons,{pack:"GradientIcon",logo:"OldShadow",region:"GB"});
    assert.equal(state.search,"https://duckduckgo.com/?q=test%20me");
    assert.deepEqual(errors,[]);
    console.log("Setup OK",label,width,height);
  } catch(e) {
    console.log(page.url(),(await page.locator("body").innerText()).slice(0,175));
    await page.screenshot({path:path.join(os.tmpdir(),"hello-error-"+label+".png")});
    throw e;
  } finally {await page.close();}
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe",headless:true,args:["--disable-gpu"]});
  try {
    await test(browser,false,1366,768);
    await test(browser,true,390,844);
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
