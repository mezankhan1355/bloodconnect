// ==========================================
// contact.js
// BloodConnect - Contact Us Page
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Contact Page Loaded Successfully.");

    // ======================================
    // Elements
    // ======================================

    const contactForm = document.getElementById("contactForm");

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    // ======================================
    // Form Submission
    // ======================================

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const userName = name.value.trim();
        const userEmail = email.value.trim();
        const userPhone = phone.value.trim();
        const userSubject = subject.value.trim();
        const userMessage = message.value.trim();

        // Validation

        if (
            userName === "" ||
            userEmail === "" ||
            userPhone === "" ||
            userSubject === "" ||
            userMessage === ""
        ) {

            alert("Please fill in all the fields.");

            return;
        }

        // Email Validation

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(userEmail)) {

            alert("Please enter a valid email address.");

            email.focus();

            return;
        }

        // Phone Validation

        const phonePattern = /^[0-9]{10}$/;

        if (!phonePattern.test(userPhone)) {

            alert("Please enter a valid 10-digit phone number.");

            phone.focus();

            return;
        }

        // Success Message

        alert(
            "Thank you, " +
            userName +
            "!\n\nYour message has been sent successfully.\n\nWe will contact you shortly."
        );

        contactForm.reset();

    });

    // ======================================
    // Reset Button
    // ======================================

    contactForm.addEventListener("reset", function () {

        setTimeout(function () {

            name.focus();

        }, 100);

    });

    // ======================================
    // Fade-in Animation
    // ======================================

    const cards = document.querySelectorAll(
        ".contact-card, .contact-form-card, .map-placeholder"
    );

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(25px)";

        setTimeout(() => {

            card.style.transition = "all 0.6s ease";

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }, index * 200);

    });

    // ======================================
    // Hover Effect
    // ======================================

    const contactCards = document.querySelectorAll(".contact-card");

    contactCards.forEach(card => {

        card.addEventListener("mouseenter", function () {

            this.style.boxShadow =
                "0 12px 30px rgba(220,53,69,0.20)";

        });

        card.addEventListener("mouseleave", function () {

            this.style.boxShadow =
                "0 8px 25px rgba(0,0,0,0.08)";

        });

    });

    // ======================================
    // Future Spring Boot Integration
    // ======================================

    /*
    Example:

    fetch("http://localhost:8080/api/contact", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            name: userName,
            email: userEmail,
            phone: userPhone,
            subject: userSubject,
            message: userMessage

        })

    })
    .then(response => response.json())
    .then(data => {

        console.log(data);

    })
    .catch(error => console.error(error));

    */

});