// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
// Close menu after clicking a navigation link
mainNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
// Delivery and pickup buttons
document.querySelectorAll("[data-method]").forEach(function (button) {
  button.addEventListener("click", function () {
    const method = button.dataset.method;

    document.getElementById("orderMessage").textContent =
      method + " selected. This is a demonstration, not a real order.";
  });
});
// Newsletter form
const newsletterForm = document.getElementById("newsletterForm");
newsletterForm.addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("form-message").textContent =
    "Thank you for your interest! This is a demonstration form.";
  newsletterForm.reset();
});
// Automatically display current year
document.getElementById("year").textContent =
  new Date().getFullYear()