// Scroll-driven and loading animations
const ScrollAnimator = {
  initHeroAnimations() {
    const heroSection = document.querySelector(".hero");
    const logoWrapper = document.querySelector(".hero .logo-wrapper");
    const letters = document.querySelectorAll(".hero .logo-wrapper .letter");
    
    if (!heroSection || !logoWrapper || letters.length === 0) return;

    // 1. Initial logo letters slide down on load
    const preloaderOver = sessionStorage.getItem("preloaderOver") === "true";
    const entryDelay = preloaderOver ? 0.2 : 1.4;

    gsap.set(logoWrapper, { autoAlpha: 1 });
    gsap.set(letters, { yPercent: -110 });

    gsap.to(letters, {
      yPercent: 0,
      duration: 2.3,
      ease: "expo.out",
      stagger: {
        amount: 0.3,
        from: "end"
      },
      delay: entryDelay
    });

    // 2. Parallax scroll for the hero logo (scrolls slower than the section)
    gsap.timeline({
      scrollTrigger: {
        trigger: heroSection,
        scrub: true,
        start: "top top",
        end: "bottom top",
        invalidateOnRefresh: true
      }
    }).fromTo(logoWrapper, 
      { y: 0 },
      {
        y: () => heroSection.offsetHeight * 0.5,
        duration: 1,
        ease: "none"
      }
    );
  },

  initReelParallax() {
    const reelContainer = document.querySelector("#home-reel");
    const video = document.querySelector("#home-reel video");

    if (!reelContainer || !video) return;

    // Video scrolling parallax within its mask
    gsap.timeline({
      scrollTrigger: {
        trigger: reelContainer,
        scrub: true,
        start: "top bottom",
        end: "bottom top"
      }
    }).fromTo(video,
      { yPercent: -30 }, // Reduced slightly for visual consistency
      {
        yPercent: 30,
        ease: "none",
        duration: 1
      }
    );
  },

  initLineDraws() {
    const lines = document.querySelectorAll(".split");
    lines.forEach((line) => {
      ScrollTrigger.create({
        trigger: line,
        start: "top 95%",
        onEnter: () => {
          line.classList.add("show");
        },
        once: true
      });
    });
  },

  initWidgetsEntrance() {
    const widgetsWrapper = document.querySelector(".widgets__wrapper");
    const cards = document.querySelectorAll(".widgets__wrapper .enter-animation__wrapper");

    if (!widgetsWrapper || cards.length === 0) return;

    // Entrance timeline for first 7 cards
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: widgetsWrapper,
        start: "top 90%",
        once: true
      }
    });

    // Animate first 7 elements (visible viewport cards)
    const initialCards = Array.from(cards).slice(0, 7);
    const hiddenCards = Array.from(cards).slice(7);

    tl.fromTo(initialCards,
      {
        rotateX: 45,
        rotateY: 12,
        yPercent: 40,
        opacity: 0
      },
      {
        stagger: 0.1,
        duration: 1.2,
        rotateX: 0,
        rotateY: 0,
        yPercent: 0,
        opacity: 1,
        ease: "expo.out",
        onStart: () => {
          // Immediately show duplicated slider cards once animation starts
          gsap.set(hiddenCards, { opacity: 1 });
        }
      }
    );
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Give a small delay to avoid layout thrashing before setting triggers
  setTimeout(() => {
    ScrollAnimator.initHeroAnimations();
    ScrollAnimator.initReelParallax();
    ScrollAnimator.initLineDraws();
    ScrollAnimator.initWidgetsEntrance();
  }, 200);
});
