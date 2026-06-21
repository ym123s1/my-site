// Contact Form Validation Logic (bilingual compatible)

function initFormValidation() {
  const form = document.getElementById("contactForm");
  const formContent = document.getElementById("formContent");
  const successContainer = document.getElementById("successContainer");
  const resetBtn = document.getElementById("resetFormBtn");
  
  if (!form) return;

  const inputs = {
    name: {
      el: document.getElementById("name"),
      errorEl: document.getElementById("nameError"),
      validate: (val) => val.trim().length > 0,
      errorKey: "error_name"
    },
    email: {
      el: document.getElementById("email"),
      errorEl: document.getElementById("emailError"),
      validate: (val) => {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(val).toLowerCase());
      },
      errorKey: "error_email"
    },
    message: {
      el: document.getElementById("message"),
      errorEl: document.getElementById("messageError"),
      validate: (val) => val.trim().length >= 10,
      errorKey: "error_message"
    }
  };

  // Perform validation on a specific input field
  function validateField(fieldKey) {
    const field = inputs[fieldKey];
    const value = field.el.value;
    const isValid = field.validate(value);
    
    // Resolve dynamic error message from translations dictionary
    const lang = document.documentElement.lang || "en";
    const errorMsg = (window.translations && window.translations[lang] && window.translations[lang][field.errorKey]) 
      || "Validation error";

    if (isValid) {
      field.el.classList.remove("error");
      field.errorEl.style.display = "none";
    } else {
      field.el.classList.add("error");
      field.errorEl.innerText = errorMsg;
      field.errorEl.style.display = "block";
    }
    return isValid;
  }

  // Bind real-time input events to clear errors
  Object.keys(inputs).forEach(key => {
    const input = inputs[key];
    
    // Validate on input changes or blur
    input.el.addEventListener("input", () => {
      validateField(key);
    });
    
    input.el.addEventListener("blur", () => {
      validateField(key);
    });
  });

  // Handle Form Submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isFormValid = true;
    Object.keys(inputs).forEach(key => {
      const isFieldValid = validateField(key);
      if (!isFieldValid) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      const nameVal = inputs.name.el.value.trim();
      const emailVal = inputs.email.el.value.trim();
      const msgVal = inputs.message.el.value.trim();
      const lang = document.documentElement.lang || "he";
      
      let subject = "";
      let body = "";
      
      if (lang === "he") {
        subject = `פנייה חדשה מהאתר של ישראל - ${nameVal}`;
        body = `פרטי הפנייה:\n\nשם מלא: ${nameVal}\nכתובת אימייל: ${emailVal}\n\nתוכן הפנייה:\n${msgVal}`;
      } else {
        subject = `New inquiry from Israel's website - ${nameVal}`;
        body = `Inquiry details:\n\nFull Name: ${nameVal}\nEmail Address: ${emailVal}\n\nMessage:\n${msgVal}`;
      }
      
      // Build mailto link and trigger native email app redirect
      const mailtoUrl = `mailto:ym123s1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      
      // Open in system email handler
      window.location.href = mailtoUrl;

      // Show success state locally
      showSuccessState();
    }
  });

  // Show Success Animation state
  function showSuccessState() {
    formContent.style.display = "none";
    successContainer.style.display = "flex";
    
    // Scroll to the contact section to focus on success state
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  // Reset the Form state
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      
      // Clear errors
      Object.keys(inputs).forEach(key => {
        inputs[key].el.classList.remove("error");
        inputs[key].errorEl.style.display = "none";
      });

      // Toggle views back
      successContainer.style.display = "none";
      formContent.style.display = "block";
    });
  }
}
