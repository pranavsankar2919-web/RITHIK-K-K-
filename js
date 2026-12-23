// Contact Form Interaction

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = contactForm.querySelector(
        'input[type="text"]'
    ).value;

    document.getElementById("response").textContent =
        "Thanks " + name + "! Your message is ready.";

    contactForm.reset();
});

// Card Reveal Animation

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, { threshold: 0.15 });

cards.forEach(card => {
    card.classList.add("hidden");
    observer.observe(card);
});