import "./style.css";

import Swiper from "swiper";
import {
  Autoplay,
  EffectFade,
  Navigation,
  Pagination,
  Keyboard,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/navigation";

const heroSliderElement = document.querySelector(".hero-slider .swiper");

if (heroSliderElement) {
  new Swiper(heroSliderElement, {
    modules: [Autoplay, EffectFade],

    loop: true,
    effect: "fade",
    slidesPerView: 1,
    speed: 1400,
    centeredSlides: true,

    fadeEffect: {
      crossFade: true,
    },

    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
  });
}

const bookingForm = document.querySelector("#booking-form");

if (bookingForm) {
  const status = bookingForm.querySelector(".form-status");
  const submitButton = bookingForm.querySelector("button[type='submit']");

  const setStatus = (message, ok) => {
    if (!status) return;
    status.textContent = message;
    status.classList.remove("hidden");
    status.style.color = ok ? "#7CFFB2" : "#ff7a90";
  };

  bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (submitButton) submitButton.disabled = true;
    setStatus("Отправляем…", true);

    try {
      await fetch(bookingForm.dataset.formAction, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams(new FormData(bookingForm)),
      });

      bookingForm.reset();
      setStatus("Спасибо! Заявка отправлена, мы свяжемся с вами.", true);
    } catch (error) {
      setStatus(
        "Не удалось отправить. Попробуйте ещё раз или напишите нам в Telegram.",
        false
      );
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}

const portfolioSliders = document.querySelectorAll(".portfolio-swiper");

portfolioSliders.forEach((slider) => {
  const slidesCount = slider.querySelectorAll(".swiper-slide").length;

  new Swiper(slider, {
    modules: [Navigation, Pagination, Keyboard],

    slidesPerView: 1,
    speed: 550,
    loop: slidesCount > 1,
    grabCursor: true,
    watchOverflow: true,
    allowTouchMove: slidesCount > 1,

    pagination: {
      el: slider.querySelector(".swiper-pagination"),
      clickable: true,
      dynamicBullets: slidesCount > 3,
    },

    navigation: {
      prevEl: slider.querySelector(".portfolio-button-prev"),
      nextEl: slider.querySelector(".portfolio-button-next"),
    },

    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
  });
});