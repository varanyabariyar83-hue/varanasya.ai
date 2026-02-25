const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.add("active");
});

menuClose.addEventListener("click", () => {
  navMenu.classList.remove("active");
});