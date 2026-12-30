export function initPromoSlider() {
  const sliderEl = document.querySelector('.promo-swiper');
  if (!sliderEl || typeof window.Swiper === 'undefined') {
    return null;
  }

  return new window.Swiper(sliderEl, {
    loop: true,
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.promo-swiper .swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.promo-swiper .swiper-button-next',
      prevEl: '.promo-swiper .swiper-button-prev',
    },
  });
}

initPromoSlider();