const canvas =
    document.getElementById("signaturePad");

const ctx =
    canvas.getContext("2d");

let drawing = false;

function getPosition(event) {

    const rect =
        canvas.getBoundingClientRect();

    const point =
        event.touches
            ? event.touches[0]
            : event;

    return {
        x: point.clientX - rect.left,
        y: point.clientY - rect.top
    };
}

function startDrawing(event) {

    drawing = true;

    const pos =
        getPosition(event);

    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);

}

function draw(event) {

    if (!drawing) return;

    const pos =
        getPosition(event);

    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

}

function stopDrawing() {

    drawing = false;

}

canvas.addEventListener(
    "mousedown",
    startDrawing
);

canvas.addEventListener(
    "mousemove",
    draw
);

canvas.addEventListener(
    "mouseup",
    stopDrawing
);

canvas.addEventListener(
    "mouseleave",
    stopDrawing
);

canvas.addEventListener(
    "touchstart",
    startDrawing
);

canvas.addEventListener(
    "touchmove",
    draw
);

canvas.addEventListener(
    "touchend",
    stopDrawing
);

document
.getElementById("clearSignature")
.addEventListener("click", () => {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

});