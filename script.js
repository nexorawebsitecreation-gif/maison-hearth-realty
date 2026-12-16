// Keep the mobile navigation simple and accessible.
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";
    });
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      });
    });

    // This front-end demo validates the form without sending data anywhere.
    document.querySelector("#contact-form").addEventListener("submit", event => {
      event.preventEventDefault();
      document.querySelector("#form-note").textContent =
        "Thanks for reaching out! This demo form does not send or store messages.";
      event.currentTarget.reset();
    });
