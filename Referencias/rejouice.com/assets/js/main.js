// Main Application Coordinator
const MainApp = {
  // 1. Initial header animation on page load
  animateHeaderOnLoad() {
    const header = document.querySelector(".layout-header");
    const logoWrapper = document.querySelector(".layout-header .logo-wrapper");
    const svgWrapper = document.querySelector(".layout-header .svg-wrapper");
    const taglineWords = document.querySelectorAll(".layout-header .alternative .--word");
    const menuItems = document.querySelectorAll(".layout-header .menu-item");
    const bookCta = document.querySelector(".layout-header .book");
    const menuToggle = document.querySelector(".layout-header .mobile-menu-toggle");

    if (!header) return;

    // Split text words splitting must happen first
    gsap.set(header, { autoAlpha: 1 });
    
    // Initial positions
    gsap.set(svgWrapper, { yPercent: 100 });
    gsap.set(taglineWords, { yPercent: -100, opacity: 0 });
    gsap.set([menuItems, bookCta], { yPercent: 100, opacity: 0 });
    
    // Read session to adjust preloader delay
    const preloaderOver = sessionStorage.getItem("preloaderOver") === "true";
    const delay = preloaderOver ? 0.2 : 1.4;

    const tl = gsap.timeline({ delay: delay });

    // Animate tagline words sliding down into view
    tl.to(taglineWords, {
      yPercent: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.05,
      ease: "expo.out"
    }, 0);

    // Animate navbar menu items and talk CTA sliding up into view
    tl.to([menuItems, bookCta], {
      yPercent: 0,
      opacity: 1,
      stagger: 0.07,
      duration: 1.6,
      ease: "expo.out"
    }, 0.2);

    // Animate mobile menu toggle button appearing
    if (menuToggle) {
      gsap.set(menuToggle, { opacity: 0 });
      tl.to(menuToggle, {
        opacity: 1,
        duration: 2,
        ease: "expo.out"
      }, 0);
    }
  },

  // 2. ScrollTrigger to swap Logo SVG and Alternative Tagline
  initLogoSwapScrollTrigger() {
    const homeReel = document.querySelector("#home-reel");
    const svgWrapper = document.querySelector(".layout-header .svg-wrapper");
    const alternative = document.querySelector(".layout-header .alternative");
    const taglineWords = document.querySelectorAll(".layout-header .alternative .--word");

    if (!homeReel || !svgWrapper || !alternative) return;

    // Swap Timeline
    function logoToSVG() {
      const tl = gsap.timeline({ defaults: { overwrite: "auto", ease: "expo.out", duration: 0.7 } });
      gsap.set(svgWrapper, { autoAlpha: 1 });
      tl.to(svgWrapper, { yPercent: 0 }, 0);
      tl.to(taglineWords, { yPercent: -100 }, 0);
    }

    function logoToTagline() {
      const tl = gsap.timeline({ defaults: { overwrite: "auto", ease: "expo.out", duration: 0.7 } });
      tl.to(svgWrapper, { yPercent: 100 }, 0);
      tl.to(taglineWords, { yPercent: 0 }, 0);
    }

    // ScrollTrigger definition
    ScrollTrigger.create({
      trigger: homeReel,
      start: "top top",
      onEnter: logoToSVG,
      onLeaveBack: logoToTagline
    });
  },

  // 3. Infinite marquees: duplicate the item set once, tween the container to -50%.
  //    `.drag` marquees additionally get GSAP Draggable with inertia + a slow autoplay.
  initMarquees() {
    document.querySelectorAll(".marquee__container").forEach((track) => {
      const items = track.querySelectorAll(".marquee-item");
      if (items.length < 1) return;
      if (!track.dataset.cloned) {
        items.forEach((item) => track.appendChild(item.cloneNode(true)));
        track.dataset.cloned = "true";
      }

      const isDraggable = track.classList.contains("drag");
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: isDraggable ? 46 : 26,
        ease: "none",
        repeat: -1
      });

      track.addEventListener("mouseenter", () => tween.timeScale(0.15));
      track.addEventListener("mouseleave", () => tween.timeScale(1));

      if (isDraggable && typeof Draggable !== "undefined") {
        gsap.set(track, { xPercent: 0 });
        let bound = 0;
        requestAnimationFrame(() => {
          bound = track.scrollWidth / 2;
        });
        Draggable.create(track, {
          type: "x",
          inertia: typeof InertiaPlugin !== "undefined",
          onPress() {
            tween.pause();
          },
          onDrag() {
            let x = gsap.getProperty(track, "x");
            if (bound && Math.abs(x) > bound) {
              gsap.set(track, { x: x % bound });
            }
          },
          onDragEnd() {
            tween.resume();
          }
        });
      }
    });
  },

  // 4. Preloader word-by-word reveal, then hand off to the hero entrance timeline
  initPreloader() {
    const preloader = document.querySelector(".preloader");
    if (!preloader) return;

    if (sessionStorage.getItem("preloaderOver") === "true") {
      preloader.style.display = "none";
      return;
    }

    const words = preloader.querySelectorAll(".word");
    const title = preloader.querySelector(".content-title");

    const finish = () => {
      sessionStorage.setItem("preloaderOver", "true");
      preloader.style.display = "none";
    };

    if (!words.length) {
      setTimeout(finish, 900);
      return;
    }

    gsap.set(title, { autoAlpha: 1 });
    gsap.set(words, { yPercent: 115, opacity: 0 });

    gsap
      .timeline({ onComplete: finish })
      .to(words, {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.09,
        delay: 0.2
      })
      .to({}, { duration: 0.4 })
      .to(preloader, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "+=0.05");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MainApp.initPreloader();

  setTimeout(() => {
    MainApp.animateHeaderOnLoad();
    MainApp.initLogoSwapScrollTrigger();
    MainApp.initMarquees();
  }, 100);
});

// Refresh triggers when layout loaded
window.addEventListener("load", () => {
  ScrollTrigger.refresh();
});
