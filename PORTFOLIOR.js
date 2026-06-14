document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Profile Contact Reveal Logic ---
    const profileBtn = document.getElementById("profileBtn");
    const quickContact = document.getElementById("quickContact");

    if (profileBtn && quickContact) {
        profileBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            quickContact.classList.toggle("hidden");
        });

        document.addEventListener("click", () => {
            quickContact.classList.add("hidden");
        });
    }

    // --- 2. 3D Card Hover Dynamic Tilt Effect ---
    const glassCards = document.querySelectorAll(".glass-card");

    glassCards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            // Agar screen size mobile jitni hai (768px se kam), toh tilt mat karo
            if (window.innerWidth <= 768) return; 

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((centerY - y) / centerY) * 0.5; 
            const rotateY = ((x - centerX) / centerX) * 0.5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-1px)`;
        });

        card.style.transition = "transform 0.1s ease-out";

        // Desktop mouse leave ke liye
        card.addEventListener("mouseleave", () => {
            card.style.transition = "transform 0.5s ease";
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });

        // Mobile touch chhodte hi turant reset karne ke liye (Safe side)
        card.addEventListener("touchend", () => {
            card.style.transition = "transform 0.5s ease";
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });
    });

}); // <-- Ye bracket band hona chhut gaya tha, ab theek kar diya hai.

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const inputs = contactForm.querySelectorAll("input, textarea");

        const name = inputs[0].value.trim();
        const email = inputs[1].value.trim();
        const message = inputs[2].value.trim();

        if (!name || !email || !message) {
            alert("Please fill all fields!");
            return;
        }

        const phoneNumber = "918122618520";

        const whatsappMessage = `Name: ${name}
Email: ${email}
Message: ${message}`;

        const whatsappURL =
            `https://wa.me/${phoneNumber}?text=` +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");
    });
}