// ==========================================
// recipient.js
// Blood Donation Management System
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Recipient Dashboard Loaded Successfully.");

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
        heading.innerHTML =
            `${greeting}, <span class="text-danger">Mezan</span>`;
    }

    // ======================================
    // Dashboard Card Animation
    // ======================================

    const cards = document.querySelectorAll(".dashboard-card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";

        setTimeout(() => {

            card.style.transition = "all 0.5s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, index * 150);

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
    // Edit Profile
    // ======================================

    const editProfileBtn =
        document.getElementById("editRecipientProfileBtn");

    if (editProfileBtn) {

        editProfileBtn.addEventListener("click", function () {

            alert("Profile editing feature will be available after backend integration.");

        });

    }

    // ======================================
    // Request Blood
    // ======================================

    const requestBloodBtn =
        document.getElementById("requestBloodBtn");

    if (requestBloodBtn) {

        requestBloodBtn.addEventListener("click", function () {

            alert("Blood Request page will be available soon.");

        });

    }

    // ======================================
    // Find Donors
    // ======================================

    const findDonorBtn =
        document.getElementById("findDonorBtn");

    if (findDonorBtn) {

        findDonorBtn.addEventListener("click", function () {

            alert("Redirecting to donor search...");

            // Future page
            // window.location.href = "search-donor.html";

        });

    }

    // ======================================
    // Download Receipt
    // ======================================

    const downloadReceiptBtn =
        document.getElementById("downloadReceiptBtn");

    if (downloadReceiptBtn) {

        downloadReceiptBtn.addEventListener("click", function () {

            alert("Receipt download will be enabled after backend integration.");

        });

    }

    // ======================================
    // Contact Donor Buttons
    // ======================================

    const contactButtons =
        document.querySelectorAll(".btn-success.btn-sm");

    contactButtons.forEach(button => {

        button.addEventListener("click", function () {

            const donorName =
                this.closest("tr").cells[0].textContent;

            alert("Contact request sent to " + donorName + ".");

        });

    });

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

    const logoutLink =
        document.querySelector('a[href="login.html"]');

    if (logoutLink) {

        logoutLink.addEventListener("click", function (e) {

            const confirmLogout =
                confirm("Are you sure you want to logout?");

            if (!confirmLogout) {

                e.preventDefault();

            }

        });

    }

    // ======================================
    // Notification Animation
    // ======================================

    const alertBox = document.querySelector(".alert");

    if (alertBox) {

        alertBox.style.opacity = "0";

        setTimeout(() => {

            alertBox.style.transition = "0.6s";
            alertBox.style.opacity = "1";

        }, 300);

    }

});