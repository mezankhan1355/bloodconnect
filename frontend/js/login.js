// ==========================================
// login.js
// Blood Donation Management System
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // Toggle Password
    // ==========================

    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");

    if (togglePassword && passwordInput) {

        togglePassword.addEventListener("click", function () {

            const type = passwordInput.getAttribute("type") === "password"
                ? "text"
                : "password";

            passwordInput.setAttribute("type", type);

            const icon = this.querySelector("i");

            if (type === "text") {
                icon.classList.remove("bi-eye-fill");
                icon.classList.add("bi-eye-slash-fill");
            } else {
                icon.classList.remove("bi-eye-slash-fill");
                icon.classList.add("bi-eye-fill");
            }

        });

    }

    // ==========================
    // Login Form Validation
    // ==========================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const email = document.getElementById("email").value.trim();
            const password = passwordInput.value.trim();

            // Email Validation
            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (email === "") {

                alert("Please enter your email.");
                return;

            }

            if (!emailPattern.test(email)) {

                alert("Please enter a valid email address.");
                return;

            }

            // Password Validation

            if (password === "") {

                alert("Please enter your password.");
                return;

            }

            if (password.length < 6) {

                alert("Password must contain at least 6 characters.");
                return;

            }

            // Demo Login

            alert("Login Successful!");

            // Redirect to Donor Dashboard

            window.location.href = "donor-dashboard.html";

        });

    }

    // ==========================
    // Remember Me
    // ==========================

    const remember = document.getElementById("remember");

    if (remember) {

        remember.addEventListener("change", function () {

            if (this.checked) {

                console.log("Remember Me Enabled");

            } else {

                console.log("Remember Me Disabled");

            }

        });

    }

    // ==========================
    // Google Button
    // ==========================

    const googleBtn = document.querySelector(".btn-outline-danger");

    if (googleBtn) {

        googleBtn.addEventListener("click", function () {

            alert("Google Login will be implemented later.");

        });

    }

    // ==========================
    // GitHub Button
    // ==========================

    const githubBtn = document.querySelector(".btn-outline-dark");

    if (githubBtn) {

        githubBtn.addEventListener("click", function () {

            alert("GitHub Login will be implemented later.");

        });

    }

    // ==========================
    // Forgot Password
    // ==========================

    const forgotLink = document.querySelector('a[href="#"]');

    if (forgotLink) {

        forgotLink.addEventListener("click", function (e) {

            e.preventDefault();

            alert("Forgot Password feature will be added soon.");

        });

    }

    // ==========================
    // Auto Focus Email Field
    // ==========================

    const emailInput = document.getElementById("email");

    if (emailInput) {

        emailInput.focus();

    }

    // ==========================
    // Console Message
    // ==========================

    console.log("Login Page Loaded Successfully.");

});