// ==========================================
// search.js
// Blood Donation Management System
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Search Donor Page Loaded.");

    // ======================================
    // Elements
    // ======================================

    const bloodGroup = document.getElementById("bloodGroup");
    const state = document.getElementById("state");
    const city = document.getElementById("city");
    const availability = document.getElementById("availability");

    const searchBtn = document.getElementById("searchBtn");
    const resetBtn = document.getElementById("resetBtn");

    const donorRows = document.querySelectorAll("#donorTableBody tr");
    const noResults = document.getElementById("noResults");

    // ======================================
    // Search Function
    // ======================================

    function searchDonors() {

        let visibleRows = 0;

        donorRows.forEach(row => {

            const donorBloodGroup =
                row.cells[1].textContent.trim();

            const donorCity =
                row.cells[4].textContent.trim();

            const donorAvailability =
                row.cells[5].textContent.trim();

            let match = true;

            // Blood Group

            if (bloodGroup.value !== "" &&
                donorBloodGroup !== bloodGroup.value) {

                match = false;

            }

            // City

            if (city.value !== "" &&
                donorCity !== city.value) {

                match = false;

            }

            // Availability

            if (availability.value !== "" &&
                donorAvailability !== availability.value) {

                match = false;

            }

            // State (Demo)

            // Since sample data doesn't contain a State column,
            // this filter is ignored for now.
            // It will work once the backend is connected.

            if (match) {

                row.style.display = "";

                visibleRows++;

            } else {

                row.style.display = "none";

            }

        });

        if (visibleRows === 0) {

            noResults.classList.remove("d-none");

        } else {

            noResults.classList.add("d-none");

        }

    }

    // ======================================
    // Search Button
    // ======================================

    searchBtn.addEventListener("click", function () {

        searchDonors();

    });

    // ======================================
    // Reset Button
    // ======================================

    resetBtn.addEventListener("click", function () {

        bloodGroup.value = "";
        state.value = "";
        city.value = "";
        availability.value = "";

        donorRows.forEach(row => {

            row.style.display = "";

        });

        noResults.classList.add("d-none");

    });

    // ======================================
    // Contact Buttons
    // ======================================

    const contactButtons =
        document.querySelectorAll(".contact-btn");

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

    donorRows.forEach(row => {

        row.addEventListener("mouseenter", function () {

            this.style.backgroundColor = "#fff5f5";

        });

        row.addEventListener("mouseleave", function () {

            this.style.backgroundColor = "";

        });

    });

    // ======================================
    // Enter Key Search
    // ======================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            searchDonors();

        }

    });

    // ======================================
    // Fade-in Animation
    // ======================================

    const cards = document.querySelectorAll(".search-card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(() => {

            card.style.transition = "all 0.5s ease";

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, index * 200);

    });

});