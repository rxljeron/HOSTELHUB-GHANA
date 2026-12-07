const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("show");

    });

}
// LOGIN AND SIGNUP FORM SWITCHING

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

if (showSignup && showLogin && loginForm && signupForm) {

    showSignup.addEventListener("click", function(event) {
        event.preventDefault();

        loginForm.style.display = "none";
        signupForm.style.display = "flex";
    });

    showLogin.addEventListener("click", function(event) {
        event.preventDefault();

        signupForm.style.display = "none";
        loginForm.style.display = "flex";
    });

}
