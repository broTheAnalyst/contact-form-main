const form = document.querySelector("form");
const submit_btn = document.getElementById("submitBtn");
const err_msg = "This field is required";

function emptyTest(event) {
  event.preventDefault(); // stop form submit reload
  let isValid = true;

  // clear old errors
  document.querySelectorAll(".error-message").forEach((el) => {
    el.textContent = "";
  });

  // validate First Name
  const firstname = document.getElementById("firstname");
  if (firstname.value.trim() === "") {
    firstname.nextElementSibling.textContent = err_msg;
    isValid = false;
  }

  // validate Last Name
  const lastname = document.getElementById("lastname");
  if (lastname.value.trim() === "") {
    lastname.nextElementSibling.textContent = err_msg;
    isValid = false;
  }

  // validate Email
  const email = document.getElementById("email");
  if (email.value.trim() === "") {
    email.nextElementSibling.textContent = err_msg;
    isValid = false;
  }

  // validate radio (query Type)
  const general = document.getElementById("general");
  const support = document.getElementById("support");
  const radioError = general.parentElement.parentElement.nextElementSibling;

  if (!general.checked && !support.checked) {
    radioError.textContent = "Please select a query type";
    isValid = false;
  }

  // Validate Message
  const message = document.getElementById("message");
  if (message.value.trim() === "") {
    message.nextElementSibling.textContent = err_msg;
    isValid = false;
  }

  // Validate Checkbox
  const consent = document.getElementById("consent");
  if (!consent.checked) {
    consent.nextElementSibling.nextElementSibling.textContent =
      "You must consent before submitting";
    isValid = false;
  }

  // if valid --> show success message
  if (isValid) {
    document.querySelector(".success-message").hidden = false;
    form.reset();
  }
}
