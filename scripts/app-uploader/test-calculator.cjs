const assert=require("node:assert/strict");

module.exports=async function testCalculator({page,snap}){
  const open=async()=>{
    await page.locator(".launcher-button").first().click();
    await page.locator(".launcher button").filter({hasText:"Calculator"}).click();
    await calc.locator("#value").waitFor();
    await page.waitForTimeout(450);
  };
  const win=page.locator(".system-window:has(.aos-calculator-host)").last();
  const calc=win.frameLocator("iframe");
  const value=()=>calc.locator("#value").textContent();
  const key=k=>calc.locator('[data-key="'+k+'"]').click();
  const fits=async()=>{
    const bounds=await win.boundingBox();
    const eq=await calc.locator('[data-key="="]').boundingBox();
    assert(bounds.width<=355 && bounds.height<=550 && bounds.y>=0);
    assert(eq.y+eq.height<bounds.y+bounds.height,"Equals must fit below the title bar");
    assert(await calc.locator(".keys button:visible").evaluateAll(keys=>keys.every(key=>key.clientHeight>=20)));
  };
  async function close() {
    await win.locator('button[title="Close"],button[aria-label="Close"]').first().click();
    await win.waitFor({state:"detached"});
  }
  await page.evaluate(()=>localStorage.setItem("aos-window-size-calculator",JSON.stringify({width:918,height:720})));
  await open();
  await fits();
  assert.equal(await calc.locator(".advanced-key:visible").count(),0);
  assert.deepEqual(await calc.locator(".icons img").evaluateAll(images=>images.map(i=>i.naturalWidth)),[2000,2000,2000]);
  await page.keyboard.type("2.5*8");
  await page.keyboard.press("Enter");
  assert.equal(await value(),"20");
  await snap("calc");
  await key("c"); await key("8"); await key("/"); await key("0"); await key("=");
  assert.match(await value(),/divide by zero/);
  await key("9");
  await calc.locator("#mode-toggle").click();
  await key("sqrt");
  assert.equal(await value(),"3");
  await fits();
  await calc.getByRole("button",{name:"Gradient icon"}).click();
  await page.waitForFunction(()=>JSON.parse(localStorage["aos-files"]).find(f=>f.systemApp==="calculator").icon==="Calculator Gradient.png");
  await snap("advanced");
  await close();
  await page.setViewportSize({width:920,height:595});
  await open();
  assert.equal(await calc.locator(".advanced-key:visible").count(),0);
  assert.equal(await calc.getByRole("button",{name:"Gradient icon"}).getAttribute("aria-pressed"),"true");
  await fits();
  await calc.locator("#mode-toggle").click();
  await fits();
  await snap("calc-small");
  await close();
  await page.setViewportSize({width:1366,height:840});
  console.log("PASS compact Calculator, keyboard, math, error reset, advanced mode, three icons, saved icon and small screen");
};
