// Single place for confirmed operating hours, address, and directions URL.
const restaurantConfig = {
  openingHours: "08.00–18.00 WIB",
  address: "Address to be added",
  directionsUrl: ""
};
document.querySelectorAll('[data-config="openingHours"]').forEach(node => { node.textContent = restaurantConfig.openingHours; });
document.querySelectorAll('[data-config="address"]').forEach(node => { node.textContent = restaurantConfig.address; });

// Enable directions only after an actual client URL is entered above.
document.querySelectorAll("[data-directions]").forEach(link => {
  if (restaurantConfig.directionsUrl) {
    link.href = restaurantConfig.directionsUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.classList.remove("is-disabled");
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
  } else {
    link.classList.add("is-disabled");
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("tabindex", "-1");
    link.addEventListener("click", event => event.preventDefault());
  }
});

// Reveal content as it enters the viewport, with a fallback for older browsers.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealElements.forEach(element => observer.observe(element));
} else revealElements.forEach(element => element.classList.add("visible"));

// Local demo validation only; the form is not connected to a booking service.
const reservationForm = document.querySelector("#reservation-form");
if (reservationForm) {
  const date = reservationForm.querySelector('[name="date"]');
  const today = new Date();
  date.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  reservationForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!reservationForm.reportValidity()) return;
    document.querySelector("#form-message").textContent = "Details checked. This demo does not send or confirm a reservation. Please contact the restaurant to confirm availability.";
  });
}
