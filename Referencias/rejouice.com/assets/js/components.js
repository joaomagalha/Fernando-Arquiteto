// Clock tick, mobile menu toggles, and showreel popup controls
const ComponentControllers = {
  // 1. Ticking analog clock (San Diego) + digital readouts for both office rows
  initClocks() {
    const clock = document.querySelector(".clock__wrapper");
    if (!clock) return;

    const secondsNeedle = clock.querySelector(".needle.seconds");
    const minutesNeedle = clock.querySelector(".needle.minutes");
    const hoursNeedle = clock.querySelector(".needle.hours");

    const offices = [
      { tz: "America/Los_Angeles" }, // San Diego
      { tz: "Europe/Paris" }
    ];

    const formatTime = (tz) =>
      new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: tz
      })
        .format(new Date())
        .replace(/\s/g, "");

    function tick() {
      const sd = new Date(new Date().toLocaleString("en-US", { timeZone: offices[0].tz }));
      const seconds = sd.getSeconds();
      const minutes = sd.getMinutes();
      const hours = sd.getHours() % 12;

      const secAngle = seconds * 6;
      const minAngle = minutes * 6 + seconds * 0.1;
      const hourAngle = hours * 30 + minutes * 0.5;

      if (secondsNeedle) secondsNeedle.style.transform = `translate(-50%, -100%) rotate(${secAngle}deg)`;
      if (minutesNeedle) minutesNeedle.style.transform = `translate(-50%, -100%) rotate(${minAngle}deg)`;
      if (hoursNeedle) hoursNeedle.style.transform = `translate(-50%, -100%) rotate(${hourAngle}deg)`;

      document.querySelectorAll(".office__wrapper").forEach((office) => {
        const tz = offices[office.dataset.office === "paris" ? 1 : 0].tz;
        const timeEl = office.querySelector("[data-office-time]");
        if (timeEl) timeEl.textContent = formatTime(tz);
      });
    }

    setInterval(tick, 1000);
    tick(); // run initial tick

    if (hoursNeedle) hoursNeedle.classList.add("show");

    // Office hover highlight
    document.querySelectorAll(".office__wrapper").forEach((office) => {
      office.addEventListener("mouseenter", () => {
        document.querySelectorAll(".office__wrapper").forEach((o) => o.classList.remove("active"));
        office.classList.add("active");
      });
    });
  },

  // 2. Cross-fading image switchers used inside "at a glance" widget cards
  initImageSwitchers() {
    document.querySelectorAll(".image-switcher__wrapper").forEach((switcher) => {
      const frames = Array.from(switcher.querySelectorAll(".media__wrapper"));
      if (frames.length < 2) return;

      let index = Math.max(frames.findIndex((f) => f.classList.contains("active")), 0);

      setInterval(() => {
        frames[index].classList.remove("active");
        frames[index].classList.add("last");
        index = (index + 1) % frames.length;
        frames[index].classList.remove("last");
        frames[index].classList.add("active");
      }, 2600);
    });
  },

  // 3. Vertical word cycler for the "industries we work with" widget
  initIndustriesTicker() {
    document.querySelectorAll(".industries-ticker").forEach((ticker) => {
      const items = Array.from(ticker.querySelectorAll(".title"));
      if (items.length < 2) return;

      let current = Math.max(items.findIndex((el) => el.classList.contains("is-current")), 0);
      gsap.set(items, { yPercent: (i) => (i === current ? 0 : 100), opacity: (i) => (i === current ? 1 : 0) });

      setInterval(() => {
        const next = (current + 1) % items.length;
        gsap.to(items[current], { yPercent: -100, opacity: 0, duration: 0.6, ease: "power2.inOut" });
        gsap.fromTo(items[next], { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "power2.inOut" });
        items[current].classList.remove("is-current");
        items[next].classList.add("is-current");
        current = next;
      }, 1900);
    });
  },

  // 2. Mobile Menu toggle triggers (Menu / Close sliding label animations)
  initMobileMenu() {
    const menuToggle = document.querySelector(".mobile-menu-toggle button");
    const mobileMenu = document.querySelector(".mobile-menu");
    const overlay = document.querySelector(".menu-overlay");
    
    if (!menuToggle || !mobileMenu || !overlay) return;

    const labelMenu = menuToggle.querySelector(".label-menu");
    const labelClose = menuToggle.querySelector(".label-close");

    let isOpen = false;

    function toggleMenu() {
      isOpen = !isOpen;

      if (isOpen) {
        // Open
        mobileMenu.classList.add("active");
        overlay.classList.add("active");
        labelMenu.style.transform = "translateY(160%)";
        labelClose.style.transform = "translateY(0%)";
        if (window.lenis) window.lenis.stop(); // stop main scrolling
      } else {
        // Close
        mobileMenu.classList.remove("active");
        overlay.classList.remove("active");
        labelMenu.style.transform = "translateY(0%)";
        labelClose.style.transform = "translateY(-160%)";
        if (window.lenis) window.lenis.start(); // restore main scrolling
      }
    }

    menuToggle.addEventListener("click", toggleMenu);
    overlay.addEventListener("click", toggleMenu);
  },

  // 3. Full screen video showreel overlay controller
  initShowreel() {
    const reelTrigger = document.querySelector("#home-reel");
    const showreelModal = document.querySelector(".full-showreel");
    
    if (!reelTrigger || !showreelModal) return;

    const video = showreelModal.querySelector("video");
    const closeBtn = showreelModal.querySelector(".close-mobile");
    const playIcon = showreelModal.querySelector(".video-state .icon:not(.pause-icon)");
    const pauseIcon = showreelModal.querySelector(".video-state .pause-icon");
    const muteIcon = showreelModal.querySelector(".sound-icons svg:not(.active)"); // mutes
    const soundIcon = showreelModal.querySelector(".sound-icons svg.active"); // unmutes
    const videoBar = showreelModal.querySelector(".video-bar");

    // Open showreel modal
    reelTrigger.addEventListener("click", () => {
      showreelModal.classList.add("active");
      if (video) {
        video.currentTime = 0;
        video.play().catch((e) => console.log("Video auto play prevented", e));
      }
      if (window.lenis) window.lenis.stop();
    });

    // Close showreel modal helper
    function closeShowreel() {
      showreelModal.classList.remove("active");
      if (video) {
        video.pause();
      }
      if (window.lenis) window.lenis.start();
    }

    // Close on overlay click or close button click
    showreelModal.addEventListener("click", (e) => {
      // Prevent closing if clicking inside video controls
      if (e.target.closest(".video-overlay") || e.target.closest("video")) return;
      closeShowreel();
    });
    
    if (closeBtn) closeBtn.addEventListener("click", closeShowreel);

    // Play / Pause video control click
    const stateBtn = showreelModal.querySelector(".video-state");
    if (stateBtn && video) {
      stateBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (video.paused) {
          video.play();
          playIcon.classList.remove("active");
          pauseIcon.classList.add("active");
        } else {
          video.pause();
          playIcon.classList.add("active");
          pauseIcon.classList.remove("active");
        }
      });
    }

    // Toggle sound icon click
    const soundBtn = showreelModal.querySelector(".sound-icons");
    if (soundBtn && video) {
      soundBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        video.muted = !video.muted;
        
        const soundSvgs = soundBtn.querySelectorAll("svg");
        soundSvgs.forEach((svg) => svg.classList.toggle("active"));
      });
    }

    // Video scrubbing progress bar click
    if (videoBar && video) {
      videoBar.addEventListener("click", (e) => {
        e.stopPropagation();
        const barRect = videoBar.getBoundingClientRect();
        const clickPercent = (e.clientX - barRect.left) / barRect.width;
        video.currentTime = clickPercent * video.duration;
      });
      
      // Update scrubbing progress CSS variable
      video.addEventListener("timeupdate", () => {
        const progress = video.currentTime / video.duration;
        videoBar.style.setProperty("--progress", progress);
      });
    }

    // Keyboard Space to Play/Pause when modal open
    window.addEventListener("keydown", (e) => {
      if (showreelModal.classList.contains("active") && video) {
        if (e.code === "Space") {
          e.preventDefault();
          if (video.paused) video.play();
          else video.pause();
        }
      }
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  ComponentControllers.initClocks();
  ComponentControllers.initImageSwitchers();
  ComponentControllers.initIndustriesTicker();
  ComponentControllers.initMobileMenu();
  ComponentControllers.initShowreel();
});
