const eventDate = new Date(2026, 11, 15, 7, 0, 0).getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = eventDate - now;

    const days = document.getElementById("days");
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");

    if (distance <= 0) {

        days.textContent = "00";
        hours.textContent = "00";
        minutes.textContent = "00";
        seconds.textContent = "00";

        document.querySelector(".countdown-container h2").textContent =
            "The Event Has Started!";

        clearInterval(countdownInterval);
        return;
    }

    const remainingDays = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const remainingHours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    const remainingMinutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
    );

    const remainingSeconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    days.textContent = String(remainingDays).padStart(2, "0");
    hours.textContent = String(remainingHours).padStart(2, "0");
    minutes.textContent = String(remainingMinutes).padStart(2, "0");
    seconds.textContent = String(remainingSeconds).padStart(2, "0");
}

updateCountdown();

const countdownInterval = setInterval(updateCountdown, 1000);



const registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();

    const studentID = document.getElementById("studentID").value.trim();

    const email = document.getElementById("email").value.trim();

    const course = document.getElementById("course").value.trim();

    const errorMessage = document.getElementById("errorMessage");

    const successMessage = document.getElementById("successMessage");

    errorMessage.textContent = "";
    successMessage.textContent = "";


    if (
        fullName === "" ||
        studentID === "" ||
        email === "" ||
        course === ""
    ) {

        errorMessage.textContent =
            "Please complete all required fields.";

        return;
    }


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        errorMessage.textContent =
            "Please enter a valid email address.";

        return;
    }


    successMessage.textContent =
        "Registration Successful! Thank you for registering for DLSU Club Fair 2026.";

    registrationForm.reset();

});
