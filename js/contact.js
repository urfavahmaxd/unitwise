// Contact form validation

const contactForm = document.getElementById("contactForm");

// Shows an error under a field and makes the border red
function setError(id, message) {
  document.getElementById(id + "Error").textContent = message;
  if (message === "") {
    document.getElementById(id).classList.remove("invalid");
  } else {
    document.getElementById(id).classList.add("invalid");
  }
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let message = document.getElementById("message").value.trim();
  let isValid = true;

  // patterns (regular expressions)
  let emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  let phonePattern = /^03[0-9]{9}$/;
  let namePattern = /^[a-zA-Z ]+$/;

  if (name.length < 3 || !namePattern.test(name)) {
    setError("name", "Enter a valid name (letters only, at least 3)");
    isValid = false;
  } else {
    setError("name", "");
  }

  if (!emailPattern.test(email)) {
    setError("email", "Enter a valid email address");
    isValid = false;
  } else {
    setError("email", "");
  }

  if (!phonePattern.test(phone)) {
    setError("phone", "Phone must be like 03001234567");
    isValid = false;
  } else {
    setError("phone", "");
  }

  if (message.length < 10) {
    setError("message", "Message should be at least 10 characters");
    isValid = false;
  } else {
    setError("message", "");
  }

  const success = document.getElementById("successMsg");
  if (isValid) {
    success.style.display = "block";
    contactForm.reset();
  } else {
    success.style.display = "none";
  }
});
