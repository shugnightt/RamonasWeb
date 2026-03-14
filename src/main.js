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