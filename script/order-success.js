/* =========================================
   GET THE LAST ORDER
========================================= */

const order =
    JSON.parse(
        localStorage.getItem(
            "novixaLastOrder"
        )
    );


/* =========================================
   CHECK IF ORDER EXISTS
========================================= */

if (!order) {

    window.location.href =
        "shop.html";

}


/* =========================================
   GET HTML ELEMENTS
========================================= */

const orderNumber =
    document.getElementById(
        "order-number"
    );


const customerName =
    document.getElementById(
        "customer-name"
    );


const customerEmail =
    document.getElementById(
        "customer-email"
    );


/* =========================================
   SHOW ORDER INFORMATION
========================================= */

orderNumber.textContent =
    "#" + order.orderNumber;


customerName.textContent =
    order.customer;


customerEmail.textContent =
    order.email;
    

