const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  navbar.classList.toggle("active");

  const icon = menuBtn.querySelector("i");
  if (navbar.classList.contains("active")) {
    icon.className = "ri-close-line";
  } else {
    icon.className = "ri-menu-line";
  }
});

document.addEventListener("click", (e) => {
  if (!navbar.contains(e.target) && !menuBtn.contains(e.target)) {
    navbar.classList.remove("active");
    menuBtn.querySelector("i").className = "ri-menu-line";
  }
});

document.querySelectorAll("nav ul li a").forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    menuBtn.querySelector("i").className = "ri-menu-line";
  });
});
