// Text splitting and entrance reveal animations using GSAP and ScrollTrigger
const TextAnimator = {
  // Split text into words and wrap them for overflow-hidden reveal while preserving HTML tags (like <a>)
  splitText(element) {
    if (!element) return [];
    
    const wordSpans = [];
    
    function processNode(node) {
      if (node.nodeType === 3) { // Text Node
        const text = node.textContent;
        // Split by whitespace but keep spaces
        const parts = text.split(/(\s+)/);
        
        const fragment = document.createDocumentFragment();
        parts.forEach((part) => {
          if (part.trim() === "") {
            fragment.appendChild(document.createTextNode(part));
          } else {
            const wrapper = document.createElement("span");
            wrapper.className = "extra-split-word";
            wrapper.style.display = "inline-block";
            
            const wordSpan = document.createElement("span");
            wordSpan.className = "--word";
            wordSpan.textContent = part;
            
            wrapper.appendChild(wordSpan);
            fragment.appendChild(wrapper);
            wordSpans.push(wordSpan);
          }
        });
        
        node.parentNode.replaceChild(fragment, node);
      } else if (node.nodeType === 1) { // Element Node
        // Recursively split children
        const children = Array.from(node.childNodes);
        children.forEach(processNode);
      }
    }
    
    const initialChildren = Array.from(element.childNodes);
    initialChildren.forEach(processNode);
    
    return wordSpans;
  },

  // Split text into characters for hover effects
  splitChars(element) {
    if (!element) return;
    const text = element.textContent.trim();
    element.innerHTML = "";
    
    const charSpans = [];
    [...text].forEach((char) => {
      const charSpan = document.createElement("span");
      charSpan.className = "--char";
      charSpan.textContent = char === " " ? "\u00A0" : char; // use non-breaking space for spaces
      element.appendChild(charSpan);
      charSpans.push(charSpan);
    });
    
    return charSpans;
  },

  // Animate elements as they enter the viewport
  initEntranceAnimations() {
    const animatableElements = document.querySelectorAll(".will-animate, .will-animate-dk");
    
    animatableElements.forEach((element) => {
      // Check if it should animate on desktop only
      if (element.classList.contains("will-animate-dk") && window.innerWidth < 1024) {
        gsap.set(element, { opacity: 1 });
        return;
      }
      
      // Split words
      const words = this.splitText(element);
      if (!words || words.length === 0) return;
      
      // Get config parameters from data attributes or defaults
      const delay = parseFloat(element.dataset.delay || 0);
      const duration = parseFloat(element.dataset.duration || 1.4);
      const wordsStagger = parseFloat(element.dataset.stagger || 0.014);
      const direction = parseFloat(element.dataset.direction || 1); // 1 = slide up, -1 = slide down
      
      // Create ScrollTrigger Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: "top 97%",
          toggleActions: "play none none none"
        },
        delay: 0.2 + delay
      });
      
      // Set initial states
      tl.set(element, { autoAlpha: 1 });
      
      // Slide up reveal animation
      tl.fromTo(words, 
        { yPercent: 100 * direction }, 
        { 
          yPercent: 0, 
          duration: duration, 
          ease: "expo.out", 
          stagger: wordsStagger 
        }
      );
      
      // Animate custom CSS scale variable simultaneously
      tl.to(element, { 
        "--scale": 1, 
        ease: "expo.out", 
        duration: 1.2 
      }, "<");
      
      // Set transform origin for variables after completion
      tl.set(element, { 
        "--transformOrigin": "100% 50%" 
      }, 1.5);
    });
    
    // Character hover links (e.g., footer and contacts)
    const hoverLinks = document.querySelectorAll(".link-hover .wrapper");
    hoverLinks.forEach((link) => {
      this.splitChars(link);
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Give a small timeout to let fonts load and render
  setTimeout(() => {
    TextAnimator.initEntranceAnimations();
  }, 100);
});
