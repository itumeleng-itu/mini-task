import FormHandler from "./FormHandler.js";

(() => {
  'use strict'

  const form = document.querySelector('.needs-validation');
  const successAlert = document.querySelector('.alert-success');
  const errorAlert = document.querySelector('.alert-danger');

  const handler = new FormHandler(form.id);

  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopPropagation();

    successAlert.classList.add('d-none');
    errorAlert.classList.add('d-none');

    let name = form.name.value;
    let email = form.email.value;

    if (!handler.validateName(name)) {
      errorAlert.textContent = "Name must start with a letter.";
      errorAlert.classList.remove('d-none');
    } else if (!handler.validateEmail(email)) {
      errorAlert.textContent = "Invalid email format.";
      errorAlert.classList.remove('d-none');
    } else if (!handler.validateForm()) {
      errorAlert.textContent = "Please fill all required fields.";
      errorAlert.classList.remove('d-none');
    } else {
      handler.saveToLocalStorage();
      successAlert.textContent = "Form saved successfully!";
      successAlert.classList.remove('d-none');
    }

    form.classList.add('was-validated');
  }, false);
})();
