/*=========================================
    ABOUT PAGE SCRIPT
=========================================*/

/*=========================================
    HERO PARALLAX
=========================================*/

const aboutHeroImage = document.querySelector(
    ".about-hero-image img"
);

window.addEventListener("scroll", () => {

    if (aboutHeroImage) {

        const scroll = window.pageYOffset;

        aboutHeroImage.style.transform =
            `translateY(${scroll * 0.2}px) scale(1.08)`;
    }

});


/*=========================================
    JOURNEY TIMELINE REVEAL
=========================================*/
document.addEventListener("DOMContentLoaded", () => {

    const timelineItems = document.querySelectorAll(".timeline-item");

    console.log("Timeline:", timelineItems.length);

    const timelineObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

            }

        });

    }, {
        threshold: 0.25
    });

    timelineItems.forEach(item => {

        timelineObserver.observe(item);

    });

});

/*=========================================
    MISSION & VISION 3D TILT
=========================================*/

const mvCards = document.querySelectorAll(
    ".mv-card"
);

mvCards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        const rotateY =
            (x / rect.width - 0.5) * 12;

        const rotateX =
            (0.5 - y / rect.height) * 12;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-10px)`;

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";
    });

});


/*=========================================
    IMPACT COUNTERS
=========================================*/

const impactNumbers =
    document.querySelectorAll(".impact-number");

let impactStarted = false;

function startImpactCounters() {

    impactNumbers.forEach(counter => {

        const text =
            counter.textContent;

        const target =
            parseInt(text.replace(/\D/g, ""));

        let current = 0;

        const increment =
            target / 80;

        const update = () => {

            current += increment;

            if (current < target) {

                counter.textContent =
                    Math.ceil(current) +
                    text.replace(/[0-9]/g, "");

                requestAnimationFrame(update);

            } else {

                counter.textContent = text;
            }

        };

        update();

    });

}


window.addEventListener("scroll", () => {

    const impactSection =
        document.querySelector(".impact-section");

    if (
        impactSection &&
        !impactStarted
    ) {

        const top =
            impactSection.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            impactStarted = true;

            startImpactCounters();
        }

    }

});


/*=========================================
    EXPLORERS REVEAL
=========================================*/

const explorerCards =
    document.querySelectorAll(".explorer-card");

const explorerObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                }

            });

        },

        {
            threshold: 0.2
        }

);

explorerCards.forEach(card => {

    explorerObserver.observe(card);

});


/*=========================================
    WILDLIFE PROMISE PARALLAX
=========================================*/

const promise =
    document.querySelector(".wildlife-promise");

window.addEventListener("scroll", () => {

    if (promise) {

        const scroll =
            window.pageYOffset;

        promise.style.backgroundPositionY =
            `${scroll * 0.15}px`;

    }

});


/*=========================================
    CTA BUTTON MAGNETIC EFFECT
=========================================*/

const ctaButtons =
    document.querySelectorAll(

        ".cta-primary, .cta-secondary"
    );

ctaButtons.forEach(button => {

    button.addEventListener("mousemove", e => {

        const rect =
            button.getBoundingClientRect();

        const x =
            e.clientX - rect.left -
            rect.width / 2;

        const y =
            e.clientY - rect.top -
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
    ABOUT PAGE LOADED
=========================================*/

console.log(
    "Premium About Page Loaded Successfully"
);