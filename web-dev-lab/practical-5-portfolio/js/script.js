// Mobile navigation toggle
const toggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
toggle.addEventListener("click", function () {
  const open = navMenu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
});

// Contact form validation
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const fields = ["cname", "cemail", "cmsg"].map(id => document.getElementById(id));
  let valid = true;
  fields.forEach(field => {
    const filled = field.value.trim() !== "";
    const emailOk = field.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
    field.classList.toggle("invalid", !(filled && emailOk));
    if (!(filled && emailOk)) valid = false;
  });
  if (valid) {
    status.style.color = "#047857";
    status.textContent = "Thank you! Your message has been validated.";
    form.reset();
  } else {
    status.style.color = "#dc2626";
    status.textContent = "Please fill all fields with a valid email.";
  }
});
