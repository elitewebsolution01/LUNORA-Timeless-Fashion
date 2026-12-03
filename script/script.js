/* =====================================================
   GET ELEMENTS
===================================================== */
const menuButton = 
    document.querySelector("#menuButton");
    
const searchInput =
    document.getElementById("search-input");

const cartCount =
    document.getElementById(
        "cart-count"
    ); 



/* =========================================
   MOBILE NAVIGATION
========================================= */


const mobileNavigation =
    document.querySelector("#mobileNavigation");


if (menuButton && mobileNavigation) {

    menuButton.addEventListener("click", () => {

        const isOpen =
            mobileNavigation.classList.toggle("active");

        menuButton.classList.toggle("active", isOpen);

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen
                ? "Close menu"
                : "Open menu"
        );

        document.body.classList.toggle(
            "menu-open",
            isOpen
        );

    });


    /* =====================================
       CLOSE MENU WHEN LINK IS CLICKED
    ====================================== */

    const mobileLinks =
        mobileNavigation.querySelectorAll(
            ".mobile-nav-link"
        );


    mobileLinks.forEach((link) => {

        link.addEventListener("click", () => {

            mobileNavigation.classList.remove(
                "active"
            );

            menuButton.classList.remove(
                "active"
            );

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.setAttribute(
                "aria-label",
                "Open menu"
            );

            document.body.classList.remove(
                "menu-open"
            );

        });

    });


    /* =====================================
       CLOSE MENU WITH ESC KEY
    ====================================== */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape" &&
                mobileNavigation.classList.contains(
                    "active"
                )
            ) {

                mobileNavigation.classList.remove(
                    "active"
                );

                menuButton.classList.remove(
                    "active"
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuButton.setAttribute(
                    "aria-label",
                    "Open menu"
                );

                document.body.classList.remove(
                    "menu-open"
                );

            }

        }
    );


    /* =====================================
       CLOSE MENU WHEN WINDOW GETS LARGER
    ====================================== */

    window.addEventListener(
        "resize",
        () => {

            if (window.innerWidth > 800) {

                mobileNavigation.classList.remove(
                    "active"
                );

                menuButton.classList.remove(
                    "active"
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuButton.setAttribute(
                    "aria-label",
                    "Open menu"
                );

                document.body.classList.remove(
                    "menu-open"
                );

            }

        }
    );


    /* =====================================
       CLOSE MENU WITH ESC KEY
    ====================================== */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape" &&
                mobileNavigation.classList.contains(
                    "active"
                )
            ) {

                mobileNavigation.classList.remove(
                    "active"
                );

                menuButton.classList.remove(
                    "active"
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuButton.setAttribute(
                    "aria-label",
                    "Open menu"
                );

                document.body.classList.remove(
                    "menu-open"
                );

            }

        }
    );

}

/* =====================================================
   SEARCH
===================================================== */

searchInput.addEventListener(
    "input",
    function() {

        const text =
            this.value
                .toLowerCase()
                .trim();


        const filtered =
            products.filter(product =>

                product.name
                    .toLowerCase()
                    .includes(text)

                ||

                product.category
                    .toLowerCase()
                    .includes(text)

            );


        displayProducts(filtered);

    }
);