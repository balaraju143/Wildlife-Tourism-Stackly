/*=========================================
            CONTACT PAGE SCRIPT
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    console.log("Contact Page Loaded");


    /*=========================================
            CONTACT FORM VALIDATION
    =========================================*/

const contactForm =
    document.getElementById("contactForm");

const successMessage =
    document.getElementById("successMessage");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let isValid = true;


        const name =
            document.getElementById("name");

        const email =
            document.getElementById("email");

        const phone =
            document.getElementById("phone");

        const message =
            document.getElementById("message");


        /* Name Validation */

        if (name.value.trim() === "") {

            showError(
                name,
                "Name is required"
            );

            isValid = false;

        } else if (
            !/^[A-Za-z\s]+$/.test(
                name.value.trim()
            )
        ) {

            showError(
                name,
                "Only letters are allowed"
            );

            isValid = false;

        } else {

            showSuccess(name);

        }


        /* Email Validation */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email.value.trim() === "") {

            showError(
                email,
                "Email is required"
            );

            isValid = false;

        } else if (
            !emailPattern.test(
                email.value.trim()
            )
        ) {

            showError(
                email,
                "Enter a valid email"
            );

            isValid = false;

        } else {

            showSuccess(email);

        }


        /* Phone Validation */

        if (phone.value.trim() === "") {

            showError(
                phone,
                "Phone number is required"
            );

            isValid = false;

        } else if (
            !/^\d+$/.test(
                phone.value.trim()
            )
        ) {

            showError(
                phone,
                "Only numbers are allowed"
            );

            isValid = false;

        } else {

            showSuccess(phone);

        }


        /* Message Validation */

        if (message.value.trim() === "") {

            showError(
                message,
                "Message is required"
            );

            isValid = false;

        } else {

            showSuccess(message);

        }


        if (isValid) {

            if (successMessage) {

                successMessage.style.display =
                    "block";

            }

            contactForm.reset();

            setTimeout(() => {

                if (successMessage) {

                    successMessage.style.display =
                        "none";

                }

            }, 5000);

            clearErrors();

        }

    });

}


function showError(input, message) {

    const error =
        input.parentElement.querySelector(
            ".error-message"
        );

    error.textContent = message;

    input.classList.add("input-error");

    input.classList.remove("input-success");
}


function showSuccess(input) {

    input.classList.add("input-success");

    input.classList.remove("input-error");
}


function clearErrors() {

    document
        .querySelectorAll(".error-message")
        .forEach(error => {

            error.textContent = "";

        });

    document
        .querySelectorAll(
            "#contactForm input, #contactForm textarea"
        )
        .forEach(field => {

            field.classList.remove(
                "input-error",
                "input-success"
            );

        });

}
    /*=========================================
            INPUT FOCUS EFFECT
    =========================================*/

    const inputs = document.querySelectorAll(

        ".contact-form input, \
         .contact-form textarea, \
         .contact-form select"

    );

    inputs.forEach(input => {

        input.addEventListener("focus", () => {

            input.parentElement.classList.add(
                "focused"
            );

        });


        input.addEventListener("blur", () => {

            if (

                input.value.trim() === ""

            ) {

                input.parentElement.classList.remove(
                    "focused"
                );

            }

        });

    });


    /*=========================================
            INFO CARD HOVER
    =========================================*/

    const infoCards =
        document.querySelectorAll(".info-card");

    infoCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform =
                "translateY(-12px)";

        });


        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });


    /*=========================================
            WHY CONTACT CARD EFFECT
    =========================================*/

    const whyCards =
        document.querySelectorAll(
            ".why-contact-card"
        );

    whyCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform =
                "translateY(-12px)";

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

        button.addEventListener(

            "mousemove",

            (e) => {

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

            }

        );


        button.addEventListener(

            "mouseleave",

            () => {

                button.style.transform = "";

            }

        );

    });


    /*=========================================
            MAP INFO HOVER
    =========================================*/

    const mapInfo =
        document.querySelector(".map-info");

    if (mapInfo) {

        mapInfo.addEventListener("mouseenter", () => {

            mapInfo.style.transform =
                "translateY(-10px)";

        });


        mapInfo.addEventListener("mouseleave", () => {

            mapInfo.style.transform = "";

        });

    }


    /*=========================================
            PAGE READY
    =========================================*/

    console.log(
        "Contact Page Ready"
    );

});



function toggleDestinationDropdown(){

    document
    .getElementById("destinationOptions")
    .classList.toggle("show");
}

function selectDestination(destination){

    document
    .getElementById("selectedDestination")
    .innerHTML = destination;

    document
    .getElementById("destination")
    .value = destination;

    document
    .getElementById("destinationOptions")
    .classList.remove("show");
}