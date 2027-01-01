import {inspect} from "./packages.js";
import {BlobWriter,ZipWriter,Uint8ArrayReader} from "@zip.js/zip.js/index-native.js";

async function replaceEntry(file,app,html) {
  if(!app.resources) return new File([html],file.name,{type:"text/html"});
  const archive=new ZipWriter(new BlobWriter("application/zip"),{useWebWorkers:false});
  const revised=new TextEncoder().encode(html);
  for(const [path,bytes] of app.resources)
    await archive.add(path,new Uint8ArrayReader(path===app.entry?revised:bytes));
  return new File([await archive.close()],file.name,{type:"application/zip"});
}

export async function editApp({file,original,parse,get,valid,uploads,notify,write}) {
  if(!file || document.querySelector(".os-app-editor")) return;
  const user=localStorage.getItem("aos-profile");
  const dialog=document.createElement("dialog");
  dialog.className="os-app-editor";
  dialog.setAttribute("aria-labelledby","os-editor-name");
  dialog.innerHTML='<header><div><small>/OS/Apps</small><h2 id="os-editor-name"></h2></div><button aria-label="Close">×</button></header>'+
    '<p></p><textarea aria-label="App source" spellcheck="false" autocapitalize="off"></textarea>'+
    '<output role="status"></output><footer><button class="original">Restore original</button><span></span>'+
    '<button class="cancel">Cancel</button><button class="save">Save changes</button></footer>';
  const field=dialog.querySelector("textarea"),status=dialog.querySelector("output");
  const save=dialog.querySelector(".save"),reset=dialog.querySelector(".original");
  const close=()=>dialog.close();
  dialog.querySelector("h2").textContent=file.name;
  dialog.querySelector("header button").onclick=dialog.querySelector(".cancel").onclick=close;
  dialog.onclose=()=>dialog.remove();
  reset.hidden=!original;
  reset.onclick=()=>{field.value=original.content;status.textContent="Save changes to restore this version.";};
  dialog.querySelector("p").textContent=original && !parse(original)?.html?
    "Edit the title, app ID or icon filename, or replace the launcher with HTML. Changes apply next time you open the app.":
    "Edit the HTML entry page. Images can use /OS/Images/filename. Changes apply next time you open the app.";
  document.body.append(dialog);
  dialog.showModal();
  save.disabled=field.disabled=true;
  let source,app;
  try {
    if(file.uploadId) {
      source=await uploads.get(file.uploadId);
      if(!source) throw Error("Original package unavailable. Upload it again.");
      app=await inspect(source);
    }
    field.value=app?app.html:file.content;
  } catch(error){status.textContent=error.message;return;}
  save.disabled=field.disabled=false;
  field.focus();
  function checkCurrent(){
    const current=get(file.id);
    if(!dialog.open || !current || user!==localStorage.getItem("aos-profile") ||
        current.content!==file.content || current.revision!==file.revision)
      throw Error("The file changed. Reopen it to edit the latest version.");
    return current;
  }
  save.onclick=async()=>{
    save.disabled=true;
    try {
      const text=field.value;
      const config=parse({content:text,name:file.name});
      if(!config || (!config.html && (!original || !valid(config.app)))) throw Error("Enter valid HTML or a launcher with a title and an existing app ID.");
      let revision;
      if(config.html) {
        const revised=source?await replaceEntry(source,app,text):new File([text],file.name);
        await inspect(revised);
        if(source) {
          checkCurrent();
          await uploads.put(file.uploadId,revised);
          revision={revision:crypto.randomUUID(),size:revised.size};
        }
      }
      try {
        const current=checkCurrent();
        write({...current,...(revision||{content:text}),icon:config.icon||current.icon});
      } catch(error) {
        if(revision) await uploads.put(file.uploadId,source,user);
        throw error;
      }
      close();
      notify(file.name+" saved. Reopen the app to see your changes.");
    } catch(error){status.textContent=error.message;}
    finally {save.disabled=false;}
  };
  dialog.addEventListener("keydown",e=>{
    if((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==="s") {e.preventDefault();e.stopPropagation();save.click();}
  });
}
