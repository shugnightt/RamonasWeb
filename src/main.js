import "./style.css";

import Swiper from "swiper";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

const heroSwiper = new Swiper(".hero-slider .swiper", {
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