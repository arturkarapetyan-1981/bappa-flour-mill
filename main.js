const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobileMenu");
    const openIcon = document.querySelector(".hamburger-open");
    const closeIcon = document.querySelector(".hamburger-close");
    const navLinks = document.querySelectorAll("#mobileMenu a");

    // Toggle menu
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      openIcon.classList.toggle("hidden");
      closeIcon.classList.toggle("hidden");
    });

    // Close menu on link click (mobile only)
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 768) {
          mobileMenu.classList.add("hidden");
          openIcon.classList.remove("hidden");
          closeIcon.classList.add("hidden");
        }
      });
    });