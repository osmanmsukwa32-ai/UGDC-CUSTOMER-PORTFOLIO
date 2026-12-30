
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

    const phone = "265XXXXXXXXX";

    const message =
        "Hello UGDC! I am interested in ordering a " +
        websiteName +
        ". Please provide more information and pricing.";

    const url =
        "https://wa.me/" +
        phone +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");

}


/* 4. WEBSITE INITIALIZATION */

console.log("UGDC Portfolio Loaded Successfully!");
