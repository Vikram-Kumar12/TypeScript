function getInput(id: string): HTMLInputElement {
  return document.getElementById(id) as HTMLInputElement;
}
function getSelect(id: string): HTMLSelectElement {
  return document.getElementById(id) as HTMLSelectElement;
}
function getSpan(id: string): HTMLSpanElement {
  return document.getElementById(id) as HTMLSpanElement;
}

const form = document.getElementById("myForm") as HTMLFormElement;

const fields = {
  firstname: getInput("firstname"),
  lastname: getInput("lastname"),
  email: getInput("email"),
  phone: getInput("phone"),
  password: getInput("password"),
  gender: getSelect("gender"),
  dob: getInput("dob"),
};

const errors = {
  firstname: getSpan("firstname-error"),
  lastname: getSpan("lastname-error"),
  email: getSpan("email-error"),
  phone1: getSpan("phone-error1"),
  phone2: getSpan("phone-error2"),
  password: getSpan("password-error2"),
  gender: getSpan("gender-error"),
  dob: getSpan("dob-error"),
};

const outputs = {
  firstname: getSpan("firstname-input"),
  lastname: getSpan("lastname-input"),
  email: getSpan("email-input"),
  phone: getSpan("phone-input"),
  gender: getSpan("gender-input"),
  dob: getSpan("dob-input"),
};

// Error Handling Helpers
function showError(el: HTMLElement): void {
  el.classList.remove("hidden");
}
function hideError(el: HTMLElement): void {
  el.classList.add("hidden");
}
function toggleError(el: HTMLElement, condition: boolean): void {
  condition ? showError(el) : hideError(el);
}

// Main Validation Function
function isValid(): boolean {
  const data = {
    firstname: fields.firstname.value.trim(),
    lastname: fields.lastname.value.trim(),
    email: fields.email.value.trim(),
    phone: fields.phone.value.trim(),
    password: fields.password.value.trim(),
    gender: fields.gender.value.trim(),
    dob: fields.dob.value.trim(),
  };

  const dobDate = new Date(data.dob);
  const today = new Date();

  // Toggle errors
  toggleError(errors.firstname, data.firstname === "");
  toggleError(errors.lastname, data.lastname === "");
  toggleError(errors.email, data.email === "");

  if (data.phone === "") {
    showError(errors.phone1);
    hideError(errors.phone2);
  } else if (data.phone.length !== 10 || isNaN(Number(data.phone))) {
    hideError(errors.phone1);
    showError(errors.phone2);
  } else {
    hideError(errors.phone1);
    hideError(errors.phone2);
  }

  toggleError(errors.password, data.password.length < 5);
  toggleError(errors.gender, data.gender === "");
  toggleError(errors.dob, data.dob === "" || dobDate > today);

  const isValidForm =
    data.firstname &&
    data.lastname &&
    data.email &&
    data.phone &&
    data.password.length >= 5 &&
    data.phone.length === 10 &&
    !isNaN(Number(data.phone)) &&
    data.gender &&
    data.dob &&
    dobDate <= today;

  if (isValidForm) {
    // Set outputs
    outputs.firstname.textContent = data.firstname;
    outputs.lastname.textContent = data.lastname;
    outputs.email.textContent = data.email;
    outputs.phone.textContent = data.phone;
    outputs.gender.textContent = data.gender;
    outputs.dob.textContent = data.dob;
  }

  return isValidForm;
}

// Form Submit Handler
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (isValid()) {
    // Clear input values
    Object.values(fields).forEach((input) => (input.value = ""));
  }
});
