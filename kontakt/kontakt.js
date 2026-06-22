document.addEventListener("DOMContentLoaded", () => {
  // ================= NAVIGACIONI RESPONSIVE =================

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

        const icon = menuBtn.querySelector("i");

        if (icon) {
          icon.className = "ri-menu-line";
        }
      }
    });

    document.querySelectorAll("nav ul li a").forEach((link) => {
      link.addEventListener("click", () => {
        navbar.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {
          icon.className = "ri-menu-line";
        }
      });
    });
  }

  // ================= SEND EMAIL =================

  const contactForm = document.getElementById("contactForm");
  const formResponse = document.getElementById("formResponse");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      if (name === "" || email === "" || message === "") {
        formResponse.textContent =
          "Bitte füllen Sie alle erforderlichen Felder aus. (*).";

        formResponse.className = "form-response error";
        formResponse.style.display = "block";

        return;
      }

      const body = `Name: ${name}

Email: ${email}

Nachricht:
${message}`;

      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=info@dirrediuniversal.de&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
        "_blank",
      );

      formResponse.textContent =
        "Gmail wurde geöffnet. Bitte senden Sie die Nachricht ab.";

      formResponse.className = "form-response success";
      formResponse.style.display = "block";

      contactForm.reset();

      setTimeout(() => {
        formResponse.style.display = "none";
      }, 5000);
    });
  }
});
