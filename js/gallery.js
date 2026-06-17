/*=========================================
            GALLERY PAGE SCRIPT
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    console.log("Gallery Page Loaded");


    /*=========================================
            HERO PHOTO FRAME TILT
    =========================================*/

    const photoFrames =
        document.querySelectorAll(".photo-frame");

    photoFrames.forEach(frame => {

        frame.addEventListener("mousemove", (e) => {

            const rect =
                frame.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const rotateY =
                (x / rect.width - 0.5) * 8;

            const rotateX =
                (0.5 - y / rect.height) * 8;

            frame.style.transform =
                `perspective(800px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;

        });

        frame.addEventListener("mouseleave", () => {

            frame.style.transform = "";

        });

    });


    /*=========================================
            GALLERY ITEM CLICK EFFECT
    =========================================*/

    const galleryItems =
        document.querySelectorAll(".gallery-item");

    galleryItems.forEach(item => {

        item.addEventListener("click", () => {

            const image =
                item.querySelector("img");

            if (image) {

                window.open(
                    image.src,
                    "_blank"
                );

            }

        });

    });


    /*=========================================
            CATEGORY CARD RIPPLE
    =========================================*/

    const categoryCards =
        document.querySelectorAll(".category-card");

    categoryCards.forEach(card => {

        card.addEventListener("click", function(e) {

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
            LENS IMAGE SHUFFLE
    =========================================*/

    const lensContainer =
        document.querySelector(".behind-lens-images");

    if (lensContainer) {

        lensContainer.addEventListener("mouseenter", () => {

            const images =
                lensContainer.querySelectorAll(".lens-image");

            images.forEach((image, index) => {

                image.style.transform =
                    `translateY(-${(index + 1) * 8}px)`;

            });

        });


        lensContainer.addEventListener("mouseleave", () => {

            const images =
                lensContainer.querySelectorAll(".lens-image");

            images.forEach(image => {

                image.style.transform = "";

            });

        });

    }


    /*=========================================
            MEMORY CARD RESET
    =========================================*/

    const memoryCards =
        document.querySelectorAll(".memory-card");

    memoryCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform =
                "rotate(0deg) translateY(-12px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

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
        "Gallery Animations Ready"
    );

});