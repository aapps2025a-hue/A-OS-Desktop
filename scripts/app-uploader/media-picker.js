// Runs on the A-OS desktop. The app receives File objects for the user's
// selection, never the directory, storage ids or the original asset paths.
const types={
  png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",bmp:"image/bmp",
  svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",tif:"image/tiff",tiff:"image/tiff",
  wav:"audio/wav",mp3:"audio/mpeg",ogg:"audio/ogg",oga:"audio/ogg",m4a:"audio/mp4",aac:"audio/aac",
  flac:"audio/flac",opus:"audio/ogg",wma:"audio/x-ms-wma",weba:"audio/webm",
  mp4:"video/mp4",m4v:"video/mp4",webm:"video/webm",ogv:"video/ogg",mov:"video/quicktime",
  mkv:"video/x-matroska",avi:"video/x-msvideo",wmv:"video/x-ms-wmv",mpeg:"video/mpeg",mpg:"video/mpeg"
};
function mediaType(file) {
  if(!file || file.type==="folder" || typeof file.name!=="string" || !file.content) return "";
  const mime=(file.mime || /^data:([^;,]+)/i.exec(file.content)?.[1] || "").split(";")[0].toLowerCase();
  if(/^(image|audio|video)\/[\w.+-]+$/.test(mime)) return mime;
  const ext=file.name.split(".").pop().toLowerCase();
  return Object.hasOwn(types,ext)?types[ext]:"";
}

async function readMedia(file) {
  const type=mediaType(file),src=file.content;
  if(!type || typeof src!=="string") throw Error("Unsupported media");
  let bytes;
  if(type==="image/svg+xml" && src.trimStart().startsWith("<")) bytes=src;
  else {
    // Default sounds and /OS/Images are references, imported files are data URLs.
    const assets=new URL("./assets/",document.baseURI);
    const url=new URL(src,document.baseURI);
    if(!["blob:","data:"].includes(url.protocol) && !url.href.startsWith(assets.href)) throw Error("Unavailable media");
    const response=await fetch(url,{credentials:"omit",redirect:"error"});
    if(!response.ok) throw Error("Unavailable media");
    bytes=await response.blob();
  }
  return new File([bytes],file.name,{type});
}

export async function chooseMedia() {
  if(!window.showAosFileUploader || !document.querySelector("main.desktop")) throw Error("Open this app on the A-OS desktop to choose media.");
  if(document.querySelector('[aria-label="Choose a file from A-OS Files"]')) throw Error("A file picker is already open.");
  const profile=localStorage.getItem("aos-profile");
  const rows=await new Promise(resolve=>window.showAosFileUploader({
    multiple:true,mediaType,onSelect:resolve,onCancel:()=>resolve([])
  }));
  if(!rows.length) return [];
  const results=await Promise.allSettled(rows.map(readMedia));
  if(localStorage.getItem("aos-profile")!==profile || !document.querySelector("main.desktop")) return [];
  const files=results.filter(r=>r.status==="fulfilled").map(r=>r.value);
  if(!files.length) throw Error("Could not read this media. Try another file in A-OS Files.");
  if(files.length!==rows.length) window.AOS_STORE_PLATFORM?.notify("Some selected files were unavailable.");
  return files;
}
