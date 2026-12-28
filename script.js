
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. ELEMENTS
  // =====================================

  const loader = document.getElementById("loader");
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");

  const heroVisual = document.getElementById("heroVisual");
  const coffeeScene = document.getElementById("coffeeScene");

  const cursorGlow = document.querySelector(".cursor-glow");
  const revealElements = document.querySelectorAll(".reveal");
  const cards = document.querySelectorAll("[data-tilt]");

  const reservationForm = document.getElementById("reservationForm");
  const dateInput = document.getElementById("date");
  const toast = document.getElementById("toast");

  // =====================================
  // 2. LOADING SCREEN
  // =====================================

  function hideLoader() {
    if (!loader) return;

    loader.classList.add("hide");
    document.body.classList.remove("loading");
  }

  document.body.classList.add("loading");

  if (document.readyState === "complete") {
    setTimeout(hideLoader, 700);
  } else {
    window.addEventListener("load", () => {
      setTimeout(hideLoader, 700);
    }, { once: true });

    // Prevent the loader from remaining forever.
    setTimeout(hideLoader, 4000);
  }

  // =====================================
  // 3. NAVBAR SCROLL EFFECT
  // =====================================

  function updateNavbar() {
    if (!navbar) return;

    navbar.classList.toggle(
      "scrolled",
      window.scrollY > 40
    );
  }

  window.addEventListener("scroll", updateNavbar, {
    passive: true
  });

  updateNavbar();

  // =====================================
  // 4. MOBILE NAVIGATION
  // =====================================

  function closeMenu() {
    if (!navLinks || !menuToggle) return;

    navLinks.classList.remove("open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );
  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    navItems.forEach(link => {

      link.addEventListener("click", () => {
        closeMenu();
      });

    });

    // Close menu when clicking outside.

    document.addEventListener("click", event => {

      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }

    });

    // Close menu using Escape.

    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

  }

  // =====================================
  // 5. CURSOR GLOW
  // =====================================

  const hasFinePointer = window.matchMedia(
    "(pointer: fine)"
  ).matches;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (cursorGlow && hasFinePointer && !reducedMotion) {

    window.addEventListener("mousemove", event => {

      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;

    }, { passive: true });

  }

  // =====================================
  // 6. HERO 3D MOUSE MOVEMENT
  // =====================================

  if (
    heroVisual &&
    coffeeScene &&
    hasFinePointer &&
    !reducedMotion
  ) {

    heroVisual.addEventListener("mousemove", event => {

      const rect = heroVisual.getBoundingClientRect();

      const mouseX =
        (event.clientX - rect.left) / rect.width;

      const mouseY =
        (event.clientY - rect.top) / rect.height;

      const rotateY = (mouseX - 0.5) * 25;
      const rotateX = (0.5 - mouseY) * 18;

      coffeeScene.style.transform = `
        rotateY(${rotateY - 8}deg)
        rotateX(${rotateX}deg)
        translateZ(30px)
      `;

    });

    heroVisual.addEventListener("mouseleave", () => {

      coffeeScene.style.transform =
        "rotateY(-12deg) rotateX(5deg)";

    });

  }

  // =====================================
  // 7. 3D MENU CARD TILT
  // =====================================

  if (hasFinePointer && !reducedMotion) {

    cards.forEach(card => {

      card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 18;
        const rotateY = (x - centerX) / 18;

        card.style.transform = `
          perspective(900px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
          translateY(-5px)
        `;

      });

      card.addEventListener("mouseleave", () => {

        card.style.transform =
          "perspective(900px) rotateX(0deg) rotateY(0deg)";

      });

    });

  }

  // =====================================
  // 8. SCROLL REVEAL ANIMATIONS
  // =====================================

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
        rootMargin: "0px 0px -30px 0px"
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

  // =====================================
  // 9. ACTIVE NAVIGATION ON SCROLL
  // =====================================

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          const currentId = entry.target.id;

          navItems.forEach(link => {

            const linkTarget = link.getAttribute("href");

            link.classList.toggle(
              "active",
              linkTarget === `#${currentId}`
            );

          });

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

  // =====================================
  // 10. LOCAL DATE VALIDATION
  // =====================================

  function getLocalDate() {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(
      now.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
      now.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;

  }

  if (dateInput) {
    dateInput.min = getLocalDate();
  }

  // =====================================
  // 11. TOAST NOTIFICATION
  // =====================================

  let toastTimer;

  function showToast(message) {

    if (!toast) {
      alert(message);
      return;
    }

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

      toast.classList.remove("show");

    }, 3500);

  }

  // =====================================
  // 12. RESERVATION FORM
  // =====================================

  if (reservationForm) {

    reservationForm.addEventListener("submit", event => {

      event.preventDefault();

      if (!reservationForm.reportValidity()) {
        return;
      }

      const formData = new FormData(reservationForm);

      const name = String(
        formData.get("name") || ""
      ).trim();

      const phone = String(
        formData.get("phone") || ""
      ).trim();

      const date = String(
        formData.get("date") || ""
      );

      const time = String(
        formData.get("time") || ""
      );

      if (!name || !phone || !date || !time) {

        showToast("Please complete all required fields.");

        return;

      }

      if (date < getLocalDate()) {

        showToast("Please select a valid reservation date.");

        return;

      }

      showToast(
        `Details validated successfully, ${name}! Booking backend is not connected yet.`
      );

      reservationForm.reset();

      if (dateInput) {
        dateInput.min = getLocalDate();
      }

    });

  }

  // =====================================
  // 13. SMOOTH SCROLL
  // =====================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({

        behavior: reducedMotion ? "auto" : "smooth",

        block: "start"

      });

    });

  });

  // =====================================
  // 14. IMAGE FALLBACK
  // =====================================

  document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {

      img.style.backgroundColor = "#211913";
      img.style.objectFit = "contain";

    });

  });

  // =====================================
  // 15. INITIALIZATION
  // =====================================

  updateNavbar();

  console.log(
    "%c THE COFFEE HUB ",
    "background:#c58b55;color:#100d0b;padding:10px;font-weight:bold;"
  );

  console.log("Immersive website initialized successfully.");

});
// COFFEE FLAVOUR ANIMATION

(() => {
  const scene = document.querySelector("#coffeeScene");

  if (!scene) return;

  const flavors = [
    {
      name: "Caramel Latte",
      description: "Smooth milk meets rich espresso.",
      color: "#a76536",
      milk: "#fff0d8",
      label: "01 / CARAMEL"
    },
    {
      name: "Vanilla Cream",
      description: "A soft and creamy vanilla experience.",
      color: "#b58b59",
      milk: "#fff8e9",
      label: "02 / VANILLA"
    },
    {
      name: "Chocolate Bliss",
      description: "Deep chocolate with silky milk.",
      color: "#63351f",
      milk: "#f5dfc6",
      label: "03 / CHOCOLATE"
    },
    {
      name: "Mocha Dream",
      description: "Espresso blended with creamy cocoa.",
      color: "#805038",
      milk: "#f3e0c9",
      label: "04 / MOCHA"
    }
  ];

  const name = scene.querySelector("#flavorName");
  const description = scene.querySelector("#flavorDescription");
  const label = scene.querySelector("#flavorLabel");
  const dots = scene.querySelectorAll(".flavor-dot");

  let currentFlavor = 0;
  let interval;

  function changeFlavor(index) {
    currentFlavor = index;

    const flavor = flavors[index];

    scene.style.setProperty("--coffee-color", flavor.color);
    scene.style.setProperty("--milk-color", flavor.milk);

    name.textContent = flavor.name;
    description.textContent = flavor.description;
    label.textContent = flavor.label;

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    // Restart the pouring animation
    const stream = scene.querySelector(".milk-stream");
    stream.style.animation = "none";

    requestAnimationFrame(() => {
      stream.style.animation = "";
    });
  }

  function startRotation() {
    clearInterval(interval);

    interval = setInterval(() => {
      changeFlavor((currentFlavor + 1) % flavors.length);
    }, 5000);
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = Number(dot.dataset.flavor);

      changeFlavor(index);
      startRotation();
    });
  });

  changeFlavor(0);
  startRotation();
})();
