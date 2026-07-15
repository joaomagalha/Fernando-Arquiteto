// Mouse and cursor hover interactions
const HoverInteractions = {
  // 1. Custom cursor following mouse
  initCustomCursor() {
    const cursor = document.querySelector(".cursor__wrapper");
    if (!cursor) return;

    const cursorText = cursor.querySelector(".text__wrapper > div");
    
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let current = { x: mouse.x, y: mouse.y };
    
    // Track mouse coordinates globally
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    let lastTime = performance.now();
    
    // Animation loop for custom cursor damping
    function updateCursor() {
      const now = performance.now();
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      // Damp position
      current.x = MathUtils.Damp(current.x, mouse.x, 8, dt);
      current.y = MathUtils.Damp(current.y, mouse.y, 8, dt);

      // Apply coordinates (offsetting 50% height and width to center the cursor dot)
      cursor.style.transform = `translate3d(${current.x}px, ${current.y}px, 0px)`;
      cursor.style.display = "flex";

      requestAnimationFrame(updateCursor);
    }
    
    requestAnimationFrame(updateCursor);

    // Custom cursor text triggers depending on hovered sections
    const showreelArea = document.querySelector("#home-reel");
    const fullShowreelModal = document.querySelector(".full-showreel");

    if (showreelArea) {
      showreelArea.addEventListener("mouseenter", () => {
        cursorText.textContent = "Play Reel";
      });
      showreelArea.addEventListener("mouseleave", () => {
        cursorText.textContent = "";
      });
    }

    if (fullShowreelModal) {
      fullShowreelModal.addEventListener("mouseenter", () => {
        cursorText.textContent = "Close";
      });
      fullShowreelModal.addEventListener("mouseleave", () => {
        cursorText.textContent = "";
      });
    }
  },

  // 2. Featured works hover images following mouse (stretches, crops, parallax)
  initFeaturedWorksHover() {
    const hoverWrappers = document.querySelectorAll(".featured-works-hover__wrapper");
    
    hoverWrappers.forEach((wrapper) => {
      const hoverImage = wrapper.querySelector(".hover-image");
      const textSpan = wrapper.querySelector(".anime__wrapper span");
      const video = wrapper.querySelector(".media video");
      
      if (!hoverImage || !textSpan) return;

      let rect = wrapper.getBoundingClientRect();
      
      // Update coordinates on resize
      window.addEventListener("resize", () => {
        rect = wrapper.getBoundingClientRect();
      });

      let mouse = { x: rect.width / 2, y: rect.height / 2 };
      let current = { x: mouse.x, y: mouse.y };
      let active = false;

      wrapper.addEventListener("mouseenter", (e) => {
        active = true;
        rect = wrapper.getBoundingClientRect();
      });

      wrapper.addEventListener("mousemove", (e) => {
        // Normalize mouse coordinates relative to card center
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      });

      wrapper.addEventListener("mouseleave", () => {
        active = false;
      });

      let lastTime = performance.now();

      function updateHoverBubble() {
        if (!active) {
          requestAnimationFrame(updateHoverBubble);
          return;
        }

        const now = performance.now();
        const dt = (now - lastTime) / 1000;
        lastTime = now;

        // Damp position coordinates
        current.x = MathUtils.Damp(current.x, mouse.x, 8, dt);
        current.y = MathUtils.Damp(current.y, mouse.y, 8, dt);

        // Calculate translation offset
        const targetX = current.x - hoverImage.offsetWidth / 2;
        const targetY = current.y - hoverImage.offsetHeight / 2;

        hoverImage.style.transform = `translate3d(${targetX}px, ${targetY}px, 0px)`;
        
        // Inner text slide offset depending on drag position
        const textOffsetRatio = (current.x - rect.width / 2) / rect.width;
        textSpan.style.transform = `translate3d(${-textOffsetRatio * hoverImage.offsetWidth * 0.4}px, 0px, 0px)`;

        // Inner video parallax
        if (video) {
          const videoOffsetRatio = (current.x - rect.width / 2) / rect.width;
          video.style.transform = `scale(1.1) translate3d(${-videoOffsetRatio * 9}%, 0px, 0px)`;
        }

        requestAnimationFrame(updateHoverBubble);
      }

      requestAnimationFrame(updateHoverBubble);
    });
  },

  // 3. Stagger transition delays for linkHover characters (wave effect on hover)
  initStaggerLinkHovers() {
    const links = document.querySelectorAll(".link-hover .wrapper");
    links.forEach((link) => {
      const chars = link.querySelectorAll(".--char");
      chars.forEach((char, index) => {
        char.style.transitionDelay = `${index * 0.02}s`;
      });
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Delayed init to let elements render and position in layout
  setTimeout(() => {
    HoverInteractions.initCustomCursor();
    HoverInteractions.initFeaturedWorksHover();
    HoverInteractions.initStaggerLinkHovers();
  }, 100);
});
