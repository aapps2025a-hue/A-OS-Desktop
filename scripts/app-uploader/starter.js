// A small editable multi-file project, completely local.
const manifest = {
  id: "app", name: "A-Paint", version: "1.3.0", description: "Notes that save themselves",
  icon: "icon.png", entry: "index.html",
  window: { width:480, height:420, minWidth:280, minHeight:200 }, permissions:[]
};
const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>A-Paint</title>
    <link rel="stylesheet" href="style.css">
    <script defer src="paint.js"></script>
  </head>
  <body>
    <header>
      <strong>A-Paint</strong>
      <button id="clear">Clear</button>
    </header>
    <canvas width="960" height="650"
      aria-label="Drawing area"></canvas>
    <footer aria-label="Brush colours">
      <span>Brush</span>
    </footer>
  </body>
</html>
`;
const css=`* { box-sizing: border-box }
body {
  margin: 0;
  height: 100vh;
  display: grid;
  grid-template-rows: 50px 1fr 58px;
  font: 14px system-ui, sans-serif;
  color: #25243c;
}
header, footer {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 5%;
  background: white;
}
header { justify-content: space-between }
footer { justify-content: center }
footer span { margin-right: 4px; font-size: 12px }
button {
  background: #f0f0f5;
  border: none;
  border-radius: 9px;
  padding: 6px 12px;
  color: inherit;
  font: 500 12px system-ui;
  cursor: pointer;
}
footer button {
  border-radius: 50%;
  height: 23px;
  width: 23px;
  padding: 0;
}
[aria-pressed=true] {
  outline: 2px solid #242840;
  outline-offset: 2px;
}
canvas {
  width: 100%;
  height: 100%;
  min-height: 0;
  cursor: crosshair;
  touch-action: none;
  background: #fff5dc;
}
`;
const js=`const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const brushes = {
  Blue: '#424bd5', Red: '#ff6649',
  Gold: '#ffbe3d', Teal: '#029d88',
  Black: '#202139'
};

function drawExample() {
  ctx.fillStyle = brushes.Red;
  ctx.beginPath();
  ctx.arc(626, 215, 113, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = brushes.Blue;
  ctx.lineWidth = 23;
  ctx.lineCap = 'round';
  for (let y = 0; y < 4; y++) {
    ctx.beginPath();
    ctx.moveTo(134, 370 + 47 * y);
    ctx.bezierCurveTo(420, -40 + y * 77,
      460, 617 + y * 51, 811, 301 + y * 49);
    ctx.stroke();
  }
}
async function restore() {
  const saved = localStorage.getItem('drawing');
  if (!saved) return drawExample();
  const bytes = Uint8Array.fromBase64(saved.split(',')[1]);
  const png = new Blob([bytes], { type: 'image/png' });
  const bitmap = await createImageBitmap(png);
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();
}
restore().catch(drawExample);

let colour;
for (const [name, value] of Object.entries(brushes)) {
  const button = document.createElement('button');
  button.ariaLabel = name;
  button.style.background = value;
  document.querySelector('footer').append(button);
  button.onclick = () => {
    document.querySelector('[aria-pressed=true]')
      ?.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    colour = value;
  };
  if (!colour) button.click();
}

function point(event) {
  return [
    event.offsetX * canvas.width / canvas.clientWidth,
    event.offsetY * canvas.height / canvas.clientHeight
  ];
}
canvas.onpointerdown = event => {
  canvas.setPointerCapture(event.pointerId);
  ctx.beginPath();
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.strokeStyle = colour;
  ctx.moveTo(...point(event));
  canvas.onpointermove(event);
};
canvas.onpointermove = event => {
  if (!canvas.hasPointerCapture(event.pointerId)) return;
  ctx.lineTo(...point(event));
  ctx.stroke();
};
function save() {
  localStorage.setItem('drawing', canvas.toDataURL());
}
canvas.onlostpointercapture = save;
document.querySelector('#clear').onclick = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  save();
};
`;

export function starter() {
  const icon=document.createElement("canvas");
  icon.width=icon.height=128;
  const c=icon.getContext("2d");
  c.fillStyle="#fff1ce";
  c.beginPath(); c.roundRect(0,0,128,128,29); c.fill();
  c.fillStyle="#ff6649"; c.beginPath(); c.arc(80,45,23,0,7); c.fill();
  c.strokeStyle="#424bd5"; c.lineCap="round"; c.lineWidth=8;
  for(let y=0;y<3;y++) {
    c.beginPath(); c.moveTo(21,68+y*13); c.bezierCurveTo(53,19+y*13,68,112+y*13,107,61+y*13); c.stroke();
  }
  const enc=new TextEncoder();
  return new Map([
    ["index.html",enc.encode(html)],["style.css",enc.encode(css)],["paint.js",enc.encode(js)],
    ["manifest.json",enc.encode(JSON.stringify(manifest,null,2)+"\n")],
    ["icon.png",Uint8Array.from(atob(icon.toDataURL().split(",")[1]),c=>c.charCodeAt(0))]
  ]);
}
