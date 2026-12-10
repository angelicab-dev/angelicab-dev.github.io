// ===== MOBILE MENU =====
// Shows or hides the navigation menu when the Menu button is clicked (small screens only).
const menuToggleButton = document.querySelector(".menu-toggle");
const siteMenu = document.querySelector("#site-menu");

function setMenuOpen(isOpen) {
  siteMenu.classList.toggle("is-open", isOpen);
  menuToggleButton.setAttribute("aria-expanded", String(isOpen));
}

menuToggleButton.addEventListener("click", function () {
  const isCurrentlyOpen = menuToggleButton.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isCurrentlyOpen);
});

// Close the menu after the visitor picks a link, so the page is visible again.
siteMenu.addEventListener("click", function (event) {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

// Close the menu when the Escape key is pressed.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setMenuOpen(false);
  }
});


// ===== PROJECT CARDS (TOUCH SCREENS) =====
// On touch screens there is no hover, so tapping a project image shows or hides its details.
// On devices with a mouse, the CSS :hover rule does this and this code does nothing.
const projectImageContainers = document.querySelectorAll(".project-image-container");
const deviceCanHover = window.matchMedia("(hover: hover)");

// Hides the details of every project except the one passed in (optional).
function closeProjectDetails(exceptContainer) {
  projectImageContainers.forEach(function (container) {
    if (container !== exceptContainer) {
      container.classList.remove("is-open");
    }
  });
}

projectImageContainers.forEach(function (container) {
  container.addEventListener("click", function () {
    if (deviceCanHover.matches) {
      return;
    }
    closeProjectDetails(container);
    container.classList.toggle("is-open");
  });
});

// Tapping anywhere outside the project images closes any open details.
document.addEventListener("click", function (event) {
  if (!event.target.closest(".project-image-container")) {
    closeProjectDetails();
  }
});

// Escape closes open project details.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeProjectDetails();
  }
});

// ========================================
// CONTACT FORM - Web3Forms API Integration
// ========================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = document.querySelector(".contact-form__submit");

contactForm.addEventListener("submit", async (event) => {

    // Prevent the default form submission
    event.preventDefault();

    // Collect the user's input
    const formData = new FormData(contactForm);

    // Display loading feedback
    formStatus.className = "";
    formStatus.textContent = "Sending your message...";

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {

        // Send an HTTP POST request to Web3Forms
        const response = await fetch(contactForm.action, {
            method: "POST",
            headers: {
                "Accept": "application/json"
            },
            body: formData
        });

        // Convert the API response into a JavaScript object
        const result = await response.json();

        // Check if the submission was successful
        if (response.ok && result.success) {

            formStatus.textContent =
                "Thank you! Your message has been sent successfully.";

            formStatus.className = "form-status--success";

            // Clear the form
            contactForm.reset();

        } else {

            formStatus.textContent =
                "Unable to send your message. Please try again.";

            formStatus.className = "form-status--error";

        }

    } catch (error) {

        // Handle network or connection errors
        formStatus.textContent =
            "Something went wrong. Please try again.";

        formStatus.className = "form-status--error";

        console.error("Contact form error:", error);

    } finally {

        // Restore the submit button
        submitButton.disabled = false;
        submitButton.textContent = "Submit";

    }

});
