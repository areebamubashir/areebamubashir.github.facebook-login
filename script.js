// Login Form

document.getElementById("loginForm")?.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Login form submitted successfully!");

});


// Sign Up Form

document.getElementById("signupForm")?.addEventListener("submit", function(event) {

    event.preventDefault();

    let password = document.getElementById("newPassword").value;

    if (password.length < 6) {

        alert("Password must be at least 6 characters!");

    }

    else {

        alert("Sign Up form submitted successfully!");

    }

});