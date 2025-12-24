const name = document.querySelector(".name");
const email = document.querySelector(".email");
const password = document.querySelector(".password");
const signUpBtn = document.querySelector(".signup-btn");
const statusMsg = document.querySelector(".status");
const loginBtn = document.querySelector(".login-btn");
const userName = document.querySelector(".username");
const logoutBtn = document.querySelector(".logout-btn");

let usersList = [];
let isLoggedIn = false;
let loggedInUserName = "";
const HOME_PAGE = "/index.html";

const nameRegex = /^[A-Za-z]{3,}(?: [A-Za-z]{3,})?$/;
const emailRegex = /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/;
const passwordRegex =
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{4,}$/;

if (localStorage.getItem("ourUsers") !== null) {
  usersList = JSON.parse(localStorage.getItem("ourUsers"));
  console.log(usersList);
}

if (localStorage.getItem("isLoggedIn") !== null) {
  isLoggedIn = JSON.parse(localStorage.getItem("isLoggedIn"));
}

if (localStorage.getItem("loggedInUserName") !== null) {
  loggedInUserName = localStorage.getItem("loggedInUserName");
}

if (location.pathname === HOME_PAGE) {
  if (isLoggedIn) {
    userName.textContent += loggedInUserName;
  } else {
    location.replace("login.html");
  }
}

function validate(element, regex) {
  return regex.test(element.value);
}

function createUser() {
  let user = {
    userName: name.value,
    userEmail: email.value,
    userPassword: password.value,
  };
  usersList.push(user);
  localStorage.setItem("ourUsers", JSON.stringify(usersList));
  setTimeout(function () {
    location.href = "login.html";
  }, 1000);
}

function displayStatusMsg(msg) {
  if (msg == "User registered successfully!") {
    statusMsg.classList.add("text-success");
    statusMsg.classList.remove("text-danger");
  } else if (
    msg == "Email already exists" ||
    msg == "Invalid name or email or password!"
  ) {
    statusMsg.classList.add("text-danger");
    statusMsg.classList.remove("text-success");
  }
  statusMsg.classList.remove("d-none");
}

function register(enteredEmail) {
  let isNameValid = validate(name, nameRegex);
  let isEmailValid = validate(email, emailRegex);
  let isPasswordValid = validate(password, passwordRegex);

  if (isNameValid && isEmailValid && isPasswordValid) {
    if (usersList.length == 0) {
      createUser();
      statusMsg.textContent = "User registered successfully!";
      displayStatusMsg(statusMsg.textContent);
    } else {
      let i;
      for (i = 0; i < usersList.length; i++) {
        if (usersList[i].userEmail == enteredEmail) {
          statusMsg.textContent = "Email already exists";
          displayStatusMsg(statusMsg.textContent);
          break;
        }
      }
      if (i == usersList.length) {
        createUser();
        statusMsg.textContent = "User registered successfully!";
        displayStatusMsg(statusMsg.textContent);
      }
    }
  } else {
    statusMsg.textContent = "Invalid name or email or password!";
    displayStatusMsg(statusMsg.textContent);
  }
}

function login(enteredEmail, enteredPassword) {
  let i;
  for (i = 0; i < usersList.length; i++) {
    if (
      usersList[i].userEmail == enteredEmail &&
      usersList[i].userPassword == enteredPassword
    ) {
      isLoggedIn = true;
      localStorage.setItem("isLoggedIn", JSON.stringify(isLoggedIn));
      loggedInUserName = usersList[i].userName;
      localStorage.setItem("loggedInUserName", loggedInUserName);
      location.replace("index.html");
      break;
    }
  }
  if (i == usersList.length) {
    statusMsg.classList.remove("d-none");
  }
}

function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("loggedInUserName");
  location.replace("login.html");
}

if (signUpBtn) {
  signUpBtn.addEventListener("click", function () {
    register(email.value);
  });
}

if (loginBtn) {
  loginBtn.addEventListener("click", function () {
    login(email.value, password.value);
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", logout);
}
