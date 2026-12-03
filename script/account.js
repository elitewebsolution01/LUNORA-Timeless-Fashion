/* =========================================================
   NOVIXA CREATE ACCOUNT JAVASCRIPT
========================================================= */


/* =========================================================
   1. GET ELEMENTS
========================================================= */


const accountForm =
    document.getElementById(
        "account-form"
    );


const fullNameInput =
    document.getElementById(
        "full-name"
    );


const emailInput =
    document.getElementById(
        "email"
    );


const phoneInput =
    document.getElementById(
        "phone"
    );


const passwordInput =
    document.getElementById(
        "password"
    );


const confirmPasswordInput =
    document.getElementById(
        "confirm-password"
    );


const termsInput =
    document.getElementById(
        "terms"
    );


const errorMessage =
    document.getElementById(
        "error-message"
    );


const successMessage =
    document.getElementById(
        "success-message"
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
       Get the same cart used by
       Shop → Product → Cart → Checkout.
    */

    const cart =
        JSON.parse(
            localStorage.getItem(
                "novixaCart"
            )
        ) || [];



    /*
       Calculate total quantity.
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


/*
   Get all Show buttons.
*/

const passwordButtons =
    document.querySelectorAll(
        ".show-password"
    );



passwordButtons.forEach(
    button => {


        button.addEventListener(
            "click",
            () => {


                /*
                   Find the input connected
                   to this button.
                */

                const targetId =
                    button.dataset.target;


                const input =
                    document.getElementById(
                        targetId
                    );



                /*
                   Change password to text
                   or text back to password.
                */

                if (
                    input.type === "password"
                ) {

                    input.type = "text";

                    button.textContent =
                        "Hide";

                } else {

                    input.type = "password";

                    button.textContent =
                        "Show";

                }

            }
        );

    }
);



/* =========================================================
   4. CREATE ACCOUNT
========================================================= */


accountForm.addEventListener(
    "submit",
    event => {


        /*
           Stop page refresh.
        */

        event.preventDefault();



        /*
           Clear previous messages.
        */

        errorMessage.textContent = "";

        successMessage.textContent = "";



        /* ================================================
           GET VALUES
        ================================================ */


        const fullName =
            fullNameInput.value.trim();


        const email =
            emailInput.value.trim().toLowerCase();


        const phone =
            phoneInput.value.trim();


        const password =
            passwordInput.value;


        const confirmPassword =
            confirmPasswordInput.value;



        /* ================================================
           CHECK PASSWORD LENGTH
        ================================================ */


        if (
            password.length < 8
        ) {

            errorMessage.textContent =
                "Password must contain at least 8 characters.";

            return;

        }



        /* ================================================
           CHECK PASSWORD MATCH
        ================================================ */


        if (
            password !== confirmPassword
        ) {

            errorMessage.textContent =
                "Passwords do not match.";

            return;

        }



        /* ================================================
           CHECK TERMS
        ================================================ */


        if (
            !termsInput.checked
        ) {

            errorMessage.textContent =
                "Please agree to the Terms & Conditions.";

            return;

        }



        /* ================================================
           GET EXISTING ACCOUNTS
        ================================================ */


        let accounts =
            JSON.parse(
                localStorage.getItem(
                    "novixaAccounts"
                )
            ) || [];



        /* ================================================
           CHECK IF EMAIL ALREADY EXISTS
        ================================================ */


        const existingAccount =
            accounts.find(
                account =>
                    account.email === email
            );


        if (existingAccount) {

            errorMessage.textContent =
                "An account with this email already exists.";

            return;

        }



        /* ================================================
           CREATE NEW ACCOUNT
        ================================================ */


        const newAccount = {


            id:
                Date.now(),


            fullName:
                fullName,


            email:
                email,


            phone:
                phone,


            /*
               IMPORTANT:

               This is only a frontend learning
               project.

               Never store real passwords
               like this in a production website.
            */

            password:
                password,


            createdAt:
                new Date().toISOString()

        };



        /* ================================================
           SAVE ACCOUNT
        ================================================ */


        accounts.push(
            newAccount
        );


        localStorage.setItem(

            "novixaAccounts",

            JSON.stringify(accounts)

        );



        /* ================================================
           SAVE CURRENT USER
        ================================================ */


        localStorage.setItem(

            "novixaCurrentUser",

            JSON.stringify(
                newAccount
            )

        );



        /* ================================================
           SUCCESS MESSAGE
        ================================================ */


        successMessage.textContent =
            "Account created successfully!";



        /* ================================================
           RESET FORM
        ================================================ */


        accountForm.reset();



        /*
           Wait for a moment,
           then go to the shop.
        */

        setTimeout(
            () => {

                window.location.href =
                    "login.html";

            },
            1200
        );

    }
);

