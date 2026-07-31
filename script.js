// PRANIKS Website Script (improved & corrected)

// Header shadow on scroll (defensive)
const header = document.querySelector("header");

if (header) {
  window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
          header.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
      } else {
          header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.08)";
      }
  });
}

// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    // sync aria-expanded
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  // close nav when clicking a link
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      if (nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

// Fade-in animation using IntersectionObserver
const revealTargets = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealTargets.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        // optionally unobserve once visible
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  revealTargets.forEach(el => {
    observer.observe(el);
  });
} else {
  // fallback: reveal everything
  revealTargets.forEach(el => el.classList.add("in-view"));
}

// Gallery image click (zoom / popup)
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
    img.alt = image.alt || "";
    img.style.maxWidth = "90%";
    img.style.maxHeight = "90%";
    img.style.borderRadius = "10px";
    img.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)";

    popup.appendChild(img);
    document.body.appendChild(popup);

    // prevent background scroll while popup is open
    document.body.style.overflow = "hidden";

    const removePopup = () => {
      document.body.style.overflow = "";
      popup.remove();
      window.removeEventListener("keydown", onKeyDown);
    };

    popup.addEventListener("click", removePopup);

    const onKeyDown = (e) => {
      if (e.key === "Escape") removePopup();
    };
    window.addEventListener("keydown", onKeyDown);
  });
});

// Welcome message (kept)
window.addEventListener("load", () => {
  console.log("Welcome to PRANIKS");
});
