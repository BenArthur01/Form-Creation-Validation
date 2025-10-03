// Wrapping the entire script in an event listener 
document.addEventListener("DOMContentLoaded", () => {
    // All your code goes here
});


// Form & Feedback Division selection 
const form = document.getElementById("registration-form");
const feebackDiv = document.getElementById("form-feedbavk");


// Form submission Event listener
// Prevent the form from submitting so you can validate first
form.addEventListener("submit", function(event) {
    event.preventDefault(); // stops the form from refreshing the page
});


// Input Retrieval and Trimming
// Using .value.trim() to get rid of extra spaces
const username = document.getElementById("username").value.trim();
const email = document.getElementById("email").value.trim();
const password = document.getElementById("password").value.trim();


// Validation logic
// Creating a list of error messages and a flag to track if everything is valid
// Initialize validation variables
let isValid = true;
let messages = [];

// username validation
if (username.length < 3) {
    isValid = false;
    messages.push("username must be at least 3 characters.");
}

// email validation
if (!email.includes("@") || !email.includes('.')) {
    isValid = false;
    messages.push("email must includes '@' and '.'");
}

// password validation
if (password.length < 8) {
    isValid = false;
    messages.push("password must be at least 8 characters.");
}

// Feedback Display logic
// display success or error messages in the feedback <div>
feebackDiv.style.display = "block";

if (isValid) {
    feebackDiv.textContent = "Registration successful!";
    feebackDiv.style.color = "#28a745"; // Green
} else {
    feebackDiv.innerHTML = messages.join("<br>");
    feebackDiv.style.color = "#dc3545"; // Red 
}