
/* =========================================================
   1. GET CURRENT USER
========================================================= */


/*
   When the customer logged in, our login.js saved
   their information as "novixaCurrentUser".

   We get that information here.
*/

const currentUser =
    JSON.parse(
        localStorage.getItem(
            "novixaCurrentUser"
        )
    );



/* =========================================================
   2. CHECK IF USER IS LOGGED IN
========================================================= */


/*
   If there is no current user,
   send the person to the login page.
*/

if (!currentUser) {

    window.location.href =
        "login.html";

}

/* =====================================================
   MY ORDERS — SHOW ALL ORDERS
===================================================== */

const ordersContainer =
    document.getElementById("orders-container");


// Get ALL orders saved from Checkout
const orders =
    JSON.parse(
        localStorage.getItem("novixaOrders")
    ) || [];


// If there are no orders
if (orders.length === 0) {

    ordersContainer.innerHTML = `

        <div class="empty-orders">

            <div>📦</div>

            <h3>No Orders Yet</h3>

            <p>
                Your orders will appear here
                after you make a purchase.
            </p>

            <a href="shop.html">
                Start Shopping
            </a>

        </div>

    `;

}


// If there are orders
else {

    // Clear "No Orders Yet"
    ordersContainer.innerHTML = "";


    // Show newest order first
    const allOrders =
        [...orders].reverse();


    allOrders.forEach(order => {

        // Calculate total price
        const total =
            order.items.reduce(
                (sum, item) => {

                    return sum +
                        Number(item.price) *
                        Number(item.quantity);

                },
                0
            );


        // Create order box
        const orderCard =
            document.createElement("div");

        orderCard.className =
            "order-card";


        orderCard.innerHTML = `

            <div class="order-top">

                <strong>
                    #${order.orderNumber}
                </strong>

                <span>
                    ${new Date(order.date)
                        .toLocaleDateString()}
                </span>

            </div>


            <div class="order-products">

                ${order.items.map(item => `

                    <div class="order-product">

                        <span>
                            ${item.name}
                        </span>

                        <span>
                            × ${item.quantity}
                        </span>

                    </div>

                `).join("")}

            </div>


            <div class="order-bottom">

                <span>
                    Total
                </span>

                <strong>
                    ₦${total.toLocaleString()}
                </strong>

            </div>

        `;


        ordersContainer.appendChild(
            orderCard
        );

    });

}






/* =========================================================
   3. GET HTML ELEMENTS
========================================================= */


const fullName =
    document.getElementById(
        "full-name"
    );


const email =
    document.getElementById(
        "email"
    );


const phone =
    document.getElementById(
        "phone"
    );


const createdDate =
    document.getElementById(
        "created-date"
    );


const sidebarName =
    document.getElementById(
        "sidebar-name"
    );


const sidebarEmail =
    document.getElementById(
        "sidebar-email"
    );


const profileAvatar =
    document.getElementById(
        "profile-avatar"
    );


const welcomeMessage =
    document.getElementById(
        "welcome-message"
    );


const settingsEmail =
    document.getElementById(
        "settings-email"
    );


const cartCount =
    document.getElementById(
        "cart-count"
    );


const logoutButton =
    document.getElementById(
        "logout-button"
    );



/* =========================================================
   4. DISPLAY USER INFORMATION
========================================================= */


/*
   Show full name.
*/

fullName.textContent =
    currentUser.fullName;


/*
   Show email.
*/

email.textContent =
    currentUser.email;


/*
   Show phone.
*/

phone.textContent =
    currentUser.phone;


/*
   Show email in sidebar.
*/

sidebarEmail.textContent =
    currentUser.email;


/*
   Show name in sidebar.
*/

sidebarName.textContent =
    currentUser.fullName;


/*
   Show welcome message.
*/

welcomeMessage.textContent =
    `Welcome back, ${currentUser.fullName}.`;



/* =========================================================
   5. CREATE PROFILE AVATAR
========================================================= */


/*
   Take the first letter of the customer's name.
*/

profileAvatar.textContent =
    currentUser.fullName
        .charAt(0)
        .toUpperCase();



/* =========================================================
   6. DISPLAY ACCOUNT CREATION DATE
========================================================= */


if (currentUser.createdAt) {


    const date =
        new Date(
            currentUser.createdAt
        );


    createdDate.textContent =
        date.toLocaleDateString(
            "en-NG",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );
}



/* =========================================================
   7. SETTINGS EMAIL
========================================================= */


settingsEmail.textContent =
    currentUser.email;



/* =========================================================
   8. UPDATE CART COUNT
========================================================= */


const cart =
    JSON.parse(
        localStorage.getItem(
            "novixaCart"
        )
    ) || [];


const totalCartItems =
    cart.reduce(
        (total, item) => {

            return total +
                item.quantity;

        },
        0
    );


cartCount.textContent =
    totalCartItems;



/* =========================================================
   9. ACCOUNT MENU
========================================================= */


/*
   Get all menu buttons.
*/

const menuItems =
    document.querySelectorAll(
        ".menu-item[data-section]"
    );


/*
   Get all account sections.
*/

const sections =
    document.querySelectorAll(
        ".account-section"
    );



menuItems.forEach(
    menuItem => {


        menuItem.addEventListener(
            "click",
            () => {


                /*
                   Get the section this button
                   should open.
                */

                const sectionId =
                    menuItem.dataset.section;



                /* ==========================================
                   REMOVE ACTIVE CLASS
                =========================================== */

                menuItems.forEach(
                    item => {

                        item.classList.remove(
                            "active"
                        );

                    }
                );


                sections.forEach(
                    section => {

                        section.classList.remove(
                            "active-section"
                        );

                    }
                );



                /* ==========================================
                   ACTIVATE SELECTED MENU
                =========================================== */

                menuItem.classList.add(
                    "active"
                );


                document
                    .getElementById(
                        sectionId
                    )
                    .classList.add(
                        "active-section"
                    );

            }
        );

    }
);



/* =========================================================
   10. LOGOUT
========================================================= */


logoutButton.addEventListener(
    "click",
    () => {


        /*
           Ask customer for confirmation.
        */

        const confirmLogout =
            confirm(
                "Are you sure you want to logout?"
            );


        if (!confirmLogout) {

            return;

        }



        /*
           Remove the currently logged-in user.
        */

        localStorage.removeItem(
            "novixaCurrentUser"
        );



        /*
           Send customer back to login.
        */

        window.location.href =
            "login.html";

    }
);

