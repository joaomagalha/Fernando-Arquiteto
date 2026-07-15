/**
 * scroll-reveal.js
 * Unified IntersectionObserver scroll-reveal + testimonials carousel.
 * Used in: services catalog, standard of care, process, lifestyle,
 *          testimonials (carousel + reveal), final conversion.
 */
(function () {
  'use strict';

  /* --- Generic scroll-reveal helper --- */
  function revealOnScroll(selector) {
    var items = document.querySelectorAll(selector);
    if (!items.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });
    items.forEach(function (item) { observer.observe(item); });
  }

  /* Reveal all sections */
  revealOnScroll('.service-catalog-reveal');
  revealOnScroll('.standard-care-reveal');
  revealOnScroll('.process-reveal');
  revealOnScroll('.lifestyle-reveal');
  revealOnScroll('.final-conversion-reveal');

  /* --- Testimonials carousel --- */
  var track = document.getElementById('testimonialsCarouselTrack');
  var prevBtn = document.getElementById('testimonialsPrev');
  var nextBtn = document.getElementById('testimonialsNext');
  var indicators = document.querySelectorAll('.testimonials-indicator');
  var revealItems = document.querySelectorAll('.testimonials-reveal');

  /* Reveal testimonial section items */
  if (revealItems.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  if (!track || !prevBtn || !nextBtn || !indicators.length) return;

  var currentSlide = 0;
  var totalSlides = indicators.length;
  var autoPlay;

  function updateCarousel() {
    track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
    indicators.forEach(function (indicator, index) {
      indicator.classList.toggle('is-active', index === currentSlide);
    });
  }

  function goToSlide(index) { currentSlide = index; updateCarousel(); }
  function nextSlide() { currentSlide = (currentSlide + 1) % totalSlides; updateCarousel(); }
  function prevSlide() { currentSlide = (currentSlide - 1 + totalSlides) % totalSlides; updateCarousel(); }
  function startAutoPlay() { stopAutoPlay(); autoPlay = setInterval(nextSlide, 5200); }
  function stopAutoPlay() { if (autoPlay) clearInterval(autoPlay); }

  nextBtn.addEventListener('click', function () { nextSlide(); startAutoPlay(); });
  prevBtn.addEventListener('click', function () { prevSlide(); startAutoPlay(); });
  indicators.forEach(function (indicator, index) {
    indicator.addEventListener('click', function () { goToSlide(index); startAutoPlay(); });
  });

  var carouselWrap = track.closest('.testimonials-carousel-wrap');
  if (carouselWrap) {
    carouselWrap.addEventListener('mouseenter', stopAutoPlay);
    carouselWrap.addEventListener('mouseleave', startAutoPlay);
  }

  updateCarousel();
  startAutoPlay();
})();