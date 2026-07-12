// ==========================================
// admin.js
// Blood Donation Management System
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Admin Dashboard Loaded Successfully.");

    // ======================================
    // Greeting Based on Time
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
        heading.innerHTML = `${greeting}, <span class="text-danger">Admin</span>`;
    }

    // ======================================
    // Animate Dashboard Cards
    // ======================================

    const cards = document.querySelectorAll(".dashboard-card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";

        setTimeout(() => {

            card.style.transition = "all 0.5s ease";

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, index * 200);

    });

    // ======================================
    // Sidebar Active Menu
    // ======================================

    const menuItems = document.querySelectorAll(".sidebar-menu li");

    menuItems.forEach(item => {

        item.addEventListener("click", function () {

            menuItems.forEach(i => i.classList.remove("active"));

            this.classList.add("active");

        });

    });

    // ======================================
    // Approve Buttons
    // ======================================

    const approveButtons = document.querySelectorAll('[data-action="approve"]');

    approveButtons.forEach(button => {

        button.addEventListener("click", function () {

            alert("Blood request approved successfully.");

        });

    });

    // ======================================
    // Reject Buttons
    // ======================================

    const rejectButtons = document.querySelectorAll('[data-action="reject"]');

    rejectButtons.forEach(button => {

        button.addEventListener("click", function () {

            const confirmReject = confirm("Reject this blood request?");

            if (confirmReject) {

                alert("Blood request rejected.");

            }

        });

    });

    // ======================================
    // Quick Action Buttons
    // ======================================

    const quickButtons = document.querySelectorAll(".row .btn");

    quickButtons.forEach(button => {

        button.addEventListener("click", function () {

            const text = this.innerText.trim();

            switch (text) {

                case "Add Donor":
                    alert("Add Donor page will be available soon.");
                    break;

                case "Add Blood Bank":
                    alert("Blood Bank management module coming soon.");
                    break;

                case "Generate Report":
                    alert("Generating report...");
                    break;

                case "Export Data":
                    alert("Export feature will be connected to the backend.");
                    break;

            }

        });

    });

    // ======================================
    // Profile Button
    // ======================================

    const editProfile = document.querySelector(".dashboard-box .btn-danger");

    if (editProfile) {

        editProfile.addEventListener("click", function () {

            alert("Profile editing feature coming soon.");

        });

    }

    // ======================================
    // Table Hover Effect
    // ======================================

    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {

        row.addEventListener("mouseenter", function () {

            this.style.backgroundColor = "#fff5f5";

        });

        row.addEventListener("mouseleave", function () {

            this.style.backgroundColor = "";

        });

    });

    // ======================================
    // Logout Confirmation
    // ======================================

    const logoutLink = document.querySelector('a[href="login.html"]');

    if (logoutLink) {

        logoutLink.addEventListener("click", function (e) {

            const logout = confirm("Are you sure you want to logout?");

            if (!logout) {

                e.preventDefault();

            }

        });

    }

    // ======================================
    // Notification Auto Fade
    // ======================================

    const alerts = document.querySelectorAll(".alert");

    alerts.forEach((alertBox, index) => {

        setTimeout(() => {

            alertBox.style.transition = "0.5s";
            alertBox.style.opacity = "0.9";

        }, index * 300);

    });

});