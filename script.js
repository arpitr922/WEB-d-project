// Function to validate the login form
function validateMyForm() {
    
    // Get values from HTML
    var email = document.getElementById("userEmail").value;
    var pass = document.getElementById("userPass").value;

    // Check if email is empty
    if (email == "") {
        alert("Please enter your Email ID.");
        return false; // Stop submission
    }

    // Simple check for @ symbol
    if (email.indexOf("@") == -1) {
        alert("Invalid Email! It must contain '@' symbol.");
        return false;
    }

    // Check password length
    if (pass.length < 5) {
        alert("Password is too short. It must be at least 5 characters.");
        return false;
    }

    // If everything is okay
    alert("Login Successful!");
    return true;
}