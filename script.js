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