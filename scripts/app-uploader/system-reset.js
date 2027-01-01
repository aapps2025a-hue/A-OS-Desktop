// Restore factory files by stable ID. Never treat a matching filename alone as
// proof that a file belongs to A-OS.
export function refreshedFiles(files,defaults,programs,uploadFile) {
  const byPath=f=>f.parent+"\0"+f.name.toLowerCase();
  const existing=new Map(files.map(f=>[f.id,f]));
  const factory=new Map();
  const paths=new Set();
  for(const item of [...defaults,...programs]) {
    const path=byPath(item);
    if(paths.has(path)) continue;
    const previous=existing.get(item.id);
    const replace=item.systemApp || item.parent==="os-images-dir" ||
      ["os-root","os-images-dir","os-apps-dir","os-splash","hello-app","hello-app-html"].includes(item.id);
    if(previous && !replace) continue;
    const restored={...item};
    if(previous?.parent==="root" && item.parent==="root") {
      for(const axis of ["x","y"]) if(previous[axis]!=null) restored[axis]=previous[axis];
    }
    factory.set(item.id,restored);
    paths.add(path);
  }

  const result=[...factory.values()];
  const occupied=new Set([...paths,...files.map(byPath)]);
  for(const file of files) {
    if(factory.has(file.id)) continue;
    let keep=file;
    if(paths.has(byPath(file))) {
      const dot=file.name.lastIndexOf(".");
      const stem=dot>0?file.name.slice(0,dot):file.name,ext=dot>0?file.name.slice(dot):"";
      let index=1;
      do { keep={...file,name:stem+" (saved "+index+")"+ext}; index++; } while(occupied.has(byPath(keep)));
      occupied.add(byPath(keep));
    }
    result.push(keep);
  }
  // A deleted /OS/Apps can leave desktop shortcuts with no launcher.
  for(const shortcut of files) {
    if(shortcut.uploadId && shortcut.id===shortcut.uploadId && !existing.has("os-upload-"+shortcut.uploadId))
      result.push(uploadFile(shortcut,result));
  }
  return result;
}
