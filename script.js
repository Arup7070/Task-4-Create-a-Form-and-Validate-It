const form = document.getElementById("jobForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const messageError = document.getElementById("messageError");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  let valid = true;

  nameError.textContent = "";
  emailError.textContent = "";
  phoneError.textContent = "";
  messageError.textContent = "";
  successMsg.textContent = "";

  if (nameInput.value.trim() === "") {
    nameError.textContent = "Name is required, please fill yor Name";
    valid = false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (emailInput.value.trim() === "") {
    emailError.textContent = "Email is required, Please fill your Email";
    valid = false;
  } else if (!emailPattern.test(emailInput.value.trim())) {
    emailError.textContent = "Invalid email format";
    valid = false;
  }

  const phonePattern = /^[0-9]{10}$/;
  if (phoneInput.value.trim() === "") {
    phoneError.textContent = "Phone is required, Please fill your Phone Number";
    valid = false;
  } else if (!phonePattern.test(phoneInput.value.trim())) {
    phoneError.textContent = "Enter a valid 10-digit phone number";
    valid = false;
  }

  if (messageInput.value.trim() === "") {
    messageError.textContent = "Message is required, Please write your Message";
    valid = false;
  }

  if (valid) {
    successMsg.textContent = "Form submitted successfully!";
    form.reset();
  }
});
