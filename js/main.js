class MorphText {
    constructor(el, words, opts = {}) {
        this.el = el;
        this.words = words;
        this.morphTime = opts.morphTime || 1.2;
        this.cooldownTime = opts.cooldownTime || 2.4;
        this.textIndex = 0;
        this.morph = 0;
        this.cooldown = this.cooldownTime;
        this.time = performance.now();

        el.classList.add('morph-text-wrap');
        el.innerHTML = '<span class="morph-a"></span><span class="morph-b"></span>';
        this.elA = el.querySelector('.morph-a');
        this.elB = el.querySelector('.morph-b');

        this.elA.style.position = 'static';
        this.elA.textContent = words[0];
        const naturalHeight = this.elA.getBoundingClientRect().height;

        let maxW = 0;
        words.forEach((w) => {
            this.elA.textContent = w;
            maxW = Math.max(maxW, this.elA.getBoundingClientRect().width);
        });
        el.style.height = Math.ceil(naturalHeight) + 'px';
        el.style.width = Math.ceil(maxW) + 'px';

        this.elA.style.position = 'absolute';
        this.elA.style.left = '0';
        this.elA.style.top = '0';
        this.elA.textContent = words[0];
        this.elB.textContent = words[1 % words.length];

        requestAnimationFrame(this.animate.bind(this));
    }
    setStyles(fraction) {
        this.elB.style.filter = `blur(${Math.min(4 / fraction - 4, 18)}px)`;
        this.elB.style.opacity = `${Math.pow(fraction, 0.4) * 100}%`;
        const inv = 1 - fraction;
        this.elA.style.filter = `blur(${Math.min(4 / inv - 4, 18)}px)`;
        this.elA.style.opacity = `${Math.pow(inv, 0.4) * 100}%`;
        this.elA.textContent = this.words[this.textIndex % this.words.length];
        this.elB.textContent = this.words[(this.textIndex + 1) % this.words.length];
    }
    doMorph() {
        this.morph -= this.cooldown;
        this.cooldown = 0;
        let fraction = this.morph / this.morphTime;
        if (fraction > 1) { this.cooldown = this.cooldownTime; fraction = 1; }
        this.setStyles(fraction);
        if (fraction === 1) this.textIndex++;
    }
    doCooldown() {
        this.morph = 0;
        this.elB.style.filter = 'none'; this.elB.style.opacity = '100%';
        this.elA.style.filter = 'none'; this.elA.style.opacity = '0%';
    }
    animate(now) {
        requestAnimationFrame(this.animate.bind(this));
        const dt = (now - this.time) / 1000;
        this.time = now;
        this.cooldown -= dt;
        if (this.cooldown <= 0) this.doMorph(); else this.doCooldown();
    }
}

function wrapWords(el) {
    const text = el.textContent.trim();
    el.textContent = '';
    const parts = text.split(/\s+/);
    parts.forEach((w, i) => {
        const word = document.createElement('span');
        word.className = 'word';
        word.style.transitionDelay = (i * 0.045) + 's';
        const inner = document.createElement('span');
        inner.textContent = w;
        word.appendChild(inner);
        el.appendChild(word);
        if (i < parts.length - 1) el.appendChild(document.createTextNode(' '));
    });
    return el;
}

document.addEventListener('DOMContentLoaded', () => {

    // 1. Header transparente → sólido ao rolar
    const siteNav = document.getElementById('site-nav');
    const onScroll = () => {
        if (window.scrollY > 40) siteNav.classList.add('scrolled');
        else siteNav.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 2. Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    menuToggle.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        menuIcon.setAttribute('icon', isOpen ? 'solar:close-circle-linear' : 'solar:hamburger-menu-linear');
    });

    // 3. Hero reveal em clip-path (dispara ao carregar, já está na dobra visível)
    requestAnimationFrame(() => {
        setTimeout(() => document.getElementById('hero-reveal').classList.add('in'), 80);
    });

    // 4. Morphing text init
    document.querySelectorAll('[data-words]').forEach(el => {
        const words = el.dataset.words.split('|');
        new MorphText(el, words, {
            morphTime: parseFloat(el.dataset.morphTime) || 1.2,
            cooldownTime: parseFloat(el.dataset.cooldown) || 2.4
        });
    });

    // 5. Word-split reveal do texto de apoio
    document.querySelectorAll('[data-split]').forEach(el => wrapWords(el));
    const heroTagline = document.getElementById('hero-tagline');
    if (heroTagline) {
        setTimeout(() => heroTagline.querySelectorAll('.word').forEach(w => w.classList.add('in')), 900);
    }

    // 6. Cursor glow + cursor ring (desktop only)
    if (window.matchMedia('(pointer: fine)').matches) {
        const glow = document.getElementById('cursor-glow');
        const ring = document.getElementById('cursor-ring');
        const ringLabel = document.getElementById('cursor-ring-label');
        let gx = window.innerWidth / 2, gy = window.innerHeight / 2, tx = gx, ty = gy;
        window.addEventListener('mousemove', (e) => {
            tx = e.clientX; ty = e.clientY;
            glow.classList.add('visible');
            ring.classList.add('visible');
        });
        function loop() {
            gx += (tx - gx) * 0.08;
            gy += (ty - gy) * 0.08;
            glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%, -50%)`;
            ring.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)` + (ring.classList.contains('active') ? ' scale(2.1)' : ' scale(1)');
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);

        document.querySelectorAll('[data-cursor]').forEach(el => {
            el.addEventListener('mouseenter', () => {
                ring.classList.add('active');
                ringLabel.textContent = el.dataset.cursor;
            });
            el.addEventListener('mouseleave', () => {
                ring.classList.remove('active');
                ringLabel.textContent = '';
            });
        });
    }

    // 7. Magnetic buttons
    document.querySelectorAll('.btn-magnetic').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const relX = e.clientX - rect.left - rect.width / 2;
            const relY = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${relX * 0.25}px, ${relY * 0.35}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0,0)'; });
    });
});
