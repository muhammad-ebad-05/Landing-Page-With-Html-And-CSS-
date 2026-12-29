
document.addEventListener("DOMContentLoaded", () => {

  const stage = document.getElementById("coffeeStage");
  const cup = document.getElementById("cupWrapper");

  const cards = document.querySelectorAll(".flavour-card");
  const selected = document.getElementById("selectedFlavour");

  const coffee = document.querySelector(".coffee-surface");
  const latte = document.querySelector(".latte-art");
  const milk = document.querySelector(".milk-stream");

  // FLAVOUR CONFIGURATION

  const flavours = {
    vanilla: {
      name: "Vanilla Dream",
      coffee: "radial-gradient(ellipse, #c49a69, #754323 75%)",
      latte: "#f0d9b4",
      milk: "#fff4dd"
    },

    chocolate: {
      name: "Chocolate Bliss",
      coffee: "radial-gradient(ellipse, #8c492b, #32150d 75%)",
      latte: "#c58a5b",
      milk: "#e7c5a6"
    },

    caramel: {
      name: "Golden Caramel",
      coffee: "radial-gradient(ellipse, #c28a4d, #5a2b13 75%)",
      latte: "#f2c47c",
      milk: "#f7dfb5"
    }
  };

  // FLAVOUR BUTTONS

  cards.forEach((card) => {

    card.addEventListener("click", () => {

      const flavour = card.dataset.flavour;
      const settings = flavours[flavour];

      if (!settings) return;

      cards.forEach((item) => {
        item.classList.remove("active");
      });

      card.classList.add("active");

      selected.textContent = settings.name;

      coffee.style.opacity = "0";

      setTimeout(() => {

        coffee.style.background = settings.coffee;
        latte.style.background = settings.latte;
        milk.style.background =
          `linear-gradient(${settings.milk}, #cbbca6)`;

        coffee.style.opacity = "1";

      }, 250);

    });

  });

  // MOUSE-BASED 3D CUP ROTATION

  stage.addEventListener("mousemove", (event) => {

    if (window.innerWidth <= 850) return;

    const rect = stage.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 25;
    const rotateX = (0.5 - y) * 15;

    cup.style.setProperty("--rotate-x", `${rotateX}deg`);
    cup.style.setProperty("--rotate-y", `${rotateY}deg`);

  });

  stage.addEventListener("mouseleave", () => {

    cup.style.setProperty("--rotate-x", "0deg");
    cup.style.setProperty("--rotate-y", "0deg");

  });

  // SCROLL ANIMATION

  let ticking = false;

  function updateScroll() {

    const rect = stage.getBoundingClientRect();

    const progress = Math.max(
      0,
      Math.min(1, (window.innerHeight - rect.top) /
      (window.innerHeight + rect.height))
    );

    const scale = 1 + progress * 0.2;
    const rotation = progress * 35;

    cup.style.setProperty("--cup-scale", scale);
    cup.style.setProperty(
      "--rotate-y",
      `${rotation}deg`
    );

    ticking = false;
  }

  window.addEventListener("scroll", () => {

    if (!ticking) {
      window.requestAnimationFrame(updateScroll);
      ticking = true;
    }

  }, { passive: true });

  updateScroll();

});
