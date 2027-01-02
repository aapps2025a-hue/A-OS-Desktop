const assert=require("node:assert/strict");
module.exports=async function testSimulator({page,desktop}) {
  const l=selector=>page.locator(selector);
  const retired=["Company","Lucky","Money","STAR","Safe","Unsafe Lab","Bug Inspector","Dead A Screen",
    "Video","Music","Images","AI Services","A-OS Device","System","System Services","Languages","LanguageControl","FileViewSource"];
  const hidden=["A-OS Simulator","Device-OverPowered"];
  // Exercise migration from a desktop with factory placeholders. A user app
  // with a matching filename in Documents must remain available.
  await page.evaluate(()=>{
    const files=JSON.parse(localStorage.getItem("aos-files"));
    files.push({id:"os-program-company",systemApp:"company",type:"file",parent:"os-apps-dir",name:"Company.app",icon:"Company.png",
      content:JSON.stringify({title:"Company",app:"company",icon:"Company.png"},null,2)});
    files.push({id:"my-music",type:"file",parent:"documents",name:"Music.app",content:"<h1>My own music app</h1>"});
    AOS_SYSTEM_FILES.save(files);
  });
  await page.reload({waitUntil:"domcontentloaded"});
  await desktop();
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("aos-files")).some(f=>f.id==="os-program-company")),false);
  const entries=await page.evaluate(()=>AOS_CMD_RUNNER.appEntries().map(e=>[e.name,e.detail]));
  assert.deepEqual(entries.filter(([name])=>retired.includes(name)||hidden.includes(name)),[["Music","A-OS Files"]]);
  assert.ok(entries.some(([name])=>name==="MediaView"));
  await l(".launcher-button").first().click();
  const search=page.getByPlaceholder("Search apps",{exact:true});
  await search.waitFor();
  await l(".launcher [data-aos-package]").filter({hasText:"Music"}).waitFor();
  const buttons=await l(".launcher button").allTextContents();
  assert.deepEqual(buttons.map(t=>t.trim()).filter(t=>t!=="Music" && [...hidden,...retired].includes(t)),[]);
  await search.fill("Settings");
  await search.press("Enter");
  await l(".chrome-app aside").getByText("Apps",{exact:true}).click();
  const tools=l(".aos-hidden-apps");
  await tools.locator("summary").click();
  const device=tools.getByRole("button",{name:"Open Device-OverPowered"});
  await device.waitFor();
  await tools.getByRole("button",{name:"Open A-OS Simulator"}).click();
  const sim=l(".aos-simulator-host");
  const guest=page.frameLocator(".aos-simulator-host iframe");
  const shell=guest.locator("main.desktop");
  await shell.waitFor({timeout:15000});
  assert.equal(await shell.evaluate(()=>window.origin),"null");
  assert.equal(await shell.evaluate(()=>localStorage.getItem("aos-profile")),"Guest");
  assert.equal(await shell.evaluate(()=>localStorage.getItem("aos-files").includes("my-music")),false);
  await shell.evaluate(()=>localStorage.setItem("test-session","temporary"));
  // Translate guest CSS pixels to the actual pointer position on the
  // scaled desktop. The browser driver treats subframe pixels as unscaled.
  async function clickGuest(button) {
    await button.waitFor();
    await button.evaluate(el=>Promise.all(el.getAnimations({subtree:true}).filter(a=>a.effect.getComputedTiming().endTime<600).map(a=>a.finished.catch(()=>{}))));
    const position=await button.evaluate(el=>{
      const r=el.getBoundingClientRect();
      return [(r.left+r.width/2)/innerWidth,(r.top+r.height/2)/innerHeight];
    });
    const bounds=await sim.locator("iframe").boundingBox();
    await page.mouse.click(bounds.x+position[0]*bounds.width,bounds.y+position[1]*bounds.height);
  }
  await clickGuest(guest.locator(".launcher-button").first());
  const field=guest.getByPlaceholder("Search apps",{exact:true});
  await field.fill("Calculator");
  await guest.locator(".launcher").evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished.catch(()=>{}))));
  await clickGuest(guest.locator(".launcher button").filter({hasText:"Calculator"}).first());
  await guest.frameLocator(".aos-calculator-host iframe").getByRole("button",{name:"Equals"}).waitFor();
  assert.equal(await l(".aos-calculator-host").count(),0);
  const checkSize=async(w,h)=>{
    const viewport=await shell.evaluate(async(_,[w,h])=>{
      for(let i=0;i<40 && (innerWidth!==w || innerHeight!==h);i++)
        await new Promise(resolve=>requestAnimationFrame(resolve));
      return [innerWidth,innerHeight];
    },[w,h]);
    assert.deepEqual(viewport,[w,h]);
  };
  for(const [device,w,h] of [["tablet",820,1080],["phone",390,844],["desktop",1280,800]]) {
    await sim.locator("select").selectOption(device);
    await checkSize(w,h);
    await sim.getByRole("button",{name:"Rotate"}).click();
    await checkSize(h,w);
  }
  assert.equal(await shell.evaluate(()=>localStorage.getItem("test-session")),"temporary");
  await sim.getByRole("button",{name:"Restart"}).click();
  await shell.waitFor({timeout:15000});
  assert.equal(await shell.evaluate(()=>localStorage.getItem("test-session")),null);
  assert.equal(await page.evaluate(()=>localStorage.getItem("aos-profile")),"Person");
  assert.equal(await page.evaluate(()=>localStorage.getItem("aos-files").includes("my-music")),true);
  await l(".system-window:has(.aos-simulator-host) button:is([title='Close'],[aria-label='Close'])").first().click();
  await sim.waitFor({state:"detached"});
  await device.click();
  await l(".system-window").filter({hasText:"Device-OverPowered"}).last().waitFor();
  console.log("PASS migration, search, hidden apps, simulated calculator, isolation, device sizes, rotation and restart");
};
