// Simple scroll reveal animations
const revealElements = document.querySelectorAll(".container, .project-card, .skill-card");

function reveal() {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < triggerBottom) {
            el.classList.add("show");
        } else {
            el.classList.remove("show");
        }
    });
}

window.addEventListener("scroll", reveal);
reveal();

// Smooth scroll is already handled by CSS scroll-behavior

// Optional: Add mobile nav toggle (if needed)
