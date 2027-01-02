// Shared with A-Store's browser editor. Treat all application files as data.
import {ZipReader, Uint8ArrayReader} from "@zip.js/zip.js/index-native.js";

export const permissions = {
  "file-saving": "File saving",
  "pc-control": "PC control",
  "app-control": "App control",
  "file-control": "File control"
};
export const maxSize = 5 * 1024 * 1024;
export const textFile = /\.(html?|css|m?js|json|txt)$/i;
const image = /\.(png|webp|jpe?g|gif|ico)$/i;
const decoder = new TextDecoder("utf-8", {fatal:true});
const fail = message => { throw new Error(message); };
const plain = x => x != null && typeof x === "object" && !Array.isArray(x);
const text = (x, max) => typeof x === "string" && x.trim().length && x.length <= max && !/[\0-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(x);
const reserved = new Set(["a-store-dev","a-store","santa-games","a-ai","youtube","wikipedia","weba","desktop","setup","constructor","prototype","settings","system"]);

export function validPath(name) {
  return typeof name === "string" && name.length <= 180 &&
    name.split("/").every(s=>/^[a-z0-9_-][a-z0-9_ .-]*$/i.test(s) && !/[ .]$/.test(s)) &&
    (textFile.test(name) || image.test(name));
}
export function parseManifest(source) {
  let m;
  try { m = JSON.parse(source); } catch { fail("Fix the JSON syntax in manifest.json."); }
  if (!plain(m) || typeof m.id !== "string" || !/^[a-z0-9][a-z0-9-]{1,31}$/.test(m.id) || reserved.has(m.id)) fail("Use a unique id with 2–32 lowercase letters, numbers or hyphens.");
  if (!text(m.name,40) || !text(m.description,400)) fail("Include a name (1–40 characters) and a description (1–400).");
  if (typeof m.version !== "string" || !/^(?:0|[1-9]\d{0,3})(?:\.(?:0|[1-9]\d{0,3})){2}$/.test(m.version)) fail("Use a three-part version such as 1.3.0.");
  if (!validPath(m.icon) || !image.test(m.icon)) fail("Set icon to a packaged PNG, JPEG, WebP, GIF or ICO.");
  if (!validPath(m.entry) || !/\.html?$/i.test(m.entry)) fail("Set entry to an HTML file in this package.");
  const w=m.window;
  if (!plain(w) || !["width","height","minWidth","minHeight"].every(k=>Number.isInteger(w[k]) && w[k]>=100 && w[k]<=4096) ||
      w.minWidth>w.width || w.minHeight>w.height) fail("Set width, height, minWidth and minHeight to 100–4096 pixels. Minimums must fit the window.");
  if (w.transparent !== undefined && typeof w.transparent !== "boolean") fail("window.transparent must be true or false.");
  if (!Array.isArray(m.permissions) || new Set(m.permissions).size!==m.permissions.length ||
      m.permissions.some(p=>typeof p!=="string" || !Object.hasOwn(permissions,p))) fail("Use a permissions array containing only file-saving, pc-control, app-control or file-control.");
  return m;
}

const rules = [
  [/\b(?:eval|Function|atob|importScripts|WebAssembly\.instantiate|setImmediate)\s*\(|\b(?:setTimeout|setInterval)\s*\(\s*['"\x60]/i,"Dynamic code loading"],
  [/\b(?:document\s*\.\s*cookie|navigator\s*\.\s*(?:credentials|sendBeacon|usb|serial|hid|mediaDevices)|indexedDB\s*\.\s*deleteDatabase|localStorage\s*\.\s*clear|serviceWorker\s*\.\s*register)\b/i,"Sensitive device or storage access"],
  [/<\s*(?:iframe|frame|object|embed|base|applet)\b|<meta\b[^>]*http-equiv\s*=\s*["']?refresh|javascript\s*:|data\s*:\s*(?:text|application)\//i,"Embedded active content"],
  [/\b(?:WScript|ActiveXObject|child_process|powershell|cmd\.exe|rundll32|mshta|cryptolocker|wannacry|lockbit|AOS_SECURITY_API)\b|(?:while\s*\(\s*(?:true|1)\s*\)|for\s*\(\s*;\s*;\s*\))/i,"Unsafe commands or unbounded activity"],
  [/(?:\\x[\da-f]{2}|\\u[\da-f]{4}){12,}|[a-z0-9+/]{1200}/i,"Encoded or obfuscated content"]
];
const navigationRules=[
  [/\b(?:parent|opener|top)\s*[.[]|(?:window|globalThis)\s*\.\s*(?:open|close|postMessage)\s*\(|\blocation\s*(?:=|\.(?:href|assign|replace)\b)/i,"Cross-window operations or navigation"],
  [/\b(?:fetch|WebSocket|XMLHttpRequest|EventSource|Worker|SharedWorker|import)\s*\(|\b(?:https?:|wss?:)?\/\/[a-z0-9-]+\.[a-z]{2,}\b/i,"External network or executable content"]
];
// Only literal destinations for the sandbox's click-to-open bridge are
// exempt from the network rule. Keep scanning the original source for
// active content, storage, executable code and other unsafe operations.
function checkedLinks(src,path) {
  if(!/\.(?:html?|m?js)$/i.test(path)) return src;
  const safe=value=>{
    if(!value || value.length>2048 || /[\x00-\x20\\<>]/.test(value)) return false;
    if(!/^[a-z][a-z0-9+.-]*:|^\/\//i.test(value)) return /\.html?(?:[?#].*)?$/i.test(value);
    try {
      const u=new URL(value);
      return /^https?:$/.test(u.protocol) && !u.username && !u.password;
    } catch { return false; }
  };
  const js=src.replace(/\bwindow\s*\.\s*open\s*\(\s*(["'])([^"']{1,2048})\1\s*(?:,\s*(["'])_blank\3\s*(?:,\s*["'](?:noopener|noreferrer|,| ){1,50}["']\s*)?)?\)/g,
    (call,q,value)=>safe(value)?"openCheckedLink()":call);
  if(!/\.html?$/i.test(path)) return js;
  return js.replace(/<a\s[^<>]{1,4096}>/gi,tag=>{
    if(!/\starget\s*=\s*(?:"_blank"|'_blank'|_blank)(?=\s|>)/i.test(tag)) return tag;
    return tag.replace(/(\shref\s*=\s*)(["'])([^"']+)\2/i,
      (attr,prefix,q,value)=>safe(value)?prefix+q+"#"+q:attr);
  });
}
function checkImage(path,b) {
  const start = String.fromCharCode(...b.slice(0,12));
  const type = start.startsWith("\x89PNG\r\n\x1a\n") ? "png" : start.startsWith("\xff\xd8\xff") ? "jpg" :
    /^GIF8[79]a/.test(start) ? "gif" : start.startsWith("RIFF") && start.endsWith("WEBP") ? "webp" :
    start.startsWith("\0\0\x01\0") ? "ico" : "";
  if (!type || type!==path.split(".").pop().toLowerCase().replace("jpeg","jpg") || b.length<22) fail("Invalid image in "+path+".");
}
export function validate(files) {
  if (!files.has("manifest.json")) fail("Include manifest.json at the package root.");
  if (files.get("manifest.json").length>65536) fail("Keep manifest.json below 64 KB.");
  const m=parseManifest(decoder.decode(files.get("manifest.json")));
  if (!files.has(m.entry) || !files.has(m.icon)) fail("Include both "+m.entry+" and "+m.icon+".");
  if (files.get(m.icon).length>256*1024) fail("Keep the app icon below 256 KB.");
  const names=new Set();
  let total=0;
  for (const [path,bytes] of files) {
    if (!validPath(path) || names.has(path.toLowerCase())) fail("Unsupported filename or duplicate file.");
    names.add(path.toLowerCase());
    total+=bytes.length;
    if (total>maxSize || names.size>128) fail("Keep the project under 5 MB and 128 files.");
    if (image.test(path)) { checkImage(path,bytes); continue; }
    const src=decoder.decode(bytes);
    if (src.includes("\0")) fail("Binary data in "+path+".");
    if (path===m.entry && !/<(?:!doctype|html|head|body|main|script|div|canvas|section|p|h1)\b/i.test(src)) fail("Include an HTML page in "+m.entry+".");
    if (path==="manifest.json") continue;
    for (const [pattern,reason] of rules) if (pattern.test(src)) fail(reason+" in "+path+".");
    const links=checkedLinks(src,path);
    for (const [pattern,reason] of navigationRules) if (pattern.test(links)) fail(reason+" in "+path+".");
    for(const [method,grant] of [["saveFile","file-saving"],["fullscreen","pc-control"],["openApp","app-control"],["closeApp","app-control"],["files","file-control"]]) {
      if(new RegExp("\\bAOS\\s*\\.\\s*"+method+"\\b").test(src) && !m.permissions.includes(grant)) fail("Declare "+grant+" for AOS."+method+".");
    }
  }
  return m;
}
export async function unpack(bytes) {
  if (bytes.length>maxSize || bytes[0]!==80 || bytes[1]!==75) fail("Use a ZIP-format .app up to 5 MB.");
  const reader=new ZipReader(new Uint8ArrayReader(bytes),{useWebWorkers:false});
  const files=new Map();
  let remaining=maxSize, count=0;
  try {
    for await (const item of reader.getEntriesGenerator()) {
      const name=item.filename;
      if (++count>128 || item.encrypted || item.uncompressedSize>remaining ||
        (item.unixMode & 0xf000)===0xa000) fail("Invalid archive size, link or encryption.");
      if (item.directory && !item.uncompressedSize && validPath(name+"file.txt")) continue;
      if (!validPath(name) || files.has(name)) fail("Invalid or duplicate path in package.");
      const data=new Uint8Array(item.uncompressedSize);
      let pos=0;
      await item.getData(new WritableStream({write(chunk) {
        if (pos+chunk.length>data.length) fail("Incorrect file size.");
        data.set(chunk,pos); pos+=chunk.length;
      }}),{checkSignature:true,useWebWorkers:false});
      if (pos!==data.length) fail("Incomplete file.");
      files.set(name,data);
      remaining-=pos;
    }
  } finally { await reader.close(); }
  return {files,manifest:validate(files)};
}
