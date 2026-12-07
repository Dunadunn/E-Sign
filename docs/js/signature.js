// Signature Stuff

const canvas =
    document.getElementById("signaturePad");

const ctx =
    canvas.getContext("2d");

const clearButton =
    document.getElementById("clearSignature");

let drawing = false;

window.signatureHasDrawing = false;


// Canvas settings

ctx.strokeStyle = "#111827";

ctx.lineWidth = 2.5;

ctx.lineCap = "round";

ctx.lineJoin = "round";


// Get pointer position

function getPosition(event) {

    const rect =
        canvas.getBoundingClientRect();

    const scaleX =
        canvas.width / rect.width;

    const scaleY =
        canvas.height / rect.height;

    return {

        x: (event.clientX - rect.left) * scaleX,

        y: (event.clientY - rect.top) * scaleY

    };

}


// Start drawing

function startDrawing(event) {

    event.preventDefault();

    drawing = true;

    canvas.setPointerCapture(event.pointerId);

    const position = getPosition(event);

    ctx.beginPath();

    ctx.moveTo(
        position.x,
        position.y
    );

}


// Draw signature

function draw(event) {

    if (!drawing) return;

    event.preventDefault();

    const position = getPosition(event);

    ctx.lineTo(
        position.x,
        position.y
    );

    ctx.stroke();

    window.signatureHasDrawing = true;

}


// Stop drawing

function stopDrawing(event) {

    if (!drawing) return;

    drawing = false;

    ctx.closePath();

    if (canvas.hasPointerCapture(event.pointerId)) {

        canvas.releasePointerCapture(event.pointerId);

    }

}


// Pointer events

canvas.addEventListener(
    "pointerdown",
    startDrawing
);

canvas.addEventListener(
    "pointermove",
    draw
);

canvas.addEventListener(
    "pointerup",
    stopDrawing
);

canvas.addEventListener(
    "pointercancel",
    stopDrawing
);


// Clear signature

window.clearSignature = function () {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    window.signatureHasDrawing = false;

};

clearButton.addEventListener(
    "click",
    window.clearSignature
);


// Future database integration

window.getSignatureImage = function () {

    if (!window.signatureHasDrawing) {

        return null;

    }

    return canvas.toDataURL("image/png");

};