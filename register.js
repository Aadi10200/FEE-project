(function () {
var form = document.querySelector("form");

var fname = document.getElementById("fname");
var lname = document.getElementById("lname");
var age = document.getElementById("age");
var phone = document.getElementById("phone");
var email = document.getElementById("email");
var terms = document.getElementById("terms");

var submitBtn = document.querySelector('button[type="submit"]');

function showError(input, message) {
  var parent = input.parentElement;
  var error = parent.querySelector(".field-error");

  if (!error) {
    error = document.createElement("span");
    error.className = "field-error";
    parent.appendChild(error);
  }

  error.textContent = message;
  input.classList.add("input-error");
  input.classList.remove("input-ok");
}

function showOk(input) {
  var parent = input.parentElement;
  var error = parent.querySelector(".field-error");

  if (error) {
    error.textContent = "";
  }

  input.classList.remove("input-error");
  input.classList.add("input-ok");
}


function checkName(input, label) {
  var val = input.value.trim();

  if (val === "") {
    showError(input, label + " is required");
    return false;
  }

  if (val.length < 2) {
    showError(input, label + " must be at least 2 characters");
    return false;
  }

  if (!/^[a-zA-Z]+$/.test(val)) {
    showError(input, label + " only letters allowed");
    return false;
  }

  showOk(input);
  return true;
}

function checkAge() {
  var val = parseInt(age.value);

  if (age.value === "") {
    showError(age, "Age is required");
    return false;
  }

  if (isNaN(val) || val < 16) {
    showError(age, "Minimum age is 16");
    return false;
  }

  if (val > 80) {
    showError(age, "Max age is 80");
    return false;
  }

  showOk(age);
  return true;
}

function checkPhone() {
  var val = phone.value.trim().replace(/\s+/g, "");

  if (val === "") {
    showError(phone, "Phone required");
    return false;
  }

  if (!/^(\+91)?[6-9]\d{9}$/.test(val)) {
    showError(phone, "Invalid Indian number");
    return false;
  }

  showOk(phone);
  return true;
}

function checkEmail() {
  var val = email.value.trim();

  if (val === "") {
    showError(email, "Email required");
    return false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    showError(email, "Invalid email");
    return false;
  }

  showOk(email);
  return true;
}

function checkGender() {
  var selected = document.querySelector('input[name="gender"]:checked');
  var wrapper = document.querySelector(".radio-group");
  var err = wrapper.parentElement.querySelector(".field-error");

  if (!selected) {
    if (!err) {
      err = document.createElement("span");
      err.className = "field-error";
      wrapper.parentElement.appendChild(err);
    }
    err.textContent = "Select gender";
    return false;
  }

  if (err) err.textContent = "";
  return true;
}

function checkPlan() {
  var selected = document.querySelector('input[name="plan"]:checked');
  return selected ? true : false;
}

function checkTerms() {
  var parent = terms.parentElement;
  var err = parent.querySelector(".field-error");

  if (!terms.checked) {
    if (!err) {
      err = document.createElement("span");
      err.className = "field-error";
      parent.appendChild(err);
    }
    err.textContent = "Accept terms first";
    return false;
  }

  if (err) err.textContent = "";
  return true;
}

fname.addEventListener("blur", function () {
  checkName(fname, "First name");
});

lname.addEventListener("blur", function () {
  checkName(lname, "Last name");
});

age.addEventListener("blur", checkAge);
phone.addEventListener("blur", checkPhone);
email.addEventListener("blur", checkEmail);

terms.addEventListener("change", checkTerms);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  var valid = true;

  if (!checkName(fname, "First name")) valid = false;
  if (!checkName(lname, "Last name")) valid = false;
  if (!checkAge()) valid = false;
  if (!checkPhone()) valid = false;
  if (!checkEmail()) valid = false;
  if (!checkGender()) valid = false;
  if (!checkPlan()) valid = false;
  if (!checkTerms()) valid = false;

  if (!valid) {
    var firstError = document.querySelector(".input-error, .field-error");
    if (firstError) {
      firstError.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return;
  }
  let user = {
    name: fname.value.trim() + " " + lname.value.trim(),
    phone: phone.value.trim(),
    email: email.value.trim(),
    age: age.value.trim()
  };
  localStorage.setItem("user", JSON.stringify(user));

  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";

  setTimeout(function () {
    showSuccess();
    form.reset();

    var inputs = document.querySelectorAll(".input-error, .input-ok");
    inputs.forEach(function (el) {
      el.classList.remove("input-error");
      el.classList.remove("input-ok");
    });

    submitBtn.disabled = false;
    submitBtn.textContent = "Submit Registration";
  }, 1400);
});

function showSuccess() {
  var old = document.getElementById("reg-success");
  if (old) old.remove();

  var div = document.createElement("div");
  div.id = "reg-success";

  div.innerHTML =
    '<div class="success-icon">✅</div>' +
    "<div><strong>Submitted!</strong><p>We will contact you soon.</p></div>" +
    '<button class="success-close">X</button>';

  document.querySelector(".form-card").before(div);

  div.querySelector(".success-close").onclick = function () {
    div.remove();
  };

  div.scrollIntoView({ behavior: "smooth", block: "center" });
}

var style = document.createElement("style");

style.textContent = `
.field-error {
  color: red;
  font-size: 12px;
  margin-top: 5px;
}

.input-error {
  border-color: red !important;
  background: #2a0000 !important;
}

.input-ok {
  border-color: green !important;
}

#reg-success {
  display: flex;
  gap: 10px;
  background: #0d2e1a;
  border: 1px solid green;
  padding: 15px;
  margin-bottom: 15px;
}

.success-close {
  margin-left: auto;
  cursor: pointer;
}
`;

document.head.appendChild(style);
})();


let arr = [1,2];
localStorage.setItem(arr)


