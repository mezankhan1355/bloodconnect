// ==========================================
// donor.js
// Blood Donation Management System
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Donor Dashboard Loaded Successfully.");

    // ======================================
    // Dashboard Buttons
    // ======================================

    const donateBtn = document.getElementById("donateBloodBtn");
    const bloodBankBtn = document.getElementById("findBloodBankBtn");
    const certificateBtn = document.getElementById("downloadCertificateBtn");
    const editProfileBtn = document.getElementById("editProfileBtn");

    // Donate Blood

    if (donateBtn) {

        donateBtn.addEventListener("click", function () {

            alert("Blood Donation appointment feature will be added soon.");

        });

    }

    // Find Blood Bank

    if (bloodBankBtn) {

        bloodBankBtn.addEventListener("click", function () {

            alert("Redirecting to Blood Bank page...");

            window.location.href = "bloodbanks.html";

        });

    }

    // Download Certificate

    if (certificateBtn) {

        certificateBtn.addEventListener("click", function () {

            alert("Certificate download feature will be added in the backend.");

        });

    }

    // Edit Profile

    if (editProfileBtn) {

        editProfileBtn.addEventListener("click", function () {

            alert("Profile editing feature coming soon.");

        });

    }

    // ======================================
    // Highlight Active Sidebar Item
    // ======================================

    const menuItems = document.querySelectorAll(".sidebar-menu li");

    menuItems.forEach(item => {

        item.addEventListener("click", function () {

            menuItems.forEach(i => i.classList.remove("active"));

            this.classList.add("active");

        });

    });

    // ======================================
    // Animate Dashboard Cards
    // ======================================

    const cards = document.querySelectorAll(".dashboard-card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";

        setTimeout(() => {

            card.style.transition = "0.6s ease";

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, index * 200);

    });

    // ======================================
    // Dashboard Card Hover
    // ======================================

    cards.forEach(card => {

        card.addEventListener("mouseenter", function () {

            this.style.transform = "translateY(-8px)";
            this.style.transition = "0.3s";

        });

        card.addEventListener("mouseleave", function () {

            this.style.transform = "translateY(0)";

        });

    });

    // ======================================
    // Table Row Hover Effect
    // ======================================

    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {

        row.addEventListener("mouseenter", function () {

            this.style.background = "#fff3f3";

        });

        row.addEventListener("mouseleave", function () {

            this.style.background = "";

        });

    });

    // ======================================
    // Profile Image Hover
    // ======================================

    const profileImage = document.querySelector(".profile-img");

    if (profileImage) {

        profileImage.addEventListener("mouseenter", function () {

            this.style.transform = "scale(1.05)";
            this.style.transition = "0.3s";

        });

        profileImage.addEventListener("mouseleave", function () {

            this.style.transform = "scale(1)";

        });

    }

    // ======================================
    // Dashboard Greeting
    // ======================================

    const hour = new Date().getHours();

    let greeting = "Welcome";

    if (hour < 12) {

        greeting = "Good Morning";

    } else if (hour < 18) {

        greeting = "Good Afternoon";

    } else {

        greeting = "Good Evening";

    }

    const heading = document.querySelector(".top-navbar h2");

    if (heading) {

        heading.innerHTML = `${greeting}, <span class="text-danger">Mezan</span>`;

    }

    // ======================================
    // Logout Confirmation
    // ======================================

    const logoutLink = document.querySelector('a[href="login.html"]');

    if (logoutLink) {

        logoutLink.addEventListener("click", function (e) {

            const confirmLogout = confirm("Are you sure you want to logout?");

            if (!confirmLogout) {

                e.preventDefault();

            }

        });

    }

});