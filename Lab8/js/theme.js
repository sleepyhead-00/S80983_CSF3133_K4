// PANTAI PERMAI RESORT JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    // 1. AUTOMATIC FOOTER YEAR

    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // 2. CLOSE MOBILE NAVBAR AFTER CLICKING LINK

    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    const navbar = document.getElementById("navbarContent");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth < 992 &&
                navbar.classList.contains("show")) {

                bootstrap.Collapse
                    .getOrCreateInstance(navbar)
                    .hide();

            }

        });

    });


    // 3. BOOKING FORM VALIDATION

    const form = document.getElementById("bookingForm");

    const successAlert = document.getElementById("successAlert");

    const checkIn = document.getElementById("checkIn");

    // Prevent selecting past dates
    if (checkIn) {

        const today = new Date();

        const localToday = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        checkIn.min = localToday;
    }


    form.addEventListener("submit", function (event) {

        event.preventDefault();

        event.stopPropagation();

        if (!form.checkValidity()) {

            form.classList.add("was-validated");

            successAlert.classList.add("d-none");

        } else {

            form.classList.add("was-validated");

            successAlert.classList.remove("d-none");

            successAlert.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            form.reset();

            form.classList.remove("was-validated");

        }

    });

});