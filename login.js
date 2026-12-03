var isSignup = false;

var authForm = document.getElementById("authForm");
var nameField = document.getElementById("nameField");
var formTitle = document.getElementById("formTitle");
var formSubtitle = document.getElementById("formSubtitle");
var formEyebrow = document.getElementById("formEyebrow");
var submitButton = document.getElementById("submitButton");
var switchPrompt = document.getElementById("switchPrompt");
var switchMode = document.getElementById("switchMode");
var loginOptions = document.getElementById("loginOptions");
var formMessage = document.getElementById("formMessage");

// Switch between Login and Create Account.
switchMode.addEventListener("click", function() {
    isSignup = !isSignup;
    authForm.reset();
    clearErrors();
    formMessage.innerText = "";

    if (isSignup) {
        nameField.hidden = false;
        loginOptions.hidden = true;
        formEyebrow.innerText = "JOIN THE BUTTERSCOTCH COMMUNITY";
        formTitle.innerText = "Create account";
        formSubtitle.innerText = "A few details and you're ready to go.";
        submitButton.innerHTML = 'Create account <span>→</span>';
        switchPrompt.innerText = "Already have an account?";
        switchMode.innerText = "Log in";
        document.getElementById("password").autocomplete = "new-password";
    } else {
        nameField.hidden = true;
        loginOptions.hidden = false;
        formEyebrow.innerText = "GOOD TO SEE YOU AGAIN";
        formTitle.innerText = "Welcome back!";
        formSubtitle.innerText = "Enter your details to continue.";
        submitButton.innerHTML = 'Log in <span>→</span>';
        switchPrompt.innerText = "Don't have an account?";
        switchMode.innerText = "Create account";
        document.getElementById("password").autocomplete = "current-password";
    }
});

// Show or hide the password.
document.getElementById("togglePassword").addEventListener("click", function() {
    var passwordInput = document.getElementById("password");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        this.innerText = "Hide";
    } else {
        passwordInput.type = "password";
        this.innerText = "Show";
    }
});

function clearErrors() {
    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";
}

// Basic front-end validation. No real account is created.
authForm.addEventListener("submit", function(event) {
    event.preventDefault();
    clearErrors();
    formMessage.innerText = "";

    var name = document.getElementById("fullName").value.trim();
    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value;
    var valid = true;

    if (isSignup && name === "") {
        document.getElementById("nameError").innerText = "Please enter your name.";
        valid = false;
    }

    if (email === "") {
        document.getElementById("emailError").innerText = "Please enter your email address.";
        valid = false;
    } else if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerText = "Please enter a valid email address.";
        valid = false;
    }

    if (password.length < 6) {
        document.getElementById("passwordError").innerText = "Password must contain at least 6 characters.";
        valid = false;
    }

    if (!valid) {
        return;
    }

    if (isSignup) {
        formMessage.innerText = "Looks good! Account creation needs a backend to be fully enabled.";
    } else {
        formMessage.innerText = "Details accepted for this demo. Real login will work after a backend is connected.";
    }
});

// Password recovery is a demo message until account services exist.
document.getElementById("forgotPassword").addEventListener("click", function(event) {
    event.preventDefault();
    formMessage.innerText = "Password recovery will be available when account services are connected.";
});
