// ==========================================
// blood-bank.js
// BloodConnect - Blood Banks Module
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Blood Banks Page Loaded Successfully.");

    // ======================================
    // Elements
    // ======================================

    const state = document.getElementById("state");
    const city = document.getElementById("city");
    const bloodGroup = document.getElementById("bloodGroup");

    const searchBtn = document.getElementById("searchBankBtn");
    const resetBtn = document.getElementById("resetBankBtn");

    const tableRows = document.querySelectorAll("#bloodBankTableBody tr");
    const noResults = document.getElementById("noBankResults");

    // ======================================
    // Search Function
    // ======================================

    function searchBloodBanks() {

        let visibleRows = 0;

        tableRows.forEach(row => {

            const bankCity = row.cells[1].textContent.trim();
            const availableGroups = row.cells[2].textContent.trim();

            let match = true;

            // ------------------------------
            // City Filter
            // ------------------------------

            if (city.value !== "" && bankCity !== city.value) {
                match = false;
            }

            // ------------------------------
            // Blood Group Filter
            // ------------------------------

            if (
                bloodGroup.value !== "" &&
                availableGroups !== "All Blood Groups" &&
                !availableGroups.includes(bloodGroup.value)
            ) {
                match = false;
            }

            // ------------------------------
            // State Filter
            // ------------------------------
            // Sample table doesn't contain a
            // state column yet.
            // This will be implemented after
            // backend integration.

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

        searchBloodBanks();

    });

    // ======================================
    // Reset Button
    // ======================================

    resetBtn.addEventListener("click", function () {

        state.value = "";
        city.value = "";
        bloodGroup.value = "";

        tableRows.forEach(row => {

            row.style.display = "";

        });

        noResults.classList.add("d-none");

    });

    // ======================================
    // Details Buttons
    // ======================================

    const detailButtons = document.querySelectorAll(".details-btn");

    detailButtons.forEach(button => {

        button.addEventListener("click", function () {

            const row = this.closest("tr");

            const name = row.cells[0].textContent;
            const city = row.cells[1].textContent;
            const groups = row.cells[2].textContent;
            const phone = row.cells[3].textContent;

            alert(
                "Blood Bank Details\n\n" +
                "Name: " + name + "\n" +
                "City: " + city + "\n" +
                "Blood Groups: " + groups + "\n" +
                "Phone: " + phone
            );

        });

    });

    // ======================================
    // Table Hover Animation
    // ======================================

    tableRows.forEach(row => {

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

            searchBloodBanks();

        }

    });

    // ======================================
    // Fade-in Animation
    // ======================================

    const cards = document.querySelectorAll(".blood-bank-card");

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
    // Future Spring Boot Integration
    // ======================================

    /*
    Example:

    fetch("http://localhost:8080/api/blood-banks")
        .then(response => response.json())
        .then(data => {

            console.log(data);

            // Populate table dynamically

        })
        .catch(error => console.error(error));
    */

});