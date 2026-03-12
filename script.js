/* FAQ TOGGLE */

document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    item.classList.toggle("active");
  });
});

/* APPLICATION CARD SLIDER */

const slider = document.querySelector(".app-slider");
const cards = document.querySelectorAll(".app-card");
const nextBtn = document.querySelector(".arrow-right");
const prevBtn = document.querySelector(".arrow-left");

let index = 0;

const cardWidth = 420;
const gap = 24;
const moveAmount = cardWidth + gap;

nextBtn.addEventListener("click", () => {
  if (index < cards.length - 1) {
    index++;
    slider.style.transform = `translateX(-${index * moveAmount}px)`;
  }
});

prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
    slider.style.transform = `translateX(-${index * moveAmount}px)`;
  }
});

/* TESTIMONIAL AUTO LOOP */

const track = document.querySelector(".testimonial-track");

if (track) {
  // duplicate cards for infinite scroll
  track.innerHTML += track.innerHTML;

  let position = 0;
  const speed = 0.3;

  function moveTestimonials() {
    position -= speed;

    if (Math.abs(position) >= track.scrollWidth / 2) {
      position = 0;
    }

    track.style.transform = `translateX(${position}px)`;

    requestAnimationFrame(moveTestimonials);
  }

  moveTestimonials();
}
// popup for downloaddatasheet
// MODEL 1
const modal = document.getElementById("datasheetModal");
const openBtn = document.getElementById("datasheetBtn");
const closeBtn = document.getElementById("modalClose");

openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
// MODEL 2
const openBtn2 = document.getElementById("openCallback");
const modal2 = document.getElementById("callbackModal");
const closeBtn2 = document.querySelector(".callback-close");

openBtn2.addEventListener("click", () => {
  modal2.style.display = "flex";
});

closeBtn2.addEventListener("click", () => {
  modal2.style.display = "none";
});

/* MOBILE NAV TOGGLE (ADDED) */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});
