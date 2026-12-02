// Login and Register (frontend only, no real accounts)

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

// ---------- 1. Switch between the two forms ----------
loginTab.addEventListener("click", function () {
  loginTab.classList.add("active");
  registerTab.classList.remove("active");
  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");
});

registerTab.addEventListener("click", function () {
  registerTab.classList.add("active");
  loginTab.classList.remove("active");
  registerForm.classList.remove("hidden");
  loginForm.classList.add("hidden");
});

// ---------- 2. Show / Hide password ----------
const showButtons = document.querySelectorAll(".show-btn");

for (let i = 0; i < showButtons.length; i++) {
  showButtons[i].addEventListener("click", function () {
    let input = document.getElementById(this.dataset.target);
    if (input.type === "password") {
      input.type = "text";
      this.textContent = "Hide";
    } else {
      input.type = "password";
      this.textContent = "Show";
    }
  });
}

// Helper to show an error message
function setError(id, message) {
  document.getElementById(id + "Error").textContent = message;
  if (message === "") {
    document.getElementById(id).classList.remove("invalid");
  } else {
    document.getElementById(id).classList.add("invalid");
  }
}

// ---------- 3. Login validation ----------
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value;
  let isValid = true;

  if (!emailPattern.test(email)) {
    setError("loginEmail", "Enter a valid email address");
    isValid = false;
  } else {
    setError("loginEmail", "");
  }

  if (password.length < 6) {
    setError("loginPassword", "Password must be at least 6 characters");
    isValid = false;
  } else {
    setError("loginPassword", "");
  }

  document.getElementById("loginSuccess").style.display = isValid ? "block" : "none";
});

// ---------- 4. Password strength meter ----------
const regPassword = document.getElementById("regPassword");

regPassword.addEventListener("input", function () {
  let value = regPassword.value;
  let score = 0;

  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value)) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;

  const bar = document.getElementById("strengthBar");
  const text = document.getElementById("strengthText");
  bar.style.width = (score * 25) + "%";

  if (value.length === 0) {
    text.textContent = "";
  } else if (score <= 1) {
    bar.style.background = "var(--red)";
    text.textContent = "Weak password";
  } else if (score <= 3) {
    bar.style.background = "var(--yellow)";
    text.textContent = "Medium password";
  } else {
    bar.style.background = "var(--green)";
    text.textContent = "Strong password";
  }
});

// ---------- 5. Register validation ----------
registerForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let name = document.getElementById("regName").value.trim();
  let email = document.getElementById("regEmail").value.trim();
  let password = regPassword.value;
  let confirmPass = document.getElementById("regConfirm").value;
  let isValid = true;

  if (name.length < 3) {
    setError("regName", "Name must be at least 3 characters");
    isValid = false;
  } else {
    setError("regName", "");
  }

  if (!emailPattern.test(email)) {
    setError("regEmail", "Enter a valid email address");
    isValid = false;
  } else {
    setError("regEmail", "");
  }

  if (password.length < 8 || !/[0-9]/.test(password)) {
    setError("regPassword", "Use at least 8 characters with one number");
    isValid = false;
  } else {
    setError("regPassword", "");
  }

  if (confirmPass === "" || confirmPass !== password) {
    setError("regConfirm", "Passwords do not match");
    isValid = false;
  } else {
    setError("regConfirm", "");
  }

  document.getElementById("registerSuccess").style.display = isValid ? "block" : "none";
});
