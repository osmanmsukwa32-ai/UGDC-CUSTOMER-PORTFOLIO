
/* =====================================
   UGDC CUSTOMER PORTFOLIO
   JAVASCRIPT ENGINE
===================================== */


/* 1. MOBILE MENU */

function toggleMenu() {

    const navbar = document.getElementById("navbar");

    navbar.classList.toggle("active");

}


/* 2. CLOSE MENU AFTER CLICKING LINK */

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        const navbar = document.getElementById("navbar");

        navbar.classList.remove("active");

    });

});


/* 3. CUSTOMER WEBSITE ORDER SYSTEM */

function orderWebsite(websiteName) {

    const phone = "2658904030557";

    const message =
`HELLO UGDC!

I am interested in ordering:

Website: ${websiteName}

Please provide more information about:
- Website design
- Features
- Pricing
- Development time

Thank you.
`;

    const url =
        "https://wa.me/" +
        phone +
        "?text=" +
        encodeURIComponent(message);

    if (phone === "265XXXXXXXXX") {

        alert("Please configure the UGDC WhatsApp number in script.js.");

        return;

    }

    window.open(url, "_blank");

}


/* 4. WEBSITE INITIALIZATION */

document.addEventListener("DOMContentLoaded", function() {

    console.log("UGDC Portfolio Loaded Successfully!");

    console.log("10 Website Projects Available.");

});
