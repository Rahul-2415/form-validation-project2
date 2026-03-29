let email = document.getElementById("email");
let password = document.getElementById("password");

let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");
let successMsg = document.getElementById("successMsg");

let form = document.getElementById("form");

// Email Validation
email.addEventListener("input", () => {
  let value = email.value;

  if (value.length <= 3 || !value.includes("@") || !value.includes(".")) {
    emailError.textContent = "Make sure email is more than 3 characters and has @ and a .";
  } else {
    emailError.textContent = "";
  }

  checkSuccess();
});

// Password Validation
password.addEventListener("input", () => {
  let value = password.value;

  if (value.length <= 8) {
    passwordError.textContent = "Make sure password is more than 8 characters.";
  } else {
    passwordError.textContent = "";
  }

  checkSuccess();
});

// Success Check
function checkSuccess() {
  if (
    email.value.length > 3 &&
    email.value.includes("@") &&
    email.value.includes(".") &&
    password.value.length > 8
  ) {
    successMsg.textContent = "All good to go!";
  } else {
    successMsg.textContent = "";
  }
}

// Submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (successMsg.textContent === "All good to go!") {
    let confirmBox = confirm("Do you want to submit?");

    if (confirmBox) {
      alert("Successful signup!");
    } else {
      email.value = "";
      password.value = "";
      successMsg.textContent = "";
    }
  }
});