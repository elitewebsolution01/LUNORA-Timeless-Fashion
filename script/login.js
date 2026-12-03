
/* =========================================================
   1. GET HTML ELEMENTS
========================================================= */


const loginForm =
    document.getElementById(
        "login-form"
    );


const emailInput =
    document.getElementById(
        "email"
    );


const passwordInput =
    document.getElementById(
        "password"
    );


const showPassword =
    document.getElementById(
        "show-password"
    );


const errorMessage =
    document.getElementById(
        "error-message"
    );


const cartCount =
    document.getElementById(
        "cart-count"
    );



/* =========================================================
   2. UPDATE CART COUNT
========================================================= */


function updateCartCount() {


    /*
       Get the same cart used throughout
       the Novixa website.
    */

    const cart =
        JSON.parse(
            localStorage.getItem(
                "novixaCart"
            )
        ) || [];



    /*
       Calculate total products.
    */

    const totalItems =
        cart.reduce(
            (total, item) => {

                return total +
                    item.quantity;

            },
            0
        );



    /*
       Show number beside cart.
    */

    cartCount.textContent =
        totalItems;

}


updateCartCount();



/* =========================================================
   3. SHOW / HIDE PASSWORD
========================================================= */


showPassword.addEventListener(
    "click",
    () => {


        /*
           If password is hidden,
           show it.
        */

        if (
            passwordInput.type === "password"
        ) {

            passwordInput.type =
                "text";

            showPassword.textContent =
                "Hide";

        }


        /*
           Otherwise hide it again.
        */

        else {

            passwordInput.type =
                "password";

            showPassword.textContent =
                "Show";

        }

    }
);



/* =========================================================
   4. LOGIN FORM
========================================================= */


loginForm.addEventListener(
    "submit",
    event => {


        /*
           Stop page refresh.
        */

        event.preventDefault();



        /*
           Clear previous error.
        */

        errorMessage.textContent =
            "";



        /* ================================================
           GET USER INPUT
        ================================================ */


        const email =
            emailInput.value
                .trim()
                .toLowerCase();


        const password =
            passwordInput.value;



        /* ================================================
           GET SAVED ACCOUNTS
        ================================================ */


        const accounts =
            JSON.parse(
                localStorage.getItem(
                    "novixaAccounts"
                )
            ) || [];



        /* ================================================
           FIND ACCOUNT
        ================================================ */


        const account =
            accounts.find(
                user =>

                    user.email === email

                    &&
                    
                    user.password === password
            );



        /* ================================================
           CHECK ACCOUNT
        ================================================ */


        if (!account) {


            errorMessage.textContent =
                "Incorrect email or password.";


            return;

        }



        /* ================================================
           SAVE CURRENT USER
        ================================================ */


        localStorage.setItem(

            "novixaCurrentUser",

            JSON.stringify(
                account
            )

        );



        /* ================================================
           SUCCESS
        ================================================ */


        alert(
            `Welcome back, ${account.fullName}!`
        );



        /* ================================================
           GO TO account profile
        ================================================ */


        window.location.href =
            "account-profile.html";
    }
);
