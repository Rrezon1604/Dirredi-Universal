document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const navbar = document.getElementById("navbar");

  if (menuBtn && navbar) {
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
  }
});

// ===============================================================================

document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("serviceModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const closeBtn = document.querySelector(".close-modal");
  const moreButtons = document.querySelectorAll(".btn-more");

  moreButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      const title = this.getAttribute("data-title");
      const description = this.getAttribute("data-desc");

      modalTitle.textContent = title;
      modalDescription.textContent = description;

      modal.classList.add("show");
      document.body.style.overflow = "hidden";
    });
  });

  function closeModal() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeModal);

  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      closeModal();
    }
  });
});
