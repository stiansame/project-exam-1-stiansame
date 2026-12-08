// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");
  const clearButton = document.getElementById("clearForm");

  // Check if form exists before adding event listener
  if (!contactForm) {
    console.error("Contact form not found in the DOM");
    return;
  }

  // The input that an error message (e.g. "nameError") belongs to.
  const fieldFor = (errorId) => document.getElementById(errorId.replace("Error", ""));

  // Helper function to show error, and mark the field as invalid for screen readers
  const showError = (elementId, message) => {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
      errorElement.textContent = message;
      fieldFor(elementId)?.setAttribute("aria-invalid", "true");
    } else {
      console.error(`Error element ${elementId} not found`);
    }
  };

  // Helper function to clear error
  const clearError = (elementId) => {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
      errorElement.textContent = "";
      fieldFor(elementId)?.removeAttribute("aria-invalid");
    }
  };

  // Show a status message under the buttons: "success", "failure" or "" to hide it
  const showFormMessage = (text, type = "") => {
    const formMessage = document.getElementById("formMessage");
    if (formMessage) {
      formMessage.textContent = text;
      formMessage.className = type;
    }
  };

  // Empty the fields and remove the error messages
  const resetFields = () => {
    contactForm.reset();
    ["nameError", "emailError", "subjectError", "messageError"].forEach(
      clearError
    );
  };

  // Clear form function: fields, errors and status message
  const clearFormData = () => {
    resetFields();
    showFormMessage("");
  };

  // Add clear button event listener
  if (clearButton) {
    clearButton.addEventListener("click", (e) => {
      e.preventDefault();
      clearFormData();
    });
  }

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent the default form submission

    // Clear all previous errors and any earlier status message
    ["nameError", "emailError", "subjectError", "messageError"].forEach(
      clearError
    );
    showFormMessage("");

    // Get and validate form inputs
    const formData = {
      name: document.getElementById("name")?.value?.trim() ?? "",
      email: document.getElementById("email")?.value?.trim() ?? "",
      subject: document.getElementById("subject")?.value?.trim() ?? "",
      message: document.getElementById("message")?.value?.trim() ?? "",
    };

    // Validation rules
    const validationRules = [
      {
        field: "name",
        minLength: 5,
        errorId: "nameError",
        message: "Name must be more than 5 characters.",
      },
      {
        field: "subject",
        minLength: 15,
        errorId: "subjectError",
        message: "Subject must be more than 15 characters.",
      },
      {
        field: "message",
        minLength: 25,
        errorId: "messageError",
        message: "Message must be more than 25 characters.",
      },
    ];

    let isValid = true;

    // Check each validation rule
    validationRules.forEach((rule) => {
      const length = formData[rule.field].length;
      if (length <= rule.minLength) {
        // Tell the visitor how many characters are still missing
        const missing = rule.minLength + 1 - length;
        const unit = missing === 1 ? "character" : "characters";
        showError(rule.errorId, `${rule.message} ${missing} more ${unit} needed.`);
        isValid = false;
      }
    });

    // Email validation
    if (!formData.email) {
      showError("emailError", "Email is required.");
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      showError("emailError", "Please enter a valid email.");
      isValid = false;
    }

    if (!isValid) {
      // All errors are shown at once; move focus to the first field that needs fixing
      contactForm.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    showFormMessage("Sending…");

    // Submit data via fetch API
    fetch("https://stianrostad.no/wordpress/wp-json/contact-form/v1/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok.");
        }
        // Empty the fields first, then show the message, so the confirmation stays visible
        resetFields();
        showFormMessage("Thank you! Your message has been sent.", "success");
      })
      .catch((error) => {
        showFormMessage("There was a problem sending your message. Please try again.", "failure");
        console.error("Error:", error);
      });
  });
});
