// ==========================================
// about.js
// BloodConnect - About Page
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("About Page Loaded Successfully.");

    // ======================================
    // Fade-in Animation
    // ======================================

    const animatedElements = document.querySelectorAll(
        ".about-section, .mission-card, .feature-card, .statistics-section, .cta-section"
    );

    animatedElements.forEach((element, index) => {

        element.style.opacity = "0";
        element.style.transform = "translateY(30px)";

        setTimeout(() => {

            element.style.transition = "all 0.8s ease";
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }, index * 200);

    });

    // ======================================
    // Statistics Counter Animation
    // ======================================

    function animateCounter(element, target, suffix = "") {

        let current = 0;

        const increment = Math.max(1, Math.ceil(target / 100));

        const timer = setInterval(function () {

            current += increment;

            if (current >= target) {

                current = target;

                clearInterval(timer);

            }

            element.textContent = current + suffix;

        }, 20);

    }

    // Counter values

    const counters = document.querySelectorAll(".statistics-section h2");

    if (counters.length >= 4) {

        animateCounter(counters[0], 1000, "+");
        animateCounter(counters[1], 500, "+");
        animateCounter(counters[2], 50, "+");

        // Last counter remains static
        counters[3].textContent = "24/7";

    }

    // ======================================
    // Card Hover Effect
    // ======================================

    const cards = document.querySelectorAll(
        ".mission-card, .feature-card"
    );

    cards.forEach(card => {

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
    // CTA Button
    // ======================================

    const registerButton = document.querySelector(".cta-section .btn");

    if (registerButton) {

        registerButton.addEventListener("click", function () {

            console.log("Navigating to Register Page...");

        });

    }

    // ======================================
    // Scroll to Top Button (Future Feature)
    // ======================================

    /*
    window.addEventListener("scroll", function () {

        // Future enhancement:
        // Show a floating "Back to Top" button
        // when user scrolls down.

    });
    */

    // ======================================
    // Future Backend Integration
    // ======================================

    /*
    Example:

    fetch("http://localhost:8080/api/statistics")
        .then(response => response.json())
        .then(data => {

            // Update statistics dynamically

            console.log(data);

        })
        .catch(error => console.error(error));

    */

});