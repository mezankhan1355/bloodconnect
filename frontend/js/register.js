// ==========================================
// register.js
// Blood Donation Management System
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const registerForm = document.getElementById("registerForm");

    const fullname = document.getElementById("fullname");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const bloodGroup = document.getElementById("bloodGroup");
    const role = document.getElementById("role");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const terms = document.getElementById("terms");
    const strengthBar = document.getElementById("strengthBar");

    // ==========================
    // Password Strength
    // ==========================

    if (password && strengthBar) {

        password.addEventListener("input", function () {

            const value = password.value;

            let strength = 0;

            if (value.length >= 6)
                strength++;

            if (/[A-Z]/.test(value))
                strength++;

            if (/[0-9]/.test(value))
                strength++;

            if (/[^A-Za-z0-9]/.test(value))
                strength++;

            switch (strength) {

                case 1:
                    strengthBar.style.width = "25%";
                    strengthBar.style.background = "red";
                    break;

                case 2:
                    strengthBar.style.width = "50%";
                    strengthBar.style.background = "orange";
                    break;

                case 3:
                    strengthBar.style.width = "75%";
                    strengthBar.style.background = "#ffc107";
                    break;

                case 4:
                    strengthBar.style.width = "100%";
                    strengthBar.style.background = "green";
                    break;

                default:
                    strengthBar.style.width = "0%";
            }

        });

    }

    // ==========================
    // Register Form
    // ==========================

    if (registerForm) {

        registerForm.addEventListener("submit", function (e) {

            e.preventDefault();

            // Full Name

            if (fullname.value.trim() === "") {

                alert("Please enter your full name.");
                fullname.focus();
                return;

            }

            // Email

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email.value.trim())) {

                alert("Please enter a valid email address.");
                email.focus();
                return;

            }

            // Mobile

            const phonePattern = /^[6-9]\d{9}$/;

            if (!phonePattern.test(phone.value.trim())) {

                alert("Please enter a valid 10-digit mobile number.");
                phone.focus();
                return;

            }

            // Blood Group

            if (bloodGroup.value === "") {

                alert("Please select your blood group.");
                bloodGroup.focus();
                return;

            }

            // Role

            if (role.value === "") {

                alert("Please select your role.");
                role.focus();
                return;

            }

            // Password

            if (password.value.length < 6) {

                alert("Password must be at least 6 characters.");
                password.focus();
                return;

            }

            // Confirm Password

            if (password.value !== confirmPassword.value) {

                alert("Passwords do not match.");
                confirmPassword.focus();
                return;

            }

            // Terms

            if (!terms.checked) {

                alert("Please accept the Terms & Conditions.");
                return;

            }

            // Success

            alert("Registration Successful!");

            // Redirect

            window.location.href = "login.html";

        });

    }

    // ==========================
    // Auto Focus
    // ==========================

    if (fullname) {

        fullname.focus();

    }

    // ==========================
    // Console
    // ==========================

    console.log("Register Page Loaded Successfully.");

});