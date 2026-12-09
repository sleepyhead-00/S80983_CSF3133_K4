
// Automatic slideshow
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide
    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display the current slide
    slides[slideIndex - 1].style.display = "block";

    // Repeat every 3 seconds
    setTimeout(showSlides, 3000);
}

showSlides();


// Volunteer registration progress
let progress = 0;

const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const fullMessage = document.getElementById("full-message");

// Update progress display
function updateProgress() {
    bar.style.width = progress + "%";
    percentage.textContent = progress + "%";

    if (progress >= 100) {
        fullMessage.textContent = "Registration full!";
        joinButton.disabled = true;
    } else {
        fullMessage.textContent = "";
        joinButton.disabled = false;
    }
}

// Increase progress by 10%
joinButton.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        updateProgress();
    }
});

// Reset progress
resetButton.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});


// Independent FAQ collapsible sections
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (button) {
    button.addEventListener("click", function () {
        const panel = this.nextElementSibling;

        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});
