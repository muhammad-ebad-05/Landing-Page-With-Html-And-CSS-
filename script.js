
/* =========================================
   THE COFFEE HUB — INTERACTIVE EXPERIENCE
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // LOADING SCREEN

  document.body.classList.add("loading");

  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hide");
      document.body.classList.remove("loading");
    }, 1200);
  });

  // NAVBAR SCROLL EFFECT

  const navbar = document.getElementById("navbar");

  function updateNavbar() {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }

  window.addEventListener("scroll", updateNavbar, {
    passive: true
  });

  updateNavbar();

  // MOBILE NAVIGATION

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  navItems.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");

      navItems.forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });
  });

  // CURSOR GLOW

  const cursorGlow = document.querySelector(".cursor-glow");

  if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", event => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    });
  }

  // HERO 3D MOUSE INTERACTION

  const heroVisual = document.getElementById("heroVisual");
  const coffeeScene = document.getElementById("coffeeScene");

  const canHover = window.matchMedia("(hover: hover)").matches;

  if (canHover) {
    heroVisual.addEventListener("mousemove", event => {

      const rect = heroVisual.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 25;
      const rotateX = (0.5 - y) * 18;

      coffeeScene.style.transform =
        `rotateY(${rotateY - 8}deg) rotateX(${rotateX}deg) translateZ(30px)`;

    });

    heroVisual.addEventListener("mouseleave", () => {
      coffeeScene.style.transform =
        "rotateY(-12deg) rotateX(5deg)";
    });
  }

  // 3D MENU CARD TILT

  const cards = document.querySelectorAll("[data-tilt]");

  if (canHover) {
    cards.forEach(card => {

      card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 18;
        const rotateY = (x - centerX) / 18;

        card.style.transform =
          `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

      });

      card.addEventListener("mouseleave", () => {
        card.style.transform =
          "perspective(900px) rotateX(0) rotateY(0)";
      });

    });
  }

  // SCROLL REVEAL ANIMATIONS

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // ACTIVE NAVIGATION ON SCROLL

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            const sectionId = entry.target.id;

            navItems.forEach(link => {

              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${sectionId}`
              );

            });

          }

        });

      },
      {
        rootMargin: "-35% 0px -55% 0px"
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }

  // RESERVATION DATE VALIDATION

  const dateInput = document.getElementById("date");

  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  dateInput.min = localDate;

  // TOAST MESSAGE

  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);

  }

  // RESERVATION FORM

  const reservationForm =
    document.getElementById("reservationForm");

  reservationForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!reservationForm.reportValidity()) {
      return;
    }

    const formData = new FormData(reservationForm);

    const name = formData.get("name").trim();
    const phone = formData.get("phone").trim();
    const date = formData.get("date");

    if (!name || !phone || !date) {
      showToast("Please complete all required fields.");
      return;
    }

    if (date < localDate) {
      showToast("Please select a valid future date.");
      return;
    }

    showToast(
      "Your details are valid! Connect a booking backend to submit your request."
    );

    // This demo does not send or store reservation data.
    reservationForm.reset();
    dateInput.min = localDate;

  });

  // SMOOTH ANCHOR NAVIGATION

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches ? "auto" : "smooth",
          block: "start"
        });
      }

    });

  });

});
