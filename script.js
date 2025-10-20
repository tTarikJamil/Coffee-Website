const MenuOpenButton = document.querySelector("#menu-open-btn");
MenuOpenButton.addEventListener("click", () => {
  document.body.classList.toggle("show-menu");
});

const MenuCloseButton = document.querySelector("#menu-close-btn");
MenuCloseButton.addEventListener("click", () => {
  document.body.classList.remove("show-menu");
});
const navlinks = document.querySelectorAll(".nav-menu .nav-link");
navlinks.forEach((e) => {
  e.addEventListener("click", () =>
    document.body.classList.remove("show-menu")
  );
});

const swiper = new Swiper(".slider-wrapper", {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
