export default class FormHandler {
    constructor(formId) {
      this.form = document.getElementById(formId);
    }
  
    validateEmail(email) {
      return email.includes("@") && email.includes(".");
    }
  
    validateName(name) {
      return /^[A-Za-z]/.test(name);
    }
  
    validateForm() {
      let required = this.form.querySelectorAll("[required]");
      for (let field of required) {
        if (field.value.trim() === "") {
          return false;
        }
      }
      return true;
    }
  
    saveToLocalStorage() {
      let data = {};
      let inputs = this.form.querySelectorAll("input, textarea, select");
  
      inputs.forEach(input => {
        data[input.name || input.id] = input.value;
      });
  
      localStorage.setItem("formData", JSON.stringify(data));
    }
  
    getFormData() {
      let saved = localStorage.getItem("formData");
      if (saved) {
        console.log("Saved Data:", JSON.parse(saved));
        return JSON.parse(saved);
      } else {
        console.log("No data found.");
        return {};
      }
    }
  }

  