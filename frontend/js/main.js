// ==========================================
// Blood Donation Management System
// main.js
// ==========================================

// Navbar shadow on scroll
window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
        navbar.style.padding = "10px 0";
    } else {
        navbar.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";
        navbar.style.padding = "15px 0";
    }

});

// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// ===============================
// Animated Counter
// ===============================

const counters = document.querySelectorAll(".stat-card h2");

counters.forEach(counter => {

    const target = parseInt(counter.innerText.replace(/\D/g, ""));

    let count = 0;

    const speed = Math.ceil(target / 100);

    const updateCounter = () => {

        if (count < target) {

            count += speed;

            if (count > target)
                count = target;

            counter.innerText = count + "+";

            setTimeout(updateCounter, 20);

        }

    };

    updateCounter();

});

// ===============================
// Fade In On Scroll
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".feature-box,.stat-card,.blood-card").forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = "0.8s";

    observer.observe(item);

});

// ===============================
// Blood Group Card Click
// ===============================

document.querySelectorAll(".blood-card").forEach(card => {

    card.addEventListener("click", () => {

        alert("Selected Blood Group : " + card.innerText);

    });

});

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "25px";
topBtn.style.right = "25px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#d90429";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";
topBtn.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
topBtn.style.transition = ".3s";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// ===============================
// Current Year in Footer
// ===============================

const year = new Date().getFullYear();

const footer = document.querySelector("footer p");

if (footer) {

    footer.innerHTML =
        `© ${year} Blood Donation Management System. All Rights Reserved.`;

}

// ===============================
// Hero Button Hover Effect
// ===============================

document.querySelectorAll(".hero .btn").forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "translateY(-5px)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "translateY(0)";

    });

});

// ===============================
// Page Loaded
// ===============================

window.addEventListener("load", () => {

    console.log("Blood Donation Management System Loaded Successfully.");

});