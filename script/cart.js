/* =========================================================
   NOVIXA CART JAVASCRIPT
========================================================= */


/* =========================================================
   1. GET HTML ELEMENTS
========================================================= */

const menuButton = 
    document.querySelector("#menuButton");

const cartItemsContainer =
    document.getElementById(
        "cart-items"
    );


const cartCount =
    document.getElementById(
        "cart-count"
    );


const itemsCount =
    document.getElementById(
        "items-count"
    );


const subtotalElement =
    document.getElementById(
        "subtotal"
    );


const totalElement =
    document.getElementById(
        "total"
    );


const checkoutButton =
    document.getElementById(
        "checkout-button"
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

/* =========================================================
   2. DELIVERY FEE
========================================================= */


/*
   For now, we are using a fixed delivery fee
   of ₦3,000.

   Later, we can make delivery depend on
   the customer's location.
*/


const deliveryFee = 3000;



/* =========================================================
   3. GET CART FROM LOCAL STORAGE
========================================================= */


/*
   Product Details saved the cart as:

   "novixaCart"

   Here we get it back.

   If there is no cart,
   we create an empty array.
*/


let cart =
    JSON.parse(
        localStorage.getItem(
            "novixaCart"
        )
    ) || [];



/* =========================================================
   4. FORMAT MONEY
========================================================= */


/*
   Example:

   15000

   becomes:

   ₦15,000
*/


function formatPrice(price) {

    return new Intl.NumberFormat(
        "en-NG",
        {

            style: "currency",

            currency: "NGN",

            maximumFractionDigits: 0

        }
    ).format(price);

}



/* =========================================================
   5. SAVE CART
========================================================= */


/*
   Whenever we change the cart,
   we use this function to save it.
*/


function saveCart() {

    localStorage.setItem(

        "novixaCart",

        JSON.stringify(cart)

    );

}



/* =========================================================
   6. UPDATE CART COUNT
========================================================= */


/*
   This updates:

   🛒 0

   🛒 1

   🛒 2

   etc.
*/


function updateCartCount() {


    const totalItems =
        cart.reduce(
            (total, item) => {

                return total +
                    item.quantity;

            },
            0
        );


    cartCount.textContent =
        totalItems;


    itemsCount.textContent =
        `${totalItems} ${
            totalItems === 1
                ? "Item"
                : "Items"
        }`;

}



/* =========================================================
   7. DISPLAY CART
========================================================= */


function displayCart() {


    /*
       Clear the cart container first.
    */

    cartItemsContainer.innerHTML = "";



    /* =====================================================
       CHECK IF CART IS EMPTY
    ===================================================== */


    if (cart.length === 0) {


        /*
           Show empty cart message.
        */


        cartItemsContainer.innerHTML = `

            <div class="empty-cart">

                <div class="empty-cart-icon">
                    🛒
                </div>


                <h2>
                    Your Cart Is Empty
                </h2>


                <p>
                    You haven't added any products yet.
                </p>


                <a
                    href="shop.html"
                    class="shop-button"
                >
                    Start Shopping
                </a>

            </div>

        `;


        /*
           Update totals to zero.
        */

        subtotalElement.textContent =
            formatPrice(0);


        totalElement.textContent =
            formatPrice(0);


        return;

    }



    /* =====================================================
       CREATE CART ITEMS
    ===================================================== */


    cart.forEach(
        (item, index) => {


            /*
               Calculate total price
               for this particular product.
            */


            const itemTotal =
                item.price *
                item.quantity;



            /*
               Create the cart item.
            */


            const cartItem =
                document.createElement(
                    "article"
                );


            cartItem.className =
                "cart-item";



            /* =================================================
               CART ITEM HTML
            ================================================= */


            cartItem.innerHTML = `

                <!-- PRODUCT IMAGE -->

                <div class="cart-item-image">

                    <img
                        src="${item.image}"
                        alt="${item.name}"
                    >

                </div>



                <!-- PRODUCT INFORMATION -->

                <div class="cart-item-info">

                    <p class="cart-item-category">

                        ${item.category}

                    </p>


                    <h3 class="cart-item-name">

                        ${item.name}

                    </h3>


                    <p class="cart-item-option">

                        Color:
                        ${item.color || "N/A"}

                    </p>


                    <p class="cart-item-option">

                        Size:
                        ${item.size || "N/A"}

                    </p>


                    <p class="cart-item-price">

                        ${formatPrice(item.price)}

                    </p>

                </div>



                <!-- CONTROLS -->

                <div class="cart-item-controls">


                    <!-- ITEM TOTAL -->

                    <strong class="item-total">

                        ${formatPrice(itemTotal)}

                    </strong>



                    <!-- QUANTITY -->

                    <div class="item-quantity">


                        <button
                            class="decrease"
                            type="button"
                        >
                            −
                        </button>


                        <span>

                            ${item.quantity}

                        </span>


                        <button
                            class="increase"
                            type="button"
                        >
                            +
                        </button>


                    </div>



                    <!-- REMOVE -->

                    <button
                        class="remove-item"
                        type="button"
                    >
                        Remove
                    </button>


                </div>

            `;



            /* =================================================
               DECREASE QUANTITY
            ================================================= */


            const decreaseButton =
                cartItem.querySelector(
                    ".decrease"
                );


            decreaseButton.addEventListener(
                "click",
                () => {


                    /*
                       Reduce quantity by 1.
                    */

                    if (
                        cart[index].quantity > 1
                    ) {

                        cart[index].quantity--;

                    }


                    /*
                       Save the updated cart.
                    */

                    saveCart();


                    /*
                       Redraw the cart.
                    */

                    displayCart();

                }
            );



            /* =================================================
               INCREASE QUANTITY
            ================================================= */


            const increaseButton =
                cartItem.querySelector(
                    ".increase"
                );


            increaseButton.addEventListener(
                "click",
                () => {


                    /*
                       Increase quantity by 1.
                    */

                    cart[index].quantity++;


                    /*
                       Save changes.
                    */

                    saveCart();


                    /*
                       Redraw cart.
                    */

                    displayCart();

                }
            );



            /* =================================================
               REMOVE PRODUCT
            ================================================= */


            const removeButton =
                cartItem.querySelector(
                    ".remove-item"
                );


            removeButton.addEventListener(
                "click",
                () => {


                    /*
                       Remove this product
                       from the cart array.
                    */

                    cart.splice(
                        index,
                        1
                    );


                    /*
                       Save the new cart.
                    */

                    saveCart();


                    /*
                       Display the updated cart.
                    */

                    displayCart();

                }
            );



            /*
               Put this product inside
               the cart container.
            */

            cartItemsContainer.appendChild(
                cartItem
            );

        }
    );



    /* =====================================================
       CALCULATE SUBTOTAL
    ===================================================== */


    const subtotal =
        cart.reduce(
            (total, item) => {


                return total +
                    (
                        item.price *
                        item.quantity
                    );


            },
            0
        );



    /* =====================================================
       CALCULATE TOTAL
    ===================================================== */


    const total =
        subtotal +
        deliveryFee;



    /* =====================================================
       SHOW SUBTOTAL
    ===================================================== */


    subtotalElement.textContent =
        formatPrice(
            subtotal
        );



    /* =====================================================
       SHOW TOTAL
    ===================================================== */


    totalElement.textContent =
        formatPrice(
            total
        );

}



/* =========================================================
   8. CHECKOUT BUTTON
========================================================= */


/*
   We haven't created the Checkout page yet.

   So for now, clicking this button simply
   tells us that Checkout will come later.
*/


checkoutButton.addEventListener(
    "click",
    () => {


        if (cart.length === 0) {

            alert(
                "Your cart is empty."
            );

            return;

        }


        
    }
);



/* =========================================================
   9. START CART PAGE
========================================================= */


/*
   Run these functions when the page opens.
*/


updateCartCount();

displayCart();

