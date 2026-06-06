let loginForm = document.getElementById("loginForm");
let signupForm = document.getElementById("signupForm");

function showLogin() {
  loginForm.classList.remove("hidden");
  signupForm.classList.add("hidden");
}

function showSignup() {
  signupForm.classList.remove("hidden");
  loginForm.classList.add("hidden");
}

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("signupName").value;
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let userExists = users.find(function (user) {
    return user.email === email;
  });

  if (userExists) {
    alert("User already exists!");
    return;
  }

  users.push({
    name: name,
    email: email,
    password: password
  });

  localStorage.setItem("users", JSON.stringify(users));
  alert("Signup successful! Now login.");

  signupForm.reset();
  showLogin();
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let validUser = users.find(function (user) {
    return user.email === email && user.password === password;
  });

  if (validUser) {
    localStorage.setItem("currentUser", JSON.stringify(validUser));
    localStorage.setItem("isGuest", "false");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid email or password!");
  }
});

function continueAsGuest() {
  localStorage.setItem("currentUser", JSON.stringify({
    name: "Guest User",
    email: "guest"
  }));

  localStorage.setItem("isGuest", "true");
  window.location.href = "dashboard.html";
}