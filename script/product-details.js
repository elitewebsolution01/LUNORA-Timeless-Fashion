/* =====================================================
   NOVIXA PRODUCT DETAILS
===================================================== */


/* =====================================================
   GET HTML ELEMENTS
===================================================== */
const menuButton = 
    document.querySelector("#menuButton");

const detailsContainer =
    document.getElementById(
        "product-details"
    );


const breadcrumbProduct =
    document.getElementById(
        "breadcrumb-product"
    );


const cartCount =
    document.getElementById(
        "cart-count"
    );

const productGrid =
    document.getElementById("product-grid");

const searchInput =
    document.getElementById("search-input");

const sortProducts =
    document.getElementById("sort-products");

const resultCount =
    document.getElementById("result-count");


const priceRange =
    document.getElementById("price-range");

const priceValue =
    document.getElementById("price-value");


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
   GET CART
===================================================== */

let cart =
    JSON.parse(
        localStorage.getItem(
            "novixaCart"
        )
    ) || [];



/* =====================================================
   UPDATE CART NUMBER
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
   GET PRODUCT ID FROM URL
===================================================== */

/*
   Shop sends us:

   product-details.html?id=1

   We get the "1" here.
*/

const urlParams =
    new URLSearchParams(
        window.location.search
    );


const productId =
    Number(
        urlParams.get("id")
    );



/* =====================================================
   FIND PRODUCT
===================================================== */

const product =
    products.find(
        item =>
            Number(item.id) ===
            productId
    );



/* =====================================================
   PRODUCT NOT FOUND
===================================================== */

if (!product) {

    detailsContainer.innerHTML = `

        <div style="
            grid-column: 1 / -1;
            text-align: center;
            padding: 100px 20px;
        ">

            <h2>
                Product Not Found
            </h2>

            <p style="
                color: #777;
                margin: 10px 0 20px;
            ">
                This product does not exist.
            </p>

            <a
                href="shop.html"
                style="
                    display: inline-block;
                    padding: 12px 20px;
                    background: #111;
                    color: white;
                    font-size: 11px;
                "
            >
                Back to Shop
            </a>

        </div>

    `;

}



/* =====================================================
   PRODUCT EXISTS
===================================================== */

else {


    /* PAGE TITLE */

    document.title =
        `${product.name} | Novixa`;


    breadcrumbProduct.textContent =
        product.name;



    /* =================================================
       DISPLAY PRODUCT
    ================================================== */

    detailsContainer.innerHTML = `

        <!-- PRODUCT IMAGE -->

        <div class="main-image">

            ${
                product.badge
                    ? `
                        <span class="details-badge">
                            ${product.badge}
                        </span>
                      `
                    : ""
            }


            <img
                src="${product.image}"
                alt="${product.name}"
            >

        </div>



        <!-- PRODUCT INFORMATION -->

        <div class="product-information">


            <p class="product-category">
                ${product.category}
            </p>


            <h1 class="product-name">
                ${product.name}
            </h1>


            <div class="product-rating">

                ★★★★★

                <span>
                    ${product.reviews} Reviews
                </span>

            </div>


            <div>

                <span class="details-price">
                    ₦${Number(product.price).toLocaleString()}
                </span>


                <span class="details-old-price">
                    ₦${Number(product.oldPrice).toLocaleString()}
                </span>

            </div>


            <p class="description">
                ${product.description}
            </p>



            <!-- SIZE -->

            ${
                product.sizes.length
                    ? `

                        <span class="option-title">
                            Size
                        </span>

                        <div
                            class="option-buttons"
                            id="size-options"
                        >

                            ${product.sizes.map(
                                (size, index) => `

                                    <button
                                        class="${
                                            index === 0
                                                ? "selected"
                                                : ""
                                        }"
                                    >
                                        ${size}
                                    </button>

                            `).join("")}

                        </div>

                      `
                    : ""
            }



            <!-- COLOR -->

            ${
                product.colors.length
                    ? `

                        <span class="option-title">
                            Color
                        </span>

                        <div
                            class="option-buttons"
                            id="color-options"
                        >

                            ${product.colors.map(
                                (color, index) => `

                                    <button
                                        class="${
                                            index === 0
                                                ? "selected"
                                                : ""
                                        }"
                                    >
                                        ${color}
                                    </button>

                            `).join("")}

                        </div>

                      `
                    : ""
            }



            <!-- QUANTITY + ADD CART -->

            <div class="quantity-row">


                <div class="quantity-control">

                    <button
                        id="minus"
                    >
                        −
                    </button>


                    <span id="quantity">
                        1
                    </span>


                    <button
                        id="plus"
                    >
                        +
                    </button>

                </div>


                <button
                    class="add-cart"
                    id="add-cart"
                >
                    ADD TO CART
                </button>

            </div>



            <!-- BUY NOW -->

            <button
                class="buy-now"
                id="buy-now"
            >
                BUY NOW
            </button>



            <!-- FEATURES -->

            <div class="features">


                <div class="feature">

                    <div class="feature-icon">
                        🚚
                    </div>

                    <div>

                        <h4>
                            Fast Delivery
                        </h4>

                        <p>
                            Fast and reliable delivery.
                        </p>

                    </div>

                </div>


                <div class="feature">

                    <div class="feature-icon">
                        ↩
                    </div>

                    <div>

                        <h4>
                            Easy Returns
                        </h4>

                        <p>
                            Simple return process.
                        </p>

                    </div>

                </div>


                <div class="feature">

                    <div class="feature-icon">
                        🔒
                    </div>

                    <div>

                        <h4>
                            Secure Payment
                        </h4>

                        <p>
                            Your payment is protected.
                        </p>

                    </div>

                </div>


            </div>


        </div>

    `;



    /* =================================================
       QUANTITY
    ================================================== */

    let quantity = 1;


    const quantityDisplay =
        document.getElementById(
            "quantity"
        );


    document
        .getElementById("minus")
        .addEventListener(
            "click",
            function() {

                if (quantity > 1) {

                    quantity--;

                    quantityDisplay
                        .textContent =
                        quantity;

                }

            }
        );


    document
        .getElementById("plus")
        .addEventListener(
            "click",
            function() {

                quantity++;

                quantityDisplay
                    .textContent =
                    quantity;

            }
        );



    /* =================================================
       SIZE SELECTION
    ================================================== */

    document
        .querySelectorAll(
            "#size-options button"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                function() {

                    document
                        .querySelectorAll(
                            "#size-options button"
                        )
                        .forEach(
                            btn =>
                                btn.classList
                                    .remove(
                                        "selected"
                                    )
                        );


                    this.classList.add(
                        "selected"
                    );

                }
            );

        });



    /* =================================================
       COLOR SELECTION
    ================================================== */

    document
        .querySelectorAll(
            "#color-options button"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                function() {

                    document
                        .querySelectorAll(
                            "#color-options button"
                        )
                        .forEach(
                            btn =>
                                btn.classList
                                    .remove(
                                        "selected"
                                    )
                        );


                    this.classList.add(
                        "selected"
                    );

                }
            );

        });



    /* =================================================
       ADD TO CART
    ================================================== */

    document
        .getElementById("add-cart")
        .addEventListener(
            "click",
            function() {


                /* Check if product
                   already exists */

                const existing =
                    cart.find(
                        item =>
                            Number(item.id) ===
                            Number(product.id)
                    );


                if (existing) {

                    existing.quantity +=
                        quantity;

                }

                else {

                    cart.push({

                        id:
                            product.id,

                        name:
                            product.name,

                        price:
                            product.price,

                        image:
                            product.image,

                        quantity:
                            quantity

                    });

                }


                /* Save */

                localStorage.setItem(

                    "novixaCart",

                    JSON.stringify(cart)

                );


                /* Update icon */

                updateCartCount();


                /* Message */

                alert(
                    `${product.name} added to cart!`
                );

            }
        );



    /* =================================================
       BUY NOW
    ================================================== */

    document
        .getElementById("buy-now")
        .addEventListener(
            "click",
            function() {


                const existing =
                    cart.find(
                        item =>
                            Number(item.id) ===
                            Number(product.id)
                    );


                if (existing) {

                    existing.quantity +=
                        quantity;

                }

                else {

                    cart.push({

                        id:
                            product.id,

                        name:
                            product.name,

                        price:
                            product.price,

                        image:
                            product.image,

                        quantity:
                            quantity

                    });

                }


                localStorage.setItem(

                    "novixaCart",

                    JSON.stringify(cart)

                );


                window.location.href =
                    "cart.html";

            }
        );

}


// SHOP ///////////////////////////////

/* =====================================================
   NOVIXA SHOP JS
===================================================== */


/* =====================================================
   GET ELEMENTS
===================================================== */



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

