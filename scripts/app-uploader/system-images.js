// These are the packaged system images. Photos, user-selected wallpapers and
// sites displayed inside a browser window have their own storage and origin.
const inventory=AOS_BUNDLED_IMAGES;
const missing="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
const byPath=new Map(inventory.map(path=>[path.toLowerCase(),path]));
function assetPath(src) {
  if(typeof src!=="string" || !src.includes("assets/") || /^(?:data|blob):/i.test(src)) return;
  try {
    const url=new URL(src,document.baseURI);
    // srcdoc guests use the parent document's public asset base, with an
    // opaque storage origin. Keep the bundled image allowlist in both cases.
    const origin=window.AOS_GUEST?new URL(document.baseURI).origin:location.origin;
    if(url.origin!==origin && url.hostname!=="a-os-desktop.jsabugueiro.chatgpt.site") return;
    const part=decodeURIComponent(url.pathname).split(/\/assets\//)[1];
    if(!part) return;
    return byPath.get(part.toLowerCase()) || (/^icons\/[^/]+\.(png|jpe?g|svg|webp|gif|ico)$/i.test(part)?part:undefined);
  } catch {}
}
export function imageFiles(defaults) {
  const found=new Set(defaults.filter(f=>f.parent==="os-images-dir").map(f=>assetPath(f.content)));
  return inventory.filter(p=>!found.has(p)).map(path=>{
    const name=path.split("/").pop(), ext=name.split(".").pop().toLowerCase();
    return {id:"os-picture-"+path,name,type:"file",parent:"os-images-dir",
      icon:path.startsWith("icons/")?name:"Image.png",
      mime:"image/"+({svg:"svg+xml",jpg:"jpeg"}[ext]||ext),
      content:"./assets/"+path.slice(0,path.lastIndexOf("/")+1)+encodeURIComponent(name)};
  });
}

export function systemImages() {
  let available, virtual=new Map();
  const requested=new WeakMap();
  function image(src) {
    if(!available) return src;
    const path=assetPath(src);
    if(!path) return src;
    const value=available.get(path);
    return value===true?src:value||missing;
  }
  function resolve(img,src) {
    if(assetPath(src)) requested.set(img,src);
    else requested.delete(img);
    return image(src);
  }
  // Check before assigning a network URL. Reconcile existing icons, including
  // ones created from DOM templates, when a file is moved or restored.
  const proto=HTMLImageElement.prototype;
  const descriptor=Object.getOwnPropertyDescriptor(proto,"src");
  const set=proto.setAttribute;
  Object.defineProperty(proto,"src",{...descriptor,set(src){descriptor.set.call(this,resolve(this,src));}});
  proto.setAttribute=function(attr,value){
    return set.call(this,attr,attr==="src"?resolve(this,value):value);
  };
  function reconcile(img) {
    const src=img.getAttribute("src");
    const original=requested.get(img)||src;
    if(!original || !assetPath(original)) return;
    const resolved=resolve(img,original);
    if(resolved!==src) set.call(img,"src",resolved);
  }
  function update(files) {
    const next=new Map(),paths=new Map();
    for(const file of files) {
      if(file.type!=="file" || !/^image\//.test(file.mime)) continue;
      const path=assetPath(file.content);
      const data=/^data:image\//i.test(file.content)?file.content:null;
      if(path && byPath.has(path.toLowerCase()) && file.name===path.split("/").pop()) next.set(path,true);
      if(data && file.parent==="os-images-dir") {
        const original=inventory.find(p=>p.endsWith("/"+file.name));
        next.set(original||"icons/"+file.name,data);
      }
      if(file.parent==="os-images-dir" && (data || path && byPath.has(path.toLowerCase())))
        paths.set(file.name.toLowerCase(),data||"./assets/"+path.split("/").map(encodeURIComponent).join("/"));
    }
    virtual=paths;
    if(available && available.size===next.size && [...next].every(([p,v])=>available.get(p)===v)) return;
    available=next;
    document.querySelectorAll("img[src]").forEach(reconcile);
  }
  function fromOS(path) {
    try {return virtual.get(decodeURIComponent(path).toLowerCase());} catch {return null;}
  }
  return {update,image,fromOS,reconcile};
}
