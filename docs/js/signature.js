const canvas = document.getElementById("signaturePad");
const ctx = canvas.getContext("2d");

const clearButton =
    document.getElementById("clearSignature");

let drawing = false;

// Tracks whether a signature has been drawn.
// app.js uses this for validation.
window.signatureHasDrawing = false;


// ==========================================
// CANVAS SETTINGS
// ==========================================

ctx.strokeStyle = "#111827";
ctx.lineWidth = 2.5;
ctx.lineCap = "round";
ctx.lineJoin = "round";


// ==========================================
// GET POINTER POSITION
// ==========================================

function getPosition(event) {

    const rect = canvas.getBoundingClientRect();

    // Convert displayed canvas coordinates
    // into actual canvas coordinates.
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    return {

        x: (event.clientX - rect.left) * scaleX,

        y: (event.clientY - rect.top) * scaleY

    };

}


// ==========================================
// START DRAWING
// ==========================================

function startDrawing(event) {

    event.preventDefault();

    drawing = true;

    canvas.setPointerCapture(event.pointerId);

    const position = getPosition(event);

    ctx.beginPath();

    ctx.moveTo(position.x, position.y);

}


// ==========================================
// DRAW SIGNATURE
// ==========================================

function draw(event) {

    if (!drawing) return;

    event.preventDefault();

    const position = getPosition(event);

    ctx.lineTo(position.x, position.y);

    ctx.stroke();

    // Mark signature as completed.
    window.signatureHasDrawing = true;

}


// ==========================================
// STOP DRAWING
// ==========================================

function stopDrawing(event) {

    if (!drawing) return;

    drawing = false;

    ctx.closePath();

    if (canvas.hasPointerCapture(event.pointerId)) {

        canvas.releasePointerCapture(event.pointerId);

    }

}


// ==========================================
// POINTER EVENTS
// Works with mouse, touch, and stylus.
// ==========================================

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


// ==========================================
// CLEAR SIGNATURE
// ==========================================

clearButton.addEventListener("click", () => {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    window.signatureHasDrawing = false;

});


// ==========================================
// SIGNATURE EXPORT
// For future SQLite integration.
// ==========================================

window.getSignatureImage = function () {

    if (!window.signatureHasDrawing) {

        return null;

    }

    return canvas.toDataURL("image/png");

};