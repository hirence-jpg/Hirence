const counters = document.querySelectorAll(".stat-box h2");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const text = counter.innerText;

            if (text === "PAN India") return;

            const target = parseInt(text);
            let count = 0;

            const updateCounter = () => {

                const increment = Math.ceil(target / 100);

                count += increment;

                if (count >= target) {
                    counter.innerText = target + "+";
                } else {
                    counter.innerText = count;
                    requestAnimationFrame(updateCounter);
                }
            };

            updateCounter();

            observer.unobserve(counter);
        }

    });
});

counters.forEach(counter => observer.observe(counter));

// EmailJS Initialize
emailjs.init({
    publicKey: "6KlBUCEsAr7zhbFwJ",
});

// Contact Form
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        emailjs.sendForm(
            "service_dlpk9vj",
            "template_jr85ius",
            this
        )
        .then(() => {
            alert("Thank you! Your message has been sent successfully.");
            contactForm.reset();
        })
        .catch((error) => {
            alert("Failed to send your enquiry.");
            console.error(error);
        });
    });
}

// AOS Animation
AOS.init({
    duration: 1000,
    once: true,
});