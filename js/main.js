
const registerForm = document.getElementById("registerForm");
const errorMsg = document.getElementById("errorMsg");


let users = JSON.parse(localStorage.getItem("users")) || [];


if (registerForm) {
registerForm.addEventListener("submit", function (e) {
    e.preventDefault();


    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value.trim();

    if (!name || !email || !password) {
    showError("All fields are required!");
    return;
    }

    if (!validateEmail(email)) {
    showError("Invalid email format!");
    return;
    }


    const emailExists = users.some((user) => user.email === email);
    if (emailExists) {
    showError("This email is already registered!");
    return;
    }


    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));


    alert("Registration successful! Redirecting to login...");
    window.location.href = "login.html";
});
}


function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}


function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.remove("d-none");
}

// ========== LOGIN FUNCTIONALITY ==========
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];


    const existingUser = users.find(user => user.email === email && user.password === password);

    if (!existingUser) {
        showLoginError("Invalid email or password!");
        return;
    }


    localStorage.setItem("loggedUser", existingUser.name);

    alert("Login successful!");
    window.location.href = "home.html";
    });
}

function showLoginError(message) {
    loginError.textContent = message;
    loginError.classList.remove("d-none");
}

const userName = document.getElementById("userName");
const logoutBtn = document.getElementById("logoutBtn");

if (userName) {

  const loggedUser = localStorage.getItem("loggedUser");


    if (!loggedUser) {
    window.location.href = "login.html";
    } else {
    userName.textContent = loggedUser;
    }
}

// ========== LOGOUT FUNCTION ==========
if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("loggedUser");
    window.location.href = "login.html";
    });
}
 