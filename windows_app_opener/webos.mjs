// This adapter executes inside the normal sandboxed page. It receives a file
// listing and app metadata, never a host object, Windows path or IPC channel.
function installWebOS(info, listing, allowFiles) {
  "use strict";
  Object.freeze(info.permissions);
  Object.freeze(info);
  const appRoot = "/apps/" + info.id;
  const prefix = "webos-v1:" + info.id + ":";
  const enc = new TextEncoder(), dec = new TextDecoder();
  const watchers = new Set();
  const inside = (base, path) => base === path || path.startsWith(base + "/");
  const key = path => prefix + path;
  function OsError(code, message) {
    return Object.assign(new Error(message), {name:"OsError",code});
  }
  const missing = () => OsError("ENOENT","No such file or directory");
  const denied = () => OsError("EACCES","This path is outside the app's private workspace.");
  function normalize(path) {
    if (typeof path !== "string" || !path.startsWith("/") || path.length > 2048 ||
        /[\\\0]/.test(path) || path.split("/").includes("..")) throw denied();
    return "/" + path.split("/").filter(p=>p && p!==".").join("/");
  }
  const readable = [info.dataDir, appRoot], writable = [info.dataDir];
  for (const p of info.permissions) {
    const match = /^fs\.(read|write):(\/.*)$/.exec(p);
    if (!match) continue;
    const root = normalize(match[2]);
    if (!inside("/home/user",root) && !inside("/tmp",root)) continue;
    readable.push(root);
    if (match[1] === "write") writable.push(root);
  }
  function checked(path,write=false) {
    path = normalize(path);
    if (!(write ? writable : readable).some(base=>inside(base,path))) throw denied();
    return path;
  }
  const builtins = new Map(readable.map(p=>[p,{type:"dir",size:0}]));
  for (const [file,size] of listing) {
    const bits = file.split("/");
    let current = appRoot;
    for (const bit of bits.slice(0,-1)) {
      current += "/" + bit;
      builtins.set(current,{type:"dir",size:0});
    }
    builtins.set(appRoot + "/" + file,{type:"file",size});
  }
  const parent = path => path.slice(0,path.lastIndexOf("/")) || "/";
  function meta(path) {
    const saved = localStorage.getItem(key(path));
    if (saved === null) return builtins.get(path);
    return JSON.parse(saved);
  }
  function listPaths() {
    const paths = new Set(builtins.keys());
    for (let i=0;i<localStorage.length;i++) {
      const name = localStorage.key(i);
      if (name?.startsWith(prefix)) paths.add(name.slice(prefix.length));
    }
    return [...paths];
  }
  function emit(type,path) {
    for (const w of watchers) {
      if (w.path === path || parent(path) === w.path || (w.recursive && inside(w.path,path))) {
        queueMicrotask(()=>w.callback({type,path}));
      }
    }
  }
  function save(path,item) {
    if (inside(appRoot,path)) throw denied();
    try { localStorage.setItem(key(path),JSON.stringify({...item,mtime:Date.now()})); }
    catch { throw OsError("ENOSPC","App storage is full."); }
    emit("write",path);
  }
  function ensureDir(path, recursive) {
    const item = meta(path);
    if (item?.type === "dir") return;
    if (item) throw OsError("ENOTDIR","Expected a directory");
    if (!recursive) throw missing();
    checked(path,true);
    ensureDir(parent(path),true);
    save(path,{type:"dir",size:0});
  }
  const fs = {
    async stat(path) {
      path = checked(path);
      const item = meta(path);
      if (!item) throw missing();
      return {name:path.split("/").pop(),path,type:item.type,size:item.size,mtime:item.mtime || 0};
    },
    async exists(path) { return !!meta(checked(path)); },
    async readdir(path) {
      path = checked(path);
      ensureDir(path,false);
      return Promise.all(listPaths().filter(p=>parent(p)===path).sort().map(p=>fs.stat(p)));
    },
    async readFile(path) {
      path = checked(path);
      const item = meta(path);
      if (!item) throw missing();
      if (item.type !== "file") throw OsError("EISDIR","Expected a file");
      if (inside(appRoot,path)) {
        const url = "/" + path.slice(appRoot.length+1).split("/").map(encodeURIComponent).join("/");
        const result = await fetch(url,{headers:{"x-webos-read":"1"}});
        if (!result.ok) throw missing();
        return new Uint8Array(await result.arrayBuffer());
      }
      return Uint8Array.fromBase64(item.data);
    },
    async readText(path) { return dec.decode(await fs.readFile(path)); },
    async readJSON(path) { return JSON.parse(await fs.readText(path)); },
    async writeFile(path,value,opts={}) {
      path = checked(path,true);
      if (value instanceof Blob) value = await value.arrayBuffer();
      const bytes = typeof value === "string" ? enc.encode(value) : ArrayBuffer.isView(value)
        ? new Uint8Array(value.buffer,value.byteOffset,value.byteLength) : new Uint8Array(value);
      if (bytes.byteLength > 3*1024*1024) throw OsError("ENOSPC","File exceeds private storage limit.");
      ensureDir(parent(path),opts.recursive);
      const item = meta(path);
      if (item?.type === "dir") throw OsError("EISDIR","Expected a file");
      if (item && opts.overwrite === false) throw OsError("EEXIST","File exists");
      save(path,{type:"file",size:bytes.length,data:bytes.toBase64()});
    },
    async writeJSON(path,value,opts) { return fs.writeFile(path,JSON.stringify(value),opts); },
    async mkdir(path,opts={}) {
      path = checked(path,true);
      if (meta(path) && !opts.recursive) throw OsError("EEXIST","Directory exists");
      if (!meta(path)) ensureDir(parent(path),opts.recursive);
      ensureDir(path,true);
    },
    async rm(path,opts={}) {
      path = checked(path,true);
      if (!meta(path) && !opts.force) throw missing();
      const removed = listPaths().filter(p=>inside(path,p));
      if (!opts.recursive && removed.some(p=>p!==path)) throw OsError("ENOTEMPTY","Directory is not empty");
      for (const p of removed) localStorage.removeItem(key(p));
      emit("remove",path);
    },
    async copy(from,to,opts={}) {
      from = checked(from);
      to = checked(to,true);
      if (inside(from,to) || inside(to,from)) throw OsError("EINVAL","Paths overlap");
      if ((await fs.stat(from)).type === "file") return fs.writeFile(to,await fs.readFile(from),opts);
      await fs.mkdir(to,{recursive:true});
      for (const item of await fs.readdir(from)) await fs.copy(item.path,to+"/"+item.name,opts);
    },
    async rename(from,to) {
      checked(from,true);
      await fs.copy(from,to,{overwrite:false});
      await fs.rm(from,{recursive:true});
      emit("rename",to);
    },
    watch(path,callback,opts={}) {
      const watch = {path:checked(path),callback,recursive:opts.recursive};
      watchers.add(watch);
      return () => watchers.delete(watch);
    }
  };
  const storageRoot = info.dataDir + "/.storage";
  const locationOf = name => storageRoot + "/" + encodeURIComponent(String(name)) + ".json";
  const storage = {
    async get(name,fallback) {
      try { return await fs.readJSON(locationOf(name)); }
      catch (err) { if (err.code==="ENOENT") return fallback; throw err; }
    },
    async set(name,value) {
      if (value === undefined) throw OsError("EINVAL","Use remove to delete a value.");
      return fs.writeJSON(locationOf(name),value,{recursive:true});
    },
    async remove(name) { await fs.rm(locationOf(name),{force:true}); },
    async clear() { await fs.rm(storageRoot,{recursive:true,force:true}); },
    async keys() {
      if (!await fs.exists(storageRoot)) return [];
      return (await fs.readdir(storageRoot)).filter(f=>f.name.endsWith(".json")).map(f=>decodeURIComponent(f.name.slice(0,-5)));
    }
  };
  const win = {
    async setTitle(text) { document.title = String(text).slice(0,100); },
    async close() {
      if (location.protocol === "aos-app:") location.replace("aos-app://" + location.host + "/.opener-close");
      else window.dispatchEvent(new Event("webosclose"));
    }
  };
  const apps = {
    async list() {
      if (!info.permissions.includes("apps.list")) throw denied();
      return [{id:info.id,name:info.name,version:info.version}];
    },
    async launch() { throw OsError("ENOSYS","Other WebOS apps are not installed in this window."); }
  };
  let lastNotice = -Infinity;
  async function notify(opts) {
    if (!info.permissions.includes("notifications")) throw denied();
    if (performance.now()-lastNotice < 1000) return false;
    lastNotice = performance.now();
    const message = document.createElement("div");
    message.setAttribute("role","status");
    message.textContent = (typeof opts==="string" ? opts : [opts.title,opts.body].filter(Boolean).join("\n")).slice(0,350);
    message.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:2147483647;max-width:80%;padding:12px 16px;white-space:pre-wrap;overflow-wrap:anywhere;background:#1d304a;color:white;border-radius:12px";
    document.body.append(message);
    setTimeout(()=>message.remove(),4500);
    return true;
  }
  Object.defineProperty(window,"os",{value:Object.freeze({
    app:info,ready:Promise.resolve(info),window:Object.freeze(win),storage:Object.freeze(storage),
    fs:allowFiles?Object.freeze(fs):undefined,apps:Object.freeze(apps),notify,OsError
  })});
}

const styles = ":root{color-scheme:dark;--bg:#101621;--bg-elev:#1b2637;--text:#edf3fc;--text-2:#c4cedc;--muted:#9baac0;--accent:#70bbff;--accent-fg:#0c2034;--border:#354254;--ok:#59dba3;--bad:#ff8289;--fill:#ffffff0e;--fill-hover:#ffffff1c;--fill-press:#ffffff2a}body{margin:0;font:14px 'Segoe UI',sans-serif;background:var(--bg);color:var(--text)}button,input,select,textarea{font:inherit;color:inherit}button{border:1px solid var(--border);background:var(--fill);border-radius:6px;padding:6px 10px;cursor:pointer}button:hover{background:var(--fill-hover)}button:active{background:var(--fill-press)}";

export function webOSPage(source,file) {
  const {id,name,version,permissions} = file.manifest;
  const info = {id,name,version,dataDir:"/data/"+id,permissions:permissions.filter(p=>
    /^(?:fs\.(?:read|write):\/(?:home\/user|tmp)(?:\/.*)?|notifications|apps\.list)$/.test(p) ||
    (p==="network" && file.network))};
  const files = [...file.resources].map(([path, bytes])=>[path,bytes.length]);
  const args = JSON.stringify([info,files,!file.store||permissions.includes("file-control")]).replaceAll("<","\\u003c");
  const init = '<meta charset="utf-8"><style>' + styles + '</style><script>(' +
    installWebOS.toString() + ')(...' + args + ');</script>';
  // Preserve an explicit doctype, html and head tags. Execute the adapter
  // before any package scripts, including when the page is just a text fragment.
  const start = /^(?:\s|<!--[\s\S]*?-->|<!doctype\s+html[^>]*>|<(?:html|head)\b[^>]*>)*/i.exec(source)[0];
  return start + init + source.slice(start.length);
}
