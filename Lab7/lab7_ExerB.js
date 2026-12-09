
// Select all form fields
const form = document.getElementById("membershipForm");

const fields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

// Select progress bar elements
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const statusMessage = document.getElementById("statusMessage");


// Calculate form completion progress
function updateProgress() {

    let completedFields = 0;

    // Check each field
    fields.forEach(function (field) {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Each completed field contributes 25%
    let progress = completedFields * 25;

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage
    progressText.textContent = progress + "% Completed";

    // Display message when all fields are completed
    if (progress === 100) {
        statusMessage.textContent = "Ready to submit!";
        statusMessage.style.color = "#8be28b";
    } else {
        statusMessage.textContent = "";
    }
}


// Listen for changes in every form field
fields.forEach(function (field) {

    field.addEventListener("input", updateProgress);

    // Select elements also respond to change events
    field.addEventListener("change", updateProgress);

});


// Handle form submission
form.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Check that every field is completed
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Display successful registration message
    document.getElementById("formMessage").textContent =
        "Thank you! Your KampusFit registration is successful.";

    document.getElementById("formMessage").style.color = "#8be28b";

    // Reset form and progress bar
    form.reset();
    updateProgress();

});
