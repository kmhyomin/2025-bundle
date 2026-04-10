const canvas = document.querySelector("canvas");
const zxc = canvas.getContext("2d"); // 붓
const pencilModeBtn = document.getElementById("pencilMode");
const currnetPMode = document.getElementById("currnetPMode");
const lineWith = document.getElementById("lineWith");
const color = document.getElementById("color");
const optionColor = Array.from(document.getElementsByClassName("color-option"));
const modeBtn = document.getElementById("modeBtn");
const distroyBtn = document.getElementById("distroyBtn");
const fileInput = document.getElementById("file");
const eraserBtn = document.getElementById("eraserBtn");
const textInput = document.getElementById("text");
const saveBtn = document.getElementById("save");
const fSize = document.getElementById("fSize");
const fWeight = document.getElementById("fWeight");
const fStyle = document.getElementById("fStyle");

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 800;
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;
let isPainting = false;
let isFilling = false;
let isPencliMode = false;
zxc.lineCap = "round";
zxc.strokeStyle = "black";
zxc.fillStyle = "black";

function onChangePMode() {
  isPencliMode = !isPencliMode;
  pencilModeBtn.innerText = isPencliMode ? "🌈 fill " : "✍️ stroke";
  currnetPMode.innerHTML = isPencliMode ? " fill mode " : "stroke mode";
}

function onMove(event) {
  if (isPainting) {
    zxc.lineWidth = lineWith.value;
    zxc.lineTo(event.offsetX, event.offsetY);
    if (isPencliMode) {
      zxc.fill();
    } else {
      zxc.stroke();
    }
    return;
  }
  zxc.beginPath();
  zxc.moveTo(event.offsetX, event.offsetY);
}

function statrPainting() {
  isPainting = true;
}
function cancelPanting() {
  isPainting = false;
  zxc.beginPath();
}
function onLineWithChange() {
  zxc.lineWith = EventTarget.value;
}
function onColorChange(event) {
  zxc.strokeStyle = event.target.value;
  zxc.fillStyle = event.target.value;
}

function onColorClick(event) {
  const colorValue = event.target.dataset.color;
  zxc.strokeStyle = colorValue;
  zxc.fillStyle = colorValue;
  color.value = colorValue;
}
function onModeClick() {
  if (isFilling) {
    isFilling = false;
    modeBtn.innerText = "Fill";
  } else {
    isFilling = true;
    modeBtn.innerText = "Draw";
  }
}
function onCanvasClick() {
  if (isFilling) {
    zxc.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }
}
function ondistroyBtn() {
  zxc.fillStyle = "white";
  zxc.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
}
function onEraserBtn() {
  zxc.strokeStyle = "white";
  ``;
  isFilling = false;
  modeBtn.innerText = "Draw";
}
function onFileInput(event) {
  const file = event.target.files[0];
  const url = URL.createObjectURL(file);
  const image = new Image(); // <img src=""> 이것과 동일
  image.src = url;
  image.onload = function () {
    zxc.drawImage(image, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    fileInput.value = null;
  };
}

function onDoubleInput(event) {
  zxc.save();
  if (Text == "") return;

  const size = fSize.value || 24;
  const weight = fWeight.value || 400;
  const style = fStyle.value || "normal";

  zxc.lineWidth = 1;
  zxc.font = `${style} ${weight} ${size}px`;
  const text = textInput.value;
  zxc.fillText(text, event.offsetX, event.offsetY);

  zxc.restore();
}
function onSaveClick() {
  const url = canvas.toDataURL();
  const a = document.createElement("a");
  a.href = url;
  a.download = "myDrawing.png";
  a.click();
}

canvas.addEventListener("dblclick", onDoubleInput);
canvas.addEventListener("mousemove", onMove);
canvas.addEventListener("mousedown", statrPainting);
canvas.addEventListener("mouseup", cancelPanting);
canvas.addEventListener("mouseleave", cancelPanting);
canvas.addEventListener("click", onCanvasClick);
lineWith.addEventListener("change", onLineWithChange);
color.addEventListener("change", onColorChange);
optionColor.forEach((color) => color.addEventListener("click", onColorClick));
modeBtn.addEventListener("click", onModeClick);
distroyBtn.addEventListener("click", ondistroyBtn);
eraserBtn.addEventListener("click", onEraserBtn);
fileInput.addEventListener("change", onFileInput);
saveBtn.addEventListener("click", onSaveClick);
pencilModeBtn.addEventListener("click", onChangePMode);

// 사용자가 폰트 크기, 종류 바꾸게 할 수 있게 하기

// let fontSW = new FontFace("tset", "url(x)");
// fontSW.load().then(function () {
//   zxc.font = `${a} ${size}px ${c}`;
// });
