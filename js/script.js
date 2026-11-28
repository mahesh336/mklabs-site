// const popup = document.getElementById("devPopup");
// const closePopup = document.getElementById("closePopup");

// let popupOpen = false;
// let lastScrollY = window.scrollY;

// window.addEventListener("scroll", () => {

//     const currentScrollY = window.scrollY;

//     // User is scrolling down
//     if (currentScrollY > lastScrollY && currentScrollY > 300) {

//         // Show popup only if it is currently closed
//         if (!popupOpen) {
//             popup.classList.add("show");
//             popupOpen = true;
//         }

//     }

//     lastScrollY = currentScrollY;

// });

// closePopup.addEventListener("click", () => {

//     popup.classList.remove("show");
//     popupOpen = false;

// });

/* ============================= */
/* VISITOR WELCOME POPUP */
/* ============================= */

document.addEventListener("DOMContentLoaded", function () {

    const hero = document.querySelector(".hero");
    if (hero && document.querySelector(".scroll-background")) {
        const updateScrollBackground = function () {
            const heroBottom = hero.getBoundingClientRect().bottom;
            document.body.classList.toggle("has-scrolled", heroBottom <= 80);
        };
        window.addEventListener("scroll", updateScrollBackground, { passive: true });
        updateScrollBackground();
    }

    const popup = document.getElementById("welcomePopup");
    const okButton = document.getElementById("welcomeOkButton");
    const menuToggle = document.getElementById("menuToggle");
    const mainMenu = document.getElementById("mainMenu");

    if (menuToggle && mainMenu) {
        menuToggle.addEventListener("click", function () {
            const isOpen = mainMenu.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        });

        mainMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                mainMenu.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            });
        });
    }

    if (!popup) return;


    // Show popup shortly after page loads

    setTimeout(function () {

        popup.classList.add("show");

    }, 500);


    // The OK button is the only control that dismisses the popup.
    if (okButton) {
        okButton.addEventListener("click", function () {
            popup.classList.remove("show");
        });
    }

});
