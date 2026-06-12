const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector(".primary-nav");
const navLinks = document.querySelectorAll(".primary-nav a");
const bookingForm = document.querySelector("#booking-form");
const formNote = document.querySelector("#form-note");
const revealItems = document.querySelectorAll(".reveal");

navToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("is-open");
  document.body.classList.toggle("nav-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(bookingForm);
  const name = data.get("name") || "Klient";
  const service = data.get("service") || "wybrana usługa";
  const stylist = data.get("stylist") || "wybrany fryzjer";
  const date = data.get("date") || "wybrany dzień";
  const time = data.get("time") || "wybrana godzina";

  formNote.textContent = `${name}, przykładowa rezerwacja: ${service}, ${stylist}, ${date} o ${time}. Przypomnienia SMS i WhatsApp są pokazane tylko wizualnie.`;
  bookingForm.classList.add("submitted");
});

const revealVisibleItems = () => {
  revealItems.forEach((item) => item.classList.add("is-visible"));
};

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealVisibleItems();
}
