
// =====================================
// SOUNDARYA PORTFOLIO — INTERACTIONS
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        // Close menu after selecting a navigation link
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        // Close menu when Escape is pressed
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // REVEAL SECTIONS AS THEY ENTER THE VIEWPORT
    const revealElements = document.querySelectorAll(
        ".section-heading, .glass-card, .skill-card, .project-card, .journal-entry"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, currentObserver) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        currentObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            element.classList.add("reveal");
            observer.observe(element);
        });
    }

    // UPDATE FOOTER YEAR AUTOMATICALLY
    const footerText = document.querySelector(".site-footer p");

    if (footerText) {
        footerText.textContent =
            `Designed and built with curiosity. © ${new Date().getFullYear()} Soundarya.`;
    }

});
