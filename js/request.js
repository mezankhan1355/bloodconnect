// ==========================================
// request.js
// Blood Donation Management System
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Request Blood Page Loaded.");

    // ======================================
    // Elements
    // ======================================

    const form = document.getElementById("bloodRequestForm");
    const resetBtn = document.getElementById("resetRequestBtn");
    const requiredDate = document.getElementById("requiredDate");

    // ======================================
    // Set Minimum Date (Today)
    // ======================================

    const today = new Date().toISOString().split("T")[0];
    requiredDate.min = today;

    // ======================================
    // Form Submission
    // ======================================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        // HTML validation
        if (!form.checkValidity()) {

            form.reportValidity();
            return;

        }

        // Check required date
        if (requiredDate.value < today) {

            alert("Required date cannot be in the past.");
            requiredDate.focus();
            return;

        }

        // Confirmation
        const confirmRequest = confirm(
            "Are you sure you want to submit this blood request?"
        );

        if (!confirmRequest) {
            return;
        }

        // Collect form data (for future backend integration)

        const requestData = {

            patientName: document.getElementById("patientName").value,
            age: document.getElementById("age").value,
            gender: document.getElementById("gender").value,
            bloodGroup: document.getElementById("bloodGroup").value,
            units: document.getElementById("units").value,
            requiredDate: requiredDate.value,
            hospitalName: document.getElementById("hospitalName").value,
            hospitalAddress: document.getElementById("hospitalAddress").value,
            city: document.getElementById("city").value,
            state: document.getElementById("state").value,
            phone: document.getElementById("phone").value,
            email: document.getElementById("email").value,
            urgency: document.getElementById("urgency").value,
            reason: document.getElementById("reason").value,
            notes: document.getElementById("notes").value

        };

        console.log("Blood Request Data:", requestData);

        // Placeholder for Spring Boot API
        /*
        fetch("http://localhost:8080/api/requests", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(requestData)
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
        });
        */

        alert("Blood request submitted successfully!");

        form.reset();
        requiredDate.min = today;

    });

    // ======================================
    // Reset Button
    // ======================================

    resetBtn.addEventListener("click", function (event) {

        event.preventDefault();

        const confirmReset = confirm(
            "Do you want to clear all the entered information?"
        );

        if (confirmReset) {

            form.reset();
            requiredDate.min = today;

        }

    });

    // ======================================
    // Fade-in Animation
    // ======================================

    const cards = document.querySelectorAll(".request-card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(() => {

            card.style.transition = "all 0.5s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, index * 200);

    });

    // ======================================
    // Auto-capitalize Patient Name
    // ======================================

    const patientName = document.getElementById("patientName");

    patientName.addEventListener("input", function () {

        this.value = this.value.replace(/\b\w/g, function (char) {
            return char.toUpperCase();
        });

    });

    // ======================================
    // Phone Number Validation
    // ======================================

    const phone = document.getElementById("phone");

    phone.addEventListener("input", function () {

        this.value = this.value.replace(/\D/g, "");

        if (this.value.length > 10) {
            this.value = this.value.slice(0, 10);
        }

    });

    // ======================================
    // Age Validation
    // ======================================

    const age = document.getElementById("age");

    age.addEventListener("input", function () {

        if (this.value < 1) {
            this.value = 1;
        }

        if (this.value > 120) {
            this.value = 120;
        }

    });

});