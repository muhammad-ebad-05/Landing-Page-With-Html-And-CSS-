
document.addEventListener("DOMContentLoaded", () => {

  // FLAVOUR SWITCHING

  const cards = document.querySelectorAll(".flavour-card");
  const selected = document.getElementById("selectedFlavour");
  const coffee = document.querySelector(".coffee-surface");
  const latte = document.querySelector(".latte-art");
  const milk = document.querySelector(".milk-stream");

  const flavours = {
    vanilla: {
      name: "Vanilla Dream",
      coffee: "radial-gradient(ellipse,#c49a69,#754323 75%)",
      latte: "#f0d9b4",
      milk: "#fff4dd"
    },
    chocolate: {
      name: "Chocolate Bliss",
      coffee: "radial-gradient(ellipse,#8c492b,#32150d 75%)",
      latte: "#c58a5b",
      milk: "#e7c5a6"
    },
    caramel: {
      name: "Golden Caramel",
      coffee: "radial-gradient(ellipse,#c28a4d,#5a2b13 75%)",
      latte: "#f2c47c",
      milk: "#f7dfb5"
    }
  };

  cards.forEach(card => {
    card.addEventListener("click", () => {
      const settings = flavours[card.dataset.flavour];
      if (!settings) return;

      cards.forEach(item => item.classList.remove("active"));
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

  // 3D CUP MOUSE MOVEMENT

  const stage = document.getElementById("coffeeStage");
  const cup = document.getElementById("cupWrapper");

  stage.addEventListener("mousemove", event => {
    if (window.innerWidth <= 750) return;

    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    cup.style.setProperty("--rx", `${(0.5-y)*15}deg`);
    cup.style.setProperty("--ry", `${(x-0.5)*25}deg`);
  });

  stage.addEventListener("mouseleave", () => {
    cup.style.setProperty("--rx", "0deg");
    cup.style.setProperty("--ry", "0deg");
  });

  // SCROLL ZOOM

  let scrollFrame = false;

  window.addEventListener("scroll", () => {
    if (scrollFrame) return;

    scrollFrame = true;

    requestAnimationFrame(() => {
      const rect = stage.getBoundingClientRect();

      const progress = Math.max(0, Math.min(1,
        (window.innerHeight - rect.top) /
        (window.innerHeight + rect.height)
      ));

      cup.style.setProperty("--scale", 1 + progress * .15);

      scrollFrame = false;
    });
  }, { passive: true });

  // BOOKING FORM

  const form = document.getElementById("bookingForm");
  const dateInput = document.getElementById("bookingDate");
  const message = document.getElementById("formMessage");

  const today = new Date();
  const localDate = [
    today.getFullYear(),
    String(today.getMonth()+1).padStart(2,"0"),
    String(today.getDate()).padStart(2,"0")
  ].join("-");

  dateInput.min = localDate;

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const name = document.getElementById("guestName").value.trim();
    const email = document.getElementById("guestEmail").value.trim();
    const date = dateInput.value;
    const time = document.getElementById("bookingTime").value;
    const guests = document.getElementById("guestCount").value;
    const note = document.getElementById("bookingNote").value.trim();

    const subject = encodeURIComponent("BREW Table Reservation Request");

    const body = encodeURIComponent(
      `Reservation request\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Date: ${date}\n` +
      `Time: ${time}\n` +
      `Guests: ${guests}\n` +
      `Special request: ${note}`
    );

    message.textContent =
      "Opening your email app to send the reservation request...";

    window.location.href =
      `mailto:hello@brewcoffee.com?subject=${subject}&body=${body}`;
  });

});
