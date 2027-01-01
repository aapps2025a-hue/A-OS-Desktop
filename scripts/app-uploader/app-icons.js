// Only local image resources qualify. Never insert package markup into the desktop.
const extensions=["svg","svc","png","jpg","jpeg","webp","ico","gif"];
const imageName=/\.(svg|svc|png|jpe?g|webp|ico|gif)$/i;

function candidates(paths,declared) {
  const byName=new Map(paths.map(name=>[name.toLowerCase(),name]));
  const ordered=extensions.map(ext=>byName.get("icon."+ext)).filter(Boolean);
  ordered.push(...paths.filter(name=>/\/icon\.[a-z]+$/i.test(name)&&imageName.test(name)));
  if (typeof declared==="string" && imageName.test(declared)) ordered.push(declared.replace(/^\.\//,""));
  return [...new Set(ordered)];
}

export async function packageIcon(resources,declared,mime) {
  for(const path of candidates([...resources.keys()],declared)) {
    const bytes=resources.get(path);
    if(!bytes?.length) continue;
    const src=await new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(reader.result);
      reader.onerror=()=>reject(reader.error);
      reader.readAsDataURL(new Blob([bytes],{type:mime(path)}));
    });
    // Invalid or unsupported images should leave the launcher usable.
    const image=new Image();
    image.src=src;
    try {await image.decode();return src;} catch {}
  }
}

export function folderIcons(files) {
  const icons=new Map();
  const folders=new Map(files.filter(f=>f.type==="folder" && /\.app$/i.test(f.name)).map(f=>[f.id,new Map()]));
  for(const f of files) {
    if(f.type==="file" && typeof f.content==="string") folders.get(f.parent)?.set(f.name,f.content);
  }
  for(const [id,entries] of folders) {
    for(const file of candidates([...entries.keys()])) {
      const src=entries.get(file);
      const ext=file.split(".").pop().toLowerCase();
      const type={svc:"svg+xml",svg:"svg+xml",jpg:"jpeg",ico:"x-icon"}[ext]||ext;
      const b64=src.match(/^data:[^,]*;base64,([a-z0-9+/=\s]+)$/i);
      if(b64) icons.set(id,"data:image/"+type+";base64,"+b64[1]);
      else if(type==="svg+xml" && /^\s*(?:<\?xml[^>]*>\s*)?<svg\b/i.test(src))
        icons.set(id,"data:image/svg+xml,"+encodeURIComponent(src));
      else if(/^data:image\/svg\+xml,/i.test(src)) icons.set(id,src);
      else if(/^\.\/assets\/(?:icons|os)\/[^/]+$/i.test(src)) icons.set(id,src);
      if(icons.has(id)) break;
    }
  }
  return icons;
}
