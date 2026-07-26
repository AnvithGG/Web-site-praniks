// ===============================
// PRANIKS Website Script
// ===============================

// Header shadow on scroll
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.08)";
    }
});

// Fade-in animation
const sections = document.querySelectorAll(".about, .card, footer");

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

sections.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "all 0.8s ease";

    observer.observe(section);

});

// Gallery image click (zoom)
const images = document.querySelectorAll(".gallery img");

images.forEach(image => {

    image.addEventListener("click", () => {

        const popup = document.createElement("div");

        popup.style.position = "fixed";
        popup.style.top = "0";
        popup.style.left = "0";
        popup.style.width = "100%";
        popup.style.height = "100%";
        popup.style.background = "rgba(0,0,0,0.9)";
        popup.style.display = "flex";
        popup.style.alignItems = "center";
        popup.style.justifyContent = "center";
        popup.style.cursor = "pointer";
        popup.style.zIndex = "9999";

        const img = document.createElement("img");

        img.src = image.src;
        img.style.maxWidth = "90%";
        img.style.maxHeight = "90%";
        img.style.borderRadius = "10px";

        popup.appendChild(img);

        document.body.appendChild(popup);

        popup.addEventListener("click", () => {
            popup.remove();
        });

    });

});

// Welcome message
window.addEventListener("load", () => {
    console.log("Welcome to PRANIKS");
});