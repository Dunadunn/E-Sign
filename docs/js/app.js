const participants = [
    "John Smith",
    "Maria Garcia",
    "Anthony Brown",
    "Melissa Johnson",
    "David Lee"
];

const searchInput =
    document.getElementById("participantSearch");

const results =
    document.getElementById("results");

searchInput.addEventListener("input", () => {

    const value =
        searchInput.value.toLowerCase();

    results.innerHTML = "";

    if (!value) return;

    const matches = participants.filter(name =>
        name.toLowerCase().includes(value)
    );

    matches.forEach(name => {

        const div =
            document.createElement("div");

        div.className =
            "result-item";

        div.innerText =
            name;

        div.addEventListener("click", () => {
            searchInput.value = name;
            results.innerHTML = "";
        });

        results.appendChild(div);

    });

});

document
.getElementById("submitButton")
.addEventListener("click", () => {

    const action =
        document.getElementById("attendanceType").value;

    const name =
        searchInput.value;

    const message =
        document.getElementById("message");

    if (!name || !action) {

        message.innerHTML =
            "Please select a participant and attendance action.";

        message.style.color = "red";

        return;
    }

    message.innerHTML =
        `Attendance submitted for ${name}`;

    message.style.color = "green";

});