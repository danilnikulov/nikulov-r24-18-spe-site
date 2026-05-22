const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');
const pencilTool = document.getElementById('pencil');
const downloadButton = document.getElementById('download');

let isDrawingMode = false;
let isMouseDown = false;
let lastX = 0;
let lastY = 0;

function setCanvasSize() {
    canvas.width = 800;
    canvas.height = 500;
    canvas.style.width = '800px';
    canvas.style.height = '500px';
}

setCanvasSize();

function fillWhiteBackground() {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

fillWhiteBackground();

pencilTool.addEventListener('click', () => {
    isDrawingMode = !isDrawingMode;
    if (isDrawingMode) {
        canvas.style.cursor = 'crosshair';
    } else {
        canvas.style.cursor = 'default';
    }
});

downloadButton.addEventListener('click', () => {
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.fillStyle = '#FFFFFF';
    tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
    tempCtx.drawImage(canvas, 0, 0);
    const image = tempCanvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'holst.png';
    link.href = image;
    link.click();
});

function getCanvasCoordinates(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    return { x, y };
}

canvas.addEventListener('mousedown', (e) => {
    if (!isDrawingMode) return;
    isMouseDown = true;
    const coords = getCanvasCoordinates(e);
    lastX = coords.x;
    lastY = coords.y;
});

canvas.addEventListener('mousemove', (e) => {
    if (!isDrawingMode || !isMouseDown) return;
    const coords = getCanvasCoordinates(e);

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();

    lastX = coords.x;
    lastY = coords.y;
});

canvas.addEventListener('mouseup', () => {
    isMouseDown = false;
});

canvas.addEventListener('mouseout', () => {
    isMouseDown = false;
});

ctx.lineWidth = 5;
ctx.lineCap = 'round';
ctx.strokeStyle = '#000000';