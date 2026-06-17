/*=========================================
            SERVICES PAGE SCRIPT
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    console.log("Services Page Loaded");


    /*=========================================
            SCROLL REVEAL
    =========================================*/

    const revealElements = document.querySelectorAll(

        ".service-card, .process-card, .why-card"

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
            threshold: 0.2
        }

    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    /*=========================================
            HERO STATS COUNTER
    =========================================*/

    const heroStats = document.querySelectorAll(

        ".hero-stat h3"

    );

    let counterStarted = false;

    function startCounters() {

        heroStats.forEach(counter => {

            const originalText =
                counter.textContent;

            const target =
                parseInt(
                    originalText.replace(/\D/g, "")
                );

            const suffix =
                originalText.replace(/[0-9]/g, "");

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
                        originalText;

                }

            }

            update();

        });

    }


    window.addEventListener("scroll", () => {

        const hero =
            document.querySelector(".hero-stats");

        if (

            hero &&
            !counterStarted &&
            hero.getBoundingClientRect().top
            < window.innerHeight - 100

        ) {

            counterStarted = true;

            startCounters();

        }

    });


    /*=========================================
            TESTIMONIAL SLIDER
    =========================================*/

    const slides = document.querySelectorAll(

        ".testimonial-slide"

    );

    let currentSlide = 0;

    function showSlide(index) {

        slides.forEach(slide => {

            slide.classList.remove("active");

        });

        slides[index].classList.add("active");

    }

    if (slides.length > 0) {

        showSlide(currentSlide);

        setInterval(() => {

            currentSlide++;

            if (

                currentSlide >= slides.length

            ) {

                currentSlide = 0;

            }

            showSlide(currentSlide);

        }, 4000);

    }


    /*=========================================
            CTA BUTTON MAGNETIC EFFECT
    =========================================*/

    const buttons = document.querySelectorAll(

        ".cta-primary, .cta-secondary"

    );

    buttons.forEach(button => {

        button.addEventListener(

            "mousemove",

            (e) => {

                const rect =
                    button.getBoundingClientRect();

                const x =
                    e.clientX - rect.left
                    - rect.width / 2;

                const y =
                    e.clientY - rect.top
                    - rect.height / 2;

                button.style.transform =

                    `translate(${x * 0.12}px,
                               ${y * 0.12}px)`;

            }

        );


        button.addEventListener(

            "mouseleave",

            () => {

                button.style.transform =

                    "translate(0,0)";

            }

        );

    });


    /*=========================================
            FLOATING HERO IMAGE
    =========================================*/

    const heroImage = document.querySelector(

        ".visual-circle"

    );

    window.addEventListener("scroll", () => {

        if (heroImage) {

            const scroll =
                window.pageYOffset;

            heroImage.style.transform =

                `translateY(${scroll * 0.05}px)`;

        }

    });


});