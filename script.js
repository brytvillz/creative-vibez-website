// ===========================
// HAMBURGER MENU TOGGLE
// ===========================

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

// Toggle menu on hamburger click
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  // Change icon from menu to close
  if (hamburger.textContent === "menu") {
    hamburger.textContent = "close";
  } else {
    hamburger.textContent = "menu";
  }
});

// Close menu when clicking on a link
const menuLinks = document.querySelectorAll("#nav-links a");
menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    hamburger.textContent = "menu";
  });
});
