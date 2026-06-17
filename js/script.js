
window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(() => {

            loader.classList.add("hide");

        }, 2000);

    }

});




/*=========================================
        MOBILE TOGGLE MENU
=========================================*/

const hamburger =
    document.getElementById("hamburger");

const navbar =
    document.getElementById("navbar");

if (hamburger && navbar) {

    hamburger.addEventListener("click", () => {

        hamburger.classList.toggle("active");

        navbar.classList.toggle("active");

    });

}

/* ==========================================
   REVEAL ANIMATIONS
========================================== */

const revealElements = document.querySelectorAll(
    ".reveal"
);


const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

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


/* ==========================================
   HERO PARALLAX EFFECT
========================================== */

const heroContent = document.querySelector(
    ".hero-content"
);

window.addEventListener("scroll", () => {

    if (heroContent) {

        const scrollValue = window.pageYOffset;

        heroContent.style.transform =
            `translateY(${scrollValue * 0.15}px)`;

    }

});


/* ==========================================
   ACTIVE NAVIGATION LINK
========================================== */

const currentPage = window.location.pathname
    .split("/")
    .pop();

const navLinks = document.querySelectorAll(
    ".nav-menu a"
);

navLinks.forEach(link => {

    const href = link.getAttribute("href");

    if (href === currentPage) {

        link.classList.add("active");

    }

});


/* ==========================================
   SCROLL INDICATOR HIDE
========================================== */

const scrollIndicator = document.querySelector(
    ".scroll-indicator"
);

window.addEventListener("scroll", () => {

    if (scrollIndicator) {

        if (window.scrollY > 150) {

            scrollIndicator.style.opacity = "0";

        } else {

            scrollIndicator.style.opacity = "1";

        }

    }

});


/* ==========================================
   SAFETY CHECK
========================================== */

console.log(
    "Stackly Wildlife Tourism Script Part 1 Loaded Successfully"
);


/* ==========================================
   STACKLY WILDLIFE TOURISM - SCRIPT.JS
   PART 2
========================================== */


/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function startCounters() {

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");

        const increment = target / 100;

        let current = 0;

        const updateCounter = () => {

            current += increment;

            if (current < target) {

                counter.textContent = Math.ceil(current);

                requestAnimationFrame(updateCounter);

            } else {

                if (target >= 1000) {

                    counter.textContent =
                        (target / 1000) + "K+";

                } else {

                    counter.textContent =
                        target + "+";

                }

            }

        };

        updateCounter();

    });

}


window.addEventListener("scroll", () => {

    const counterSection = document.querySelector(".counter-grid");

    if (counterSection && !counterStarted) {

        const sectionTop =
            counterSection.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 100) {

            counterStarted = true;

            startCounters();

        }

    }

});


/* ==========================================
   TESTIMONIAL SLIDER
========================================== */

const testimonialCards =
    document.querySelectorAll(".testimonial-card");

const prevBtn =
    document.getElementById("prevTestimonial");

const nextBtn =
    document.getElementById("nextTestimonial");

let currentSlide = 0;

function showTestimonial(index) {

    testimonialCards.forEach(card => {

        card.classList.remove("active-slide");

    });

    testimonialCards[index].classList.add(
        "active-slide"
    );

}


/* Next Slide */

function nextTestimonial() {

    currentSlide++;

    if (currentSlide >= testimonialCards.length) {

        currentSlide = 0;

    }

    showTestimonial(currentSlide);

}


/* Previous Slide */

function prevTestimonial() {

    currentSlide--;

    if (currentSlide < 0) {

        currentSlide =
            testimonialCards.length - 1;

    }

    showTestimonial(currentSlide);

}


/* Button Events */

if (nextBtn) {

    nextBtn.addEventListener("click", () => {

        nextTestimonial();

    });

}

if (prevBtn) {

    prevBtn.addEventListener("click", () => {

        prevTestimonial();

    });

}


/* Auto Slide */

if (testimonialCards.length > 0) {

    setInterval(() => {

        nextTestimonial();

    }, 5000);

}


/* ==========================================
   GALLERY IMAGE INTERACTION
========================================== */

const galleryItems =
    document.querySelectorAll(".gallery-item");

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const img =
            item.querySelector("img");

        if (img) {

            window.open(
                img.src,
                "_blank"
            );

        }

    });

});


/* ==========================================
   BUTTON RIPPLE EFFECT
========================================== */

const buttons = document.querySelectorAll(

    ".explore-btn,\
    .book-btn,\
    .destination-btn,\
    .package-btn,\
    .conservation-btn,\
    .cta-primary,\
    .cta-secondary,\
    .login-btn,\
    .sidebar-login-btn"

);

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple =
            document.createElement("span");

        const rect =
            this.getBoundingClientRect();

        const size =
            Math.max(rect.width, rect.height);

        ripple.style.width = size + "px";

        ripple.style.height = size + "px";

        ripple.style.left =
            e.clientX - rect.left - size / 2 + "px";

        ripple.style.top =
            e.clientY - rect.top - size / 2 + "px";

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});


/* ==========================================
   PACKAGE CARD FLOATING EFFECT
========================================== */

const packageCards =
    document.querySelectorAll(".package-card");

packageCards.forEach((card, index) => {

    card.style.animation =
        `floatAnimation 4s ease-in-out ${index * 0.3}s infinite`;

});


/* ==========================================
   SAFETY CHECKS
========================================== */

window.addEventListener("error", (event) => {

    console.error(
        "Script Error:",
        event.message
    );

});


/* ==========================================
   PAGE LOAD COMPLETE
========================================== */

console.log(
    "Stackly Wildlife Tourism Script Fully Loaded Successfully"
);