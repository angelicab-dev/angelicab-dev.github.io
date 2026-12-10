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
