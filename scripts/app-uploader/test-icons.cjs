const assert=require("node:assert/strict");
const {zipSync,strToU8}=require("fflate");
const {readFileSync}=require("node:fs");
const path=require("node:path");

module.exports=async({page,put,desktop})=>{
  const small=await page.evaluate(()=>{
    const canvas=document.createElement("canvas");
    canvas.width=canvas.height=16;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="#d93";ctx.fillRect(0,0,16,16);
    return ["png","jpeg","webp"].map(type=>canvas.toDataURL("image/"+type).split(",")[1]);
  });
  const [png,jpg,webp]=small.map(b=>Buffer.from(b,"base64"));
  const head=Buffer.from([0,0,1,0,1,0,16,16,0,0,1,0,32,0,0,0,0,0,22,0,0,0]);
  head.writeUInt32LE(png.length,14);
  const svg=strToU8('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><circle cx="8" cy="8" r="8" fill="#7c3"/></svg>');
  const data={svg,svc:svg,png:readFileSync(path.join(__dirname,"../../public/assets/backgrounds/Aqua A (No A).png")),jpg,webp,ico:Buffer.concat([head,png]),gif:Buffer.from("R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=","base64")};
  const names=Object.keys(data);
  const expected=ext=>"data:image/"+({svg:"svg+xml",svc:"svg+xml",ico:"x-icon",jpg:"jpeg"}[ext]||ext)+";base64,";
  const desktopImage=ext=>page.locator(".desktop-files button").filter({hasText:"sample-"+ext+".app"}).locator("img").first();
  async function check(ext) {
    const img=desktopImage(ext);
    await img.waitFor();
    await page.waitForFunction(([name,prefix])=>[...document.querySelectorAll(".desktop-files button")].some(b=>
      b.textContent.includes(name)&&b.querySelector("img")?.src.startsWith(prefix)&&b.querySelector("img").naturalWidth),["sample-"+ext+".app",expected(ext)]);
  }
  for(const [ext,bytes] of Object.entries(data)){
    const files=ext==="svc"?{"index.html.app":strToU8("<main>Native bundle</main>")}:{
      "manifest.json":strToU8(JSON.stringify({id:"test-"+ext,name:"Test",version:"1.0.0",icon:"other.jpg"})),
      "index.html":strToU8("<main>WebOS bundle</main>"),"other.jpg":jpg
    };
    files[(ext==="webp"?"assets/ICON.":"icon.")+ext]=bytes;
    assert.match(await put({name:"sample-"+ext+".app",mimeType:"application/zip",buffer:Buffer.from(zipSync({sample:files}))}),/added/);
    await check(ext);
  }
  await page.evaluate(url=>{
    const files=JSON.parse(localStorage["aos-files"]);
    files.push({type:"file",parent:"hello-app",id:"sample-folder-icon",name:"icon.png",mime:"image/png",content:url});
    localStorage.setItem("aos-files",JSON.stringify(files));
  },"data:image/png;base64,"+small[0]);
  await page.reload({waitUntil:"domcontentloaded"});
  await desktop();
  for(const ext of names) await check(ext);
  const folder=page.locator(".desktop-files button").filter({hasText:"Hello.app"}).locator("img").first();
  assert.equal(await folder.getAttribute("src"),"data:image/png;base64,"+small[0]);
  await desktopImage("svc").dblclick();
  await page.frameLocator(".aos-uploader-host iframe").getByText("Native bundle").waitFor();
  const title=page.locator(".system-window:has(.aos-uploader-host) header img").last();
  assert.ok((await title.getAttribute("src")).startsWith(expected("svc")));
  await page.locator(".system-window button[title=Close]").first().click();
  await page.locator(".desktop-files").getByText("OS",{exact:true}).dblclick();
  await page.locator(".system-window button b").filter({hasText:/^Apps$/}).first().dblclick();
  await page.locator(".system-window button").filter({hasText:"sample-svg.app"}).first().waitFor();
  for(const ext of names) {
    const icon=page.locator(".system-window button").filter({hasText:"sample-"+ext+".app"}).first().locator("img").first();
    assert.ok((await icon.getAttribute("src")).startsWith(expected(ext)),ext);
  }
  console.log("PASS package icons on upload, desktop, reload, folder, title and Files",names.join(" "));
};
