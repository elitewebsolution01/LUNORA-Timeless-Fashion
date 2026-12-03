/* =====================================================
   NOVIXA SHOP JS
===================================================== */


/* =====================================================
   GET ELEMENTS
===================================================== */
const menuButton = 
    document.querySelector("#menuButton");

const productGrid =
    document.getElementById("product-grid");

const searchInput =
    document.getElementById("search-input");

const sortProducts =
    document.getElementById("sort-products");

const resultCount =
    document.getElementById("result-count");

const cartCount =
    document.getElementById("cart-count");

const priceRange =
    document.getElementById("price-range");

const priceValue =
    document.getElementById("price-value");

//const filterButtons =
    //document.querySelectorAll(".filter-btn");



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
   CART
===================================================== */

let cart =
    JSON.parse(
        localStorage.getItem("novixaCart")
    ) || [];



/* =====================================================
   CART COUNT
===================================================== */

function updateCartCount() {

    const total =
        cart.reduce(
            (sum, item) =>
                sum +
                Number(item.quantity || 1),
            0
        );


    cartCount.textContent =
        total;

}


updateCartCount();



/* =====================================================
   FORMAT PRICE
===================================================== */

function formatPrice(price) {

    return "₦" +
        Number(price).toLocaleString();

}



/* =====================================================
   DISPLAY PRODUCTS
===================================================== */

function displayProducts(list) {

    productGrid.innerHTML = "";


    resultCount.textContent =
        `Showing ${list.length} products`;

        
    if (list.length === 0) {

        productGrid.innerHTML = `

            <div class="no-products">

                <h3>
                    Product not found
                </h3>

                <p>
                    Try another search.
                </p>

            </div>

        `;

        return;

    }


    list.forEach(product => {


        const card =
            document.createElement("article");


        card.className =
            "product-card";


        card.dataset.id =
            product.id;


        card.innerHTML = `

            <div class="product-image">

                ${
                    product.badge
                        ? `
                            <span class="product-badge">
                                ${product.badge}
                            </span>
                          `
                        : ""
                }


                <button
                    class="wishlist"
                    type="button"
                >
                    ♡
                </button>


                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

            </div>


            <div class="product-info">

                <h3>
                    ${product.name}
                </h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <div>

                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>


                    <span class="old-price">
                        ${formatPrice(product.oldPrice)}
                    </span>

                </div>


                <div class="product-rating">

                    ★★★★★

                    <span>
                        (${product.reviews})
                    </span>

                </div>

                <button
                    class="add-cart"
                    onclick="addToCart(${product.id})"
                >
                    <i class="fa-solid fa-cart-plus"></i>
                    View the Product
                </button>

            </div>

        `;


        productGrid.appendChild(card);

    });

}


displayProducts(products);



/* =====================================================
   CLICK PRODUCT
===================================================== */

productGrid.addEventListener(
    "click",
    function(event) {


        /* Don't open product page
           when wishlist is clicked */

        if (
            event.target.closest(".wishlist")
        ) {

            event.stopPropagation();

            const button =
                event.target.closest(
                    ".wishlist"
                );


            button.textContent =
                button.textContent === "♡"
                    ? "♥"
                    : "♡";

            return;

            

        }


        /* Get product card */

        const card =
            event.target.closest(
                ".product-card"
            );


        if (!card) {

            return;

        }


        /* Get product ID */

        const id =
            Number(card.dataset.id);


        /*
           IMPORTANT:
           Send the exact product ID
           to Product Details.
        */

        window.location.href =
            `product-details.html?id=${id}`;

    }
);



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


/* =====================================================
   SORT
===================================================== */

sortProducts.addEventListener(
    "change",
    function() {

        let sorted =
            [...products];


        if (this.value === "low") {

            sorted.sort(
                (a, b) =>
                    a.price - b.price
            );

        }


        if (this.value === "high") {

            sorted.sort(
                (a, b) =>
                    b.price - a.price
            );

        }


        if (this.value === "new") {

            sorted.reverse();

        }


        displayProducts(sorted);

    }
);



/* =====================================================
   CATEGORY FILTER
===================================================== */

document
    .querySelectorAll(".category-filter")
    .forEach(input => {


        input.addEventListener(
            "change",
            function() {


                const selected =
                    [
                        ...document.querySelectorAll(
                            ".category-filter:checked"
                        )
                    ]
                    .map(
                        item =>
                            item.value
                    );


                if (
                    selected.includes("All") ||
                    selected.length === 0
                ) {

                    displayProducts(
                        products
                    );

                    return;

                }


                const filtered =
                    products.filter(
                        product =>
                            selected.includes(
                                product.category
                            )
                    );


                displayProducts(
                    filtered
                );

            }
        );

    });



/* =====================================================
   PRICE FILTER
===================================================== */

priceRange.addEventListener(
    "input",
    function() {

        priceValue.textContent =
            formatPrice(this.value);

    }
);


priceRange.addEventListener(
    "change",
    function() {

        const maximum =
            Number(this.value);


        const filtered =
            products.filter(
                product =>
                    product.price <=
                    maximum
            );


        displayProducts(
            filtered
        );

    }
);