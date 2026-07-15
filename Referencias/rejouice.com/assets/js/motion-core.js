// Math and Physics helpers for ultra-smooth motion
const MathUtils = {
  // Eased Dampening function to approximate frame-rate independent interpolation
  Damp(current, target, lambda, dt) {
    return current + (target - current) * (1 - Math.exp(-lambda * dt));
  },
  
  // Clamp value between min and max
  Clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  },
  
  // Map value from one range to another
  mapRange(value, inMin, inMax, outMin, outMax) {
    return outMin + ((value - inMin) * (outMax - outMin)) / (inMax - inMin);
  }
};

// Initialize Smooth Scroll (Lenis) and integrate with GSAP ScrollTrigger
function initSmoothScroll() {
  if (typeof Lenis === 'undefined') {
    console.warn("Lenis smooth scroll is not loaded.");
    return null;
  }
  
  const lenis = new Lenis({
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    syncTouch: false,
    touchInertiaMultiplier: 35
  });

  // Connect Lenis to ScrollTrigger
  lenis.on('scroll', () => {
    ScrollTrigger.update();
  });

  // Ticker for Lenis raf
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  // Disable lag smoothing to prevent visual jumps
  gsap.ticker.lagSmoothing(0);

  // Bind lenis globally so other modules can interface with it (e.g. stop scroll on modals)
  window.lenis = lenis;
  return lenis;
}

// Register GSAP plugins
function registerGSAP() {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  } else {
    console.error("GSAP or ScrollTrigger CDNs are not loaded.");
  }
}

// Initialized on load
document.addEventListener("DOMContentLoaded", () => {
  registerGSAP();
  initSmoothScroll();
});
