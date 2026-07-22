/* ====================================================================
   1. NEURAL NETWORK PARTICLE CANVAS (Hero background)
==================================================================== */
(function initCanvas() {
  const canvas = document.getElementById('neural-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null, radius: 140 };
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.min(90, Math.floor((width * height) / 16000));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.6 + 1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Move
      p.x += p.vx;
      p.y += p.vy;

      // Bounce off edges
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      // Mouse repulsion
      if (mouse.x !== null) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          p.x += (dx / dist) * force * 1.6;
          p.y += (dy / dist) * force * 1.6;
        }
      }

      // Draw connections
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          const opacity = (1 - dist / 130) * 0.18;
          ctx.strokeStyle = `rgba(0, 217, 255, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Draw node
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(108, 99, 255, 0.7)';
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  resize();
  createParticles();
  draw();
})();

/* ====================================================================
   2. HERO ROLE TYPEWRITER
==================================================================== */
(function typewriter() {
  const el = document.getElementById('role-text');
  if (!el) return;

  // Edit this list to change the rotating roles shown in the hero.
  const roles = [
    'AI/ML Enthusiast',
    'Full-Stack Developer',
    'Problem Solver',
    'Open to Opportunities'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = roles[roleIndex];

    if (!deleting) {
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(tick, deleting ? 35 : 70);
  }

  tick();
})();

/* ====================================================================
   3. NAVBAR — scroll style + active section highlight + mobile toggle
==================================================================== */
(function nav() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const navToggle = document.getElementById('nav-toggle');
  const navLinksWrap = document.getElementById('nav-links');
  const sections = document.querySelectorAll('section, header.hero');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinksWrap.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinksWrap.classList.remove('open');
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(sec => observer.observe(sec));
})();

/* ====================================================================
   4. SCROLL REVEAL (Intersection Observer)
==================================================================== */
(function revealOnScroll() {
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
})();

/* ====================================================================
   5. SKILL CHIPS — cursor tilt/glow, click pulse, staggered reveal
==================================================================== */
(function skillChips() {
  const chips = document.querySelectorAll('.skill-chip');
  const categories = document.querySelectorAll('.skill-category');
  const canHover = window.matchMedia('(hover: hover)').matches;

  // Stagger each category's chips in as it scrolls into view
  // (reuses the same threshold pattern as the reveal-on-scroll block above).
  const categoryObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const category = entry.target;
      category.querySelectorAll('.skill-chip').forEach((chip, i) => {
        chip.style.animationDelay = `${i * 60}ms`;
      });
      category.classList.add('in-view');
      categoryObserver.unobserve(category);
    });
  }, { threshold: 0.2 });

  categories.forEach(cat => categoryObserver.observe(cat));

  chips.forEach(chip => {
    // Desktop: subtle 3D tilt + glow that follows the cursor.
    if (canHover) {
      chip.addEventListener('mousemove', (e) => {
        const rect = chip.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Glow position (as a %) for the ::before radial-gradient.
        chip.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
        chip.style.setProperty('--my', `${(y / rect.height) * 100}%`);

        // Small tilt, capped at a few degrees so it stays subtle.
        const tiltX = ((x / rect.width) - 0.5) * 10;
        const tiltY = ((y / rect.height) - 0.5) * -10;
        chip.style.setProperty('--rx', `${tiltX}deg`);
        chip.style.setProperty('--ry', `${tiltY}deg`);
      });

      chip.addEventListener('mouseleave', () => {
        chip.style.setProperty('--rx', '0deg');
        chip.style.setProperty('--ry', '0deg');
      });
    }

    // Any device: a small pulse ring on click/tap, positioned at the
    // pointer. Purely decorative — removed after its animation ends.
    chip.addEventListener('click', (e) => {
      const rect = chip.getBoundingClientRect();
      const pulse = document.createElement('span');
      pulse.className = 'skill-chip-pulse';
      pulse.style.setProperty('--px', `${e.clientX - rect.left}px`);
      pulse.style.setProperty('--py', `${e.clientY - rect.top}px`);
      chip.appendChild(pulse);
      pulse.addEventListener('animationend', () => pulse.remove());
    });
  });
})();

/* ====================================================================
   6. BACK TO TOP + FOOTER YEAR
==================================================================== */
(function footerExtras() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
