
// Display a welcome message in the browser console
console.log("Welcome to Priyadharshini's Portfolio!");

// Select all navigation links
const navLinks = document.querySelectorAll(".nav-links a");

// Add smooth navigation behavior
navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Navigation link clicked!");
    });
});
