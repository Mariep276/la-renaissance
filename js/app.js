/* ========================================
   LA RENAISSANCE
   Global JavaScript
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ========================================
       RESPONSIVE HAMBURGER MENU
    ======================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        const menuIcon = menuToggle.querySelector("i");

        function setMenuState(isOpen) {

            navLinks.classList.toggle("active", isOpen);
            document.body.classList.toggle("menu-open", isOpen);

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            if (menuIcon) {
                menuIcon.classList.toggle("fa-bars", !isOpen);
                menuIcon.classList.toggle("fa-xmark", isOpen);
            }
        }

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.contains("active");

            setMenuState(!isOpen);
        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {
                setMenuState(false);
            });
        });

        document.addEventListener("click", event => {

            if (
                navLinks.classList.contains("active") &&
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                setMenuState(false);
            }
        });

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                navLinks.classList.contains("active")
            ) {
                setMenuState(false);
                menuToggle.focus();
            }
        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 900) {
                setMenuState(false);
            }
        });
    }


    /* ========================================
       INTERACTIVE IMAGE LIGHTBOX
    ======================================== */

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxDescription = document.getElementById("lightboxDescription");
    const lightboxClose = document.getElementById("lightboxClose");

    const imageTriggers = document.querySelectorAll("[data-lightbox]");

    let lastFocusedElement = null;

    if (
        lightbox &&
        lightboxImage &&
        lightboxTitle &&
        lightboxDescription &&
        lightboxClose
    ) {

        imageTriggers.forEach(trigger => {

            trigger.addEventListener("click", () => {

                const image = trigger.querySelector("img");

                if (!image || lightbox.open) {
                    return;
                }

                lastFocusedElement = trigger;

                lightboxImage.src =
                    image.currentSrc || image.src;

                lightboxImage.alt = image.alt;

                lightboxTitle.textContent =
                    trigger.dataset.title || image.alt;

                lightboxDescription.textContent =
                    trigger.dataset.description || "";

                lightbox.showModal();

                document.body.classList.add("lightbox-open");

                lightboxClose.focus();
            });
        });


        /* CLOSE BUTTON */

        lightboxClose.addEventListener("click", () => {

            lightbox.close();
        });


        /* CLOSE WHEN CLICKING OUTSIDE */

        lightbox.addEventListener("click", event => {

            if (event.target !== lightbox) {
                return;
            }

            const bounds = lightbox.getBoundingClientRect();

            const outside =
                event.clientX < bounds.left ||
                event.clientX > bounds.right ||
                event.clientY < bounds.top ||
                event.clientY > bounds.bottom;

            if (outside) {
                lightbox.close();
            }
        });


        /* RESTORE PAGE AFTER CLOSING */

        lightbox.addEventListener("close", () => {

            document.body.classList.remove("lightbox-open");

            lightboxImage.removeAttribute("src");

            lightboxImage.alt = "";

            if (lastFocusedElement) {
                lastFocusedElement.focus();
                lastFocusedElement = null;
            }
        });
    }

});