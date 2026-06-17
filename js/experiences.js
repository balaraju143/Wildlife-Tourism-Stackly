/*=========================================
        EXPERIENCES PAGE SCRIPT
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    console.log("Experiences Page Loaded");


    /*=========================================
            HERO BADGES TILT
    =========================================*/

    const badges = document.querySelectorAll(".exp-badge");

    badges.forEach(badge => {

        badge.addEventListener("mousemove", (e) => {

            const rect = badge.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateY = (x / rect.width - 0.5) * 10;
            const rotateX = (0.5 - y / rect.height) * 10;

            badge.style.transform =
                `perspective(600px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-5px)`;

        });

        badge.addEventListener("mouseleave", () => {

            badge.style.transform = "";

        });

    });


    /*=========================================
            EXPERIENCE LINE ANIMATION
    =========================================*/

    const experienceItems =
        document.querySelectorAll(".experience-item");

    experienceItems.forEach(item => {

        item.addEventListener("mouseenter", () => {

            const line =
                item.querySelector(".experience-line");

            if (line) {

                line.style.width = "150px";

            }

        });

        item.addEventListener("mouseleave", () => {

            const line =
                item.querySelector(".experience-line");

            if (line) {

                line.style.width = "80px";

            }

        });

    });


    /*=========================================
            JOURNEY ICON SPIN
    =========================================*/

    const journeyIcons =
        document.querySelectorAll(".journey-icon");

    journeyIcons.forEach(icon => {

        icon.addEventListener("mouseenter", () => {

            icon.style.transform = "rotate(15deg)";

        });

        icon.addEventListener("mouseleave", () => {

            icon.style.transform = "rotate(0deg)";

        });

    });


    /*=========================================
            WHY CARDS COUNTER
    =========================================*/

    const counters =
        document.querySelectorAll(".why-exp-card h3");

    let started = false;

    function startCounters() {

        if (started) return;

        started = true;

        counters.forEach(counter => {

            const original =
                counter.textContent;

            const target =
                parseInt(original.replace(/\D/g, ""));

            if (!target) return;

            const suffix =
                original.replace(/[0-9]/g, "");

            let current = 0;

            const increment =
                target / 80;

            function update() {

                current += increment;

                if (current < target) {

                    counter.textContent =
                        Math.ceil(current) + suffix;

                    requestAnimationFrame(update);

                } else {

                    counter.textContent =
                        original;

                }

            }

            update();

        });

    }

    window.addEventListener("scroll", () => {

        const section =
            document.querySelector(".why-experiences");

        if (!section) return;

        const top =
            section.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            startCounters();

        }

    });


    /*=========================================
            STORY CARD TILT
    =========================================*/

    const storyCards =
        document.querySelectorAll(".story-card");

    storyCards.forEach(card => {

        card.addEventListener("mousemove", (e) => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const rotateY =
                (x / rect.width - 0.5) * 8;

            const rotateX =
                (0.5 - y / rect.height) * 8;

            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });


    /*=========================================
            CTA MAGNETIC EFFECT
    =========================================*/

    const ctaButtons =
        document.querySelectorAll(
            ".cta-primary, .cta-secondary"
        );

    ctaButtons.forEach(button => {

        button.addEventListener("mousemove", (e) => {

            const rect =
                button.getBoundingClientRect();

            const x =
                e.clientX - rect.left -
                rect.width / 2;

            const y =
                e.clientY - rect.top -
                rect.height / 2;

            button.style.transform =
                `translate(${x * 0.08}px,
                           ${y * 0.08}px)`;

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "";

        });

    });


    /*=========================================
            PAGE READY
    =========================================*/

    console.log(
        "Experiences Page Animations Ready"
    );

});