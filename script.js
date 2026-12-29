
const cup = document.querySelector(".coffee-cup");
const heroVisual = document.querySelector(".hero-visual");

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 3D coffee cup mouse animation
if (window.matchMedia("(hover: hover)").matches) {
  heroVisual.addEventListener("mousemove", (event) => {
    const rect = heroVisual.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    cup.style.transform =
      `rotateY(${x * 25}deg) rotateX(${-y * 20}deg)`;
  });

  heroVisual.addEventListener("mouseleave", () => {
    cup.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

// Flavour selection
const flavourCards = document.querySelectorAll(".flavour-card");
const flavourMessage = document.getElementById("flavourMessage");

flavourCards.forEach(card => {
  card.addEventListener("click", () => {
    flavourCards.forEach(item => item.classList.remove("active"));

    card.classList.add("active");

    const flavour = card.dataset.flavour;
    flavourMessage.textContent = `Currently exploring: ${flavour}`;
  });
});

// Scroll animation for coffee cup
window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY;

  if (scrollPosition < window.innerHeight) {
    const rotation = Math.min(scrollPosition * 0.04, 20);
    const scale = Math.max(1 - scrollPosition * 0.0003, 0.85);

    cup.style.scale = scale;
    cup.style.rotate = `${rotation}deg`;
  }
});

// Booking form
const bookingForm = document.getElementById("bookingForm");
const bookingDate = document.getElementById("bookingDate");
const formMessage = document.getElementById("formMessage");

// Prevent selecting a past date
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    return;
  }

  const name = document.getElementById("guestName").value.trim();
  const email = document.getElementById("guestEmail").value.trim();
  const date = bookingDate.value;
  const time = document.getElementById("bookingTime").value;
  const guests = document.getElementById("guests").value;
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent("BREW Table Reservation Request");

  const body = encodeURIComponent(
    `Hello BREW,\n\nI would like to request a table reservation.\n\n` +
    `Name: ${name}\n` +
    `Email: ${email}\n` +
    `Date: ${date}\n` +
    `Time: ${time}\n` +
    `Guests: ${guests}\n` +
    `Special Request: ${message || "None"}\n\n` +
    `Please confirm availability.`
  );

  formMessage.textContent =
    "Your email app will open with your reservation request. The booking is not confirmed until the cafe replies.";

  window.location.href =
    `mailto:hello@brewcoffee.com?subject=${subject}&body=${body}`;
});
