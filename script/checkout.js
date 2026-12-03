/* =========================================================
   NOVIXA CHECKOUT JAVASCRIPT
========================================================= */


/* =========================================================
   1. GET HTML ELEMENTS
========================================================= */

const menuButton = 
    document.querySelector(
        "#menuButton"
    );

const checkoutItems =
    document.getElementById(
        "checkout-items"
    );


const cartCount =
    document.getElementById(
        "cart-count"
    );


const subtotalElement =
    document.getElementById(
        "subtotal"
    );


const deliveryElement =
    document.getElementById(
        "delivery"
    );


const totalElement =
    document.getElementById(
        "total"
    );


const checkoutForm =
    document.getElementById(
        "checkout-form"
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


const deliveryFee = 3000;



/* =========================================================
   3. GET CART
========================================================= */


/*
   This is the SAME cart used by:

   Product Details
          ↓
      novixaCart
          ↓
       Cart Page
          ↓
      Checkout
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
   5. UPDATE CART COUNT
========================================================= */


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

}



/* =========================================================
   6. DISPLAY ORDER
========================================================= */


function displayOrder() {


    /*
       Clear the container.
    */

    checkoutItems.innerHTML = "";



    /* =====================================================
       CHECK IF CART IS EMPTY
    ===================================================== */


    if (cart.length === 0) {


        checkoutItems.innerHTML = `

            <div class="empty-checkout">

                <p>
                    Your cart is empty.
                </p>

                <a href="shop.html">
                    Go To Shop
                </a>

            </div>

        `;


        subtotalElement.textContent =
            formatPrice(0);


        totalElement.textContent =
            formatPrice(0);


        return;

    }



    /* =====================================================
       DISPLAY EACH PRODUCT
    ===================================================== */


    cart.forEach(
        item => {


            /*
               Calculate product total.
            */

            const itemTotal =
                item.price *
                item.quantity;



            /*
               Create product element.
            */

            const element =
                document.createElement(
                    "div"
                );


            element.className =
                "checkout-item";



            element.innerHTML = `

                <!-- PRODUCT IMAGE -->

                <div class="checkout-item-image">

                    <img
                        src="${item.image}"
                        alt="${item.name}"
                    >

                </div>



                <!-- PRODUCT INFORMATION -->

                <div class="checkout-item-info">

                    <h3>
                        ${item.name}
                    </h3>


                    <p>
                        Color:
                        ${item.color || "N/A"}
                    </p>


                    <p>
                        Size:
                        ${item.size || "N/A"}
                    </p>


                    <p>
                        Quantity:
                        ${item.quantity}
                    </p>

                </div>



                <!-- PRODUCT TOTAL -->

                <strong class="checkout-item-price">

                    ${formatPrice(itemTotal)}

                </strong>

            `;



            checkoutItems.appendChild(
                element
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
       DISPLAY PRICES
    ===================================================== */


    subtotalElement.textContent =
        formatPrice(
            subtotal
        );


    deliveryElement.textContent =
        formatPrice(
            deliveryFee
        );


    totalElement.textContent =
        formatPrice(
            total
        );

}



/* =========================================================
   7. PLACE ORDER
========================================================= */


/*
   When the customer submits the form,
   this function runs.
*/


checkoutForm.addEventListener(
    "submit",
    event => {


        /*
           Prevent the browser from
           refreshing the page.
        */

        event.preventDefault();



        /* ================================================
           CHECK CART
        ================================================ */


        if (cart.length === 0) {


            alert(
                "Your cart is empty."
            );


            return;

        }



        /* ================================================
           GET CUSTOMER INFORMATION
        ================================================ */


        const fullName =
            document.getElementById(
                "full-name"
            ).value.trim();


        const phone =
            document.getElementById(
                "phone"
            ).value.trim();


        const email =
            document.getElementById(
                "email"
            ).value.trim();


        const state =
            document.getElementById(
                "state"
            ).value;


        const address =
            document.getElementById(
                "address"
            ).value.trim();


        const note =
            document.getElementById(
                "note"
            ).value.trim();



        /* ================================================
           GET PAYMENT METHOD
        ================================================ */


        const payment =
            document.querySelector(
                'input[name="payment"]:checked'
            ).value;



        /* ================================================
           CALCULATE ORDER TOTAL
        ================================================ */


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


        const total =
            subtotal +
            deliveryFee;



        /* ================================================
           CREATE ORDER OBJECT
        ================================================ */


        const order = {


            /*
               Unique order number.
            */

            orderNumber:
                "NVX-" +
                Date.now(),


            /*
               Customer information.
            */

            customer: {

                fullName: fullName,

                phone: phone,

                email: email,

                state: state,

                address: address,

                note: note

            },


            /*
               Payment selected.
            */

            paymentMethod:
                payment,


            /*
               Products purchased.
            */

            products:
                cart,


            /*
               Price information.
            */

            subtotal:
                subtotal,

            delivery:
                deliveryFee,

            total:
                total,


            /*
               Date and time.
            */

            date:
                new Date().toISOString()

        };



        /* ================================================
           SAVE ORDER
        ================================================ */


        localStorage.setItem(

            "novixaLastOrder",

            JSON.stringify(order)

        );



        /* ================================================
           SHOW SUCCESS MESSAGE
        ================================================ */


        alert(

            `Order placed successfully!\n\n` +

            `Order Number: ${order.orderNumber}\n\n` +

            `Thank you, ${fullName}!`

        );



        /* ================================================
           CLEAR CART
        ================================================ */


        /*
           The customer has successfully placed
           the order, so we empty the cart.
        */


        localStorage.removeItem(
            "novixaCart"
        );



        /* ================================================
           SEND CUSTOMER TO ORDER SUCCESS PAGE
        ================================================ */


        window.location.href =
            "order-success.html";

    }
);



/* =========================================================
   8. START CHECKOUT PAGE
========================================================= */


updateCartCount();

displayOrder();

