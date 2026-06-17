/*=========================================
            PACKAGES PAGE SCRIPT
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    console.log("Packages Page Loaded");


    /*=========================================
            SCROLL REVEAL ANIMATION
    =========================================*/

    const revealElements = document.querySelectorAll(
        ".featured-package, .comparison-row, .include-card, .review-card"
    );

    const revealObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    /*=========================================
            HERO BOOKING COUNTER
    =========================================*/

    const bookingCounter =
        document.querySelector(".floating-package-stat h4");

    if (bookingCounter) {

        const finalValue = bookingCounter.textContent;

        const target =
            parseInt(finalValue.replace(/\D/g, ""));

        let current = 0;

        const increment = target / 80;

        function updateCounter() {

            current += increment;

            if (current < target) {

                bookingCounter.textContent =
                    Math.ceil(current) + "+";

                requestAnimationFrame(updateCounter);

            } else {

                bookingCounter.textContent =
                    finalValue;

            }

        }

        updateCounter();

    }


    /*=========================================
            PACKAGE IMAGE PARALLAX
    =========================================*/

    const packageImages =
        document.querySelectorAll(".featured-package-image img");

    window.addEventListener("scroll", () => {

        const scroll = window.pageYOffset;

        packageImages.forEach(image => {

            image.style.transform =
                `translateY(${scroll * 0.02}px) scale(1.05)`;

        });

    });


    /*=========================================
            REVIEW CARD TILT EFFECT
    =========================================*/

    const reviewCards =
        document.querySelectorAll(".review-card");

    reviewCards.forEach(card => {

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

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0)";

        });

    });


    /*=========================================
            PACKAGE BUTTON RIPPLE
    =========================================*/

    const packageButtons =
        document.querySelectorAll(".package-btn");

    packageButtons.forEach(button => {

        button.addEventListener("click", function(e) {

            const ripple =
                document.createElement("span");

            const rect =
                this.getBoundingClientRect();

            const size =
                Math.max(rect.width, rect.height);

            ripple.style.width =
                size + "px";

            ripple.style.height =
                size + "px";

            ripple.style.left =
                e.clientX -
                rect.left -
                size / 2 + "px";

            ripple.style.top =
                e.clientY -
                rect.top -
                size / 2 + "px";

            ripple.classList.add("ripple");

            this.appendChild(ripple);

            setTimeout(() => {

                ripple.remove();

            }, 600);

        });

    });


    /*=========================================
            CTA MAGNETIC BUTTONS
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
                e.clientX -
                rect.left -
                rect.width / 2;

            const y =
                e.clientY -
                rect.top -
                rect.height / 2;

            button.style.transform =
                `translate(${x * 0.12}px,
                           ${y * 0.12}px)`;

        });


        button.addEventListener("mouseleave", () => {

            button.style.transform =
                "translate(0,0)";

        });

    });


    /*=========================================
            COMPARISON ROW HOVER
    =========================================*/

    const comparisonRows =
        document.querySelectorAll(
            ".comparison-row:not(.heading)"
        );

    comparisonRows.forEach(row => {

        row.addEventListener("mouseenter", () => {

            row.style.transform =
                "translateX(10px)";

        });


        row.addEventListener("mouseleave", () => {

            row.style.transform =
                "";

        });

    });


    /*=========================================
            PAGE READY
    =========================================*/

    console.log(
        "Packages Animations Ready"
    );

});