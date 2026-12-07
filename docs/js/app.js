const participants = [
    "Alejandro Rodriguez",
    "Maria Garcia",
    "John Smith",
    "Jennifer Gutierrez",
    "Christina Sanchez",
    "Noah Woodring",
    "Jordan Rezmovitch",
    "Makayla Roof",
    "Anthony Brown",
    "Melissa Johnson",
    "David Lee"
];

// HTML Bits

const searchInput =
    document.getElementById("participantSearch");

const results =
    document.getElementById("results");

const attendanceType =
    document.getElementById("attendanceType");

const signatureSection =
    document.getElementById("signatureSection");

const submitButton =
    document.getElementById("submitButton");

const message =
    document.getElementById("message");

const signatureCanvas =
    document.getElementById("signaturePad");

let selectedParticipant = null;


// search bar

searchInput.addEventListener("input", () => {

    const searchValue =
        searchInput.value.trim().toLowerCase();

    selectedParticipant = null;

    results.innerHTML = "";

    if (searchValue.length === 0) {
        return;
    }

    const matchingParticipants =
        participants.filter(name =>
            name.toLowerCase().includes(searchValue)
        );

    if (matchingParticipants.length === 0) {

        const noResults =
            document.createElement("div");

        noResults.className = "result-item";

        noResults.textContent =
            "No matching participants found.";

        results.appendChild(noResults);

        return;
    }

    matchingParticipants.forEach(name => {

        const resultItem =
            document.createElement("button");

        resultItem.type = "button";

        resultItem.className = "result-item";

        resultItem.textContent = name;

        resultItem.addEventListener("click", () => {

            selectedParticipant = name;

            searchInput.value = name;

            results.innerHTML = "";

            message.innerHTML = "";

        });

        results.appendChild(resultItem);

    });

});


// Am Pm Stuff

const attendanceLabels = {

    AM_IN: "AM Sign In",

    AM_OUT: "AM Sign Out",

    PM_IN: "PM Sign In",

    PM_OUT: "PM Sign Out"

};


// Signature Stuff

function signatureRequired() {

    const action = attendanceType.value;

    return action === "AM_IN" ||
           action === "PM_OUT";

}

// Show signature section only when required.

function updateSignatureVisibility() {

    if (signatureRequired()) {

        signatureSection.style.display = "block";

    } else {

        signatureSection.style.display = "none";

    }

}


// Update whenever action changes.

attendanceType.addEventListener(
    "change",
    updateSignatureVisibility
);


// Initialize visibility.

updateSignatureVisibility();


//

function hasSignature() {

    if (typeof window.signatureHasDrawing === "boolean") {

        return window.signatureHasDrawing;

    }

    return false;

}


// ==========================================
// DISPLAY MESSAGES
// ==========================================

function showError(text) {

    message.innerHTML = "";

    message.textContent = text;

    message.style.color = "#dc2626";

    message.style.marginTop = "15px";

}


// ==========================================
// ATTENDANCE SUBMISSION
// ==========================================

submitButton.addEventListener("click", () => {

    // Get selected action.

    const action = attendanceType.value;

    // Validate participant.

    if (!selectedParticipant) {

        showError(
            "Please select your name from the search results."
        );

        return;

    }

    // Validate attendance action.

    if (!action || !attendanceLabels[action]) {

        showError(
            "Please select an attendance action."
        );

        return;

    }

    // Validate signature when required.

    if (signatureRequired() && !hasSignature()) {

        showError(
            "Please provide your signature before submitting."
        );

        return;

    }

    // --------------------------------------
    // AUTOMATIC DATE AND TIME
    // --------------------------------------

    const now = new Date();

    const formattedDate =
        now.toLocaleDateString("en-US", {

            year: "numeric",

            month: "long",

            day: "numeric"

        });

    const formattedTime =
        now.toLocaleTimeString("en-US", {

            hour: "numeric",

            minute: "2-digit",

            second: "2-digit"

        });

    // --------------------------------------
    // DEMONSTRATION RECORD
    // --------------------------------------

    const attendanceRecord = {

        participant: selectedParticipant,

        action: action,

        date: formattedDate,

        time: formattedTime,

        timestamp: now.toISOString(),

        signatureRequired: signatureRequired()

    };

    // Log demo record to browser console.
    // No database or cloud storage yet.

    console.log(
        "DEMO ATTENDANCE RECORD:",
        attendanceRecord
    );

    // --------------------------------------
    // SUCCESS CONFIRMATION
    // --------------------------------------

    message.style.color = "#166534";

    message.innerHTML = `
        <div class="success-card">

            <h3>✓ Attendance Recorded</h3>

            <p>
                <strong>Participant:</strong>
                ${selectedParticipant}
            </p>

            <p>
                <strong>Action:</strong>
                ${attendanceLabels[action]}
            </p>

            <p>
                <strong>Date:</strong>
                ${formattedDate}
            </p>

            <p>
                <strong>Time:</strong>
                ${formattedTime}
            </p>

            <p>
                <strong>Status:</strong>
                Demo submission successful
            </p>

            <small>
                Demonstration only.
                No information has been saved
                to the database.
            </small>

        </div>
    `;

    // --------------------------------------
    // RESET FORM
    // --------------------------------------

    searchInput.value = "";

    selectedParticipant = null;

    attendanceType.value = "";

    results.innerHTML = "";

    // Clear signature canvas.

    const ctx = signatureCanvas.getContext("2d");

    ctx.clearRect(
        0,
        0,
        signatureCanvas.width,
        signatureCanvas.height
    );

    window.signatureHasDrawing = false;

    updateSignatureVisibility();

});