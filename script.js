/* ====================================================================
   PROJECT DETAILS DATA — All GitHub Repos + Destiny
==================================================================== */
const PROJECT_DETAILS = {
  retinal: {
    kicker: 'AI & ML · Vision & AR',
    title: 'Retinal Health Tech',
    summary:
      'Early-diagnosis web application for screening diabetic retinopathy from retinal fundus images, combining a custom CNN classifier with interpretable overlays and automated PDF report generation.',
    highlights: [
      'Custom CNN pipeline built with TensorFlow and Keras achieving over 85% classification accuracy.',
      'Dedicated OpenCV preprocessing pipeline for normalizing retinal fundus images prior to inference.',
      'Model interpretability overlays highlight key retinal regions contributing to each prediction.',
      'Flask web interface generates downloadable PDF reports on demand using ReportLab.'
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Scikit-learn', 'Matplotlib', 'Flask', 'ReportLab'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/raghavgaba0910-tech/Retinal-health-tech', primary: true }
    ]
  },
  ratan: {
    kicker: 'AI & ML · Full-Stack',
    title: 'RaTan — Music Recommendation System',
    summary:
      'End-to-end music recommender combining content-based audio feature similarity and collaborative filtering behind a Flask + MySQL web app with 82%+ accuracy.',
    highlights: [
      'Content-based filtering uses cosine similarity over audio features for ranked Top-N track recommendations.',
      'Collaborative filtering learns user preference patterns from Last.fm and Spotify datasets.',
      'Dynamic hybrid weighting mitigates the cold-start problem for newer listeners.'
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Flask', 'MySQL', 'JavaScript'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/raghavgaba0910-tech/Music-Recommendation-System', primary: true }
    ]
  },
  bodyhealth: {
    kicker: 'AI & ML · Full-Stack',
    title: 'BodyFat Health Recommender',
    summary:
      'Full-stack health prediction app that estimates body fat percentage, BMI, daily calorie needs, and protein targets, then generates tailored diet and weekly workout plans.',
    highlights: [
      'Scikit-learn Linear Regression models serialized with Joblib for body fat, calories, and protein estimation.',
      'Flask REST API backend with CORS support and Gunicorn production setup.',
      'Personalized Fat Loss, Muscle Gain, and Maintenance plans deployed on Vercel.'
    ],
    stack: ['Python', 'Scikit-learn', 'Joblib', 'Flask', 'Gunicorn', 'Tailwind CSS', 'JavaScript'],
    links: [
      { label: 'Open Live Site', href: 'https://body-health-two.vercel.app', primary: true },
      { label: 'View on GitHub', href: 'https://github.com/raghavgaba0910-tech/Body-Health', primary: false }
    ]
  },
  thiranex: {
    kicker: 'AI & ML · Data Science Internship',
    title: 'Thiranex Intern Tasks',
    summary:
      'Collection of internship Jupyter notebooks and task documentation completing end-to-end data cleaning, predictive modeling, and exploratory data analysis workflows.',
    highlights: [
      'Task 1: Cleaned raw sales datasets (missing values, outliers, duplicates) and produced business visualizations.',
      'Task 2: House price prediction using supervised regression models evaluated on R-squared and RMSE.',
      'Task 3 & 4: In-depth EDA on electronics and finance datasets to uncover correlations and trends.'
    ],
    stack: ['Python', 'Jupyter Notebook', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/raghavgaba0910-tech/Thiranex-Intern', primary: true }
    ]
  },
  uniconnect: {
    kicker: 'Full-Stack · Live',
    title: 'UniConnect',
    summary:
      'Campus platform built specifically for COER University students so peers can connect, ask for help, and coordinate within a dedicated college community.',
    highlights: [
      'Built with Next.js 14, TypeScript, and Tailwind CSS, deployed live on Vercel.',
      'Structured Supabase backend with 13 sequential PostgreSQL / PL/pgSQL migrations.',
      'Includes authentication flows, role-separated student/admin validation, and clean unconfigured-state handling.'
    ],
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Vercel'],
    links: [
      { label: 'Open Live Site', href: 'https://uni-connect-pink.vercel.app', primary: true },
      { label: 'View on GitHub', href: 'https://github.com/raghavgaba0910-tech/UNI-Connect', primary: false }
    ]
  },
  destiny: {
    kicker: 'Full-Stack · Live',
    title: 'Destiny',
    summary:
      'Production-deployed tele-therapy platform enabling private one-to-one video consultations, backed by Supabase PostgreSQL and Vercel.',
    highlights: [
      'Built end-to-end using Next.js, Supabase (PostgreSQL), and Tailwind CSS.',
      'Integrated LiveKit Cloud for real-time, low-latency one-to-one video consultations.',
      'Implemented custom SMTP-based email authentication flows.'
    ],
    stack: ['Next.js', 'Supabase', 'PostgreSQL', 'LiveKit Cloud', 'Tailwind CSS', 'SMTP', 'Vercel'],
    links: [
      { label: 'Open Live Site', href: 'https://destiny-flame.vercel.app/', primary: true }
    ]
  },
  civicpulse: {
    kicker: 'Full-Stack · Open-Source Fork',
    title: 'CivicPulse',
    summary:
      'Forked open-source, map-first hyperlocal civic intelligence dashboard for reporting, tracking, and upvoting urban infrastructure issues across Mumbai wards.',
    highlights: [
      'Spatial mapping interface built with React, TypeScript, Tailwind CSS, and Leaflet.',
      'Tracks potholes, waterlogging, streetlight outages, drainage clogs, and garbage accumulation.',
      'Live deployment running on Vercel.'
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Leaflet', 'Vercel'],
    links: [
      { label: 'Open Live Site', href: 'https://civic-pulse-gamma-six.vercel.app', primary: true },
      { label: 'View Fork on GitHub', href: 'https://github.com/raghavgaba0910-tech/CivicPulse', primary: false }
    ]
  },
  banking: {
    kicker: 'Full-Stack · Flask App',
    title: 'Digital Banking Web Application',
    summary:
      'Web-based banking simulator built with Python (Flask), Jinja2, HTML, and CSS covering core online banking workflows.',
    highlights: [
      'Account creation with initial deposit and login using account number & password.',
      'Deposit, withdrawal, dynamic balance updates, and transaction history view.',
      'Request debit/credit cards and order passbooks through a simple responsive UI.'
    ],
    stack: ['Python', 'Flask', 'Jinja2', 'HTML5', 'CSS3'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/raghavgaba0910-tech/Digital-Banking-Web-Application', primary: true }
    ]
  },
  ar: {
    kicker: 'Vision & AR · Real-Time',
    title: 'Fire & Water AR',
    summary:
      'Webcam augmented reality application that tracks full hand anatomy with MediaPipe and renders procedural elemental fire and water effects in real time.',
    highlights: [
      'Contoured anatomical hand coating across fingers, knuckles, and palm.',
      'Volumetric fire shader effect with churning magma veins, velocity-driven flame trails, and buoyant ember sparks.',
      'Translucent liquid water effect with real-time caustics, Fresnel rim highlights, vortex rings, and flinging droplets.'
    ],
    stack: ['Python', 'OpenCV', 'MediaPipe', 'NumPy'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/raghavgaba0910-tech/OpenCV--1', primary: true }
    ]
  },
  imageeditor: {
    kicker: 'Vision & AR · OpenCV',
    title: 'Image Editor',
    summary:
      'My first OpenCV project — a Python utility for performing essential image editing and inspection tasks.',
    highlights: [
      'Supports interactive resizing, viewing, and clean exit options.',
      'Built as a foundational hands-on step into computer vision with Python and OpenCV.'
    ],
    stack: ['Python', 'OpenCV'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/raghavgaba0910-tech/Image-editor', primary: true }
    ]
  },
  leetcode: {
    kicker: 'Web & DSA · C++',
    title: 'LeetCode Problems (51 Solved)',
    summary:
      'Growing archive of 51 C++ solutions documenting ongoing data structures and algorithms problem-solving practice.',
    highlights: [
      'Covers arrays, binary search (rotated & 2D matrix), stacks, parentheses matching, strings, and math.',
      'Organized one folder per problem for quick lookup and revision.'
    ],
    stack: ['C++', 'Data Structures', 'Algorithms'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/raghavgaba0910-tech/Leet-code-problems', primary: true }
    ]
  },
  shoppop: {
    kicker: 'Web & DSA · Frontend',
    title: 'SHOP-POP',
    summary:
      'Multi-page e-commerce storefront prototype built with HTML and CSS to master structured layouts and responsive styling.',
    highlights: [
      'Product browsing layouts with multi-page linking and clean navigation.',
      'First practical web development project establishing core HTML/CSS fundamentals.'
    ],
    stack: ['HTML5', 'CSS3', 'Responsive Design'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/raghavgaba0910-tech/SHOP-POP', primary: true }
    ]
  },
  feedback: {
    kicker: 'Web & DSA · Frontend',
    title: 'Feedback Form',
    summary:
      'Student feedback form built with HTML and CSS for collecting structured ratings and comments.',
    highlights: [
      'Captures personal details, course info, teaching quality, infrastructure, and satisfaction ratings.',
      'Focused on accessible form controls and clean visual hierarchy.'
    ],
    stack: ['HTML5', 'CSS3', 'Forms'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/raghavgaba0910-tech/Feedback-form', primary: true }
    ]
  },
  calcux: {
    kicker: 'Web & DSA · Frontend',
    title: 'CALCU-X',
    summary:
      'Styled browser-based arithmetic calculator built with HTML, CSS, and vanilla JavaScript.',
    highlights: [
      'Responsive keypad UI with clear hover states and clean calculation logic.',
      'Lightweight single-page build with zero external dependencies.'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/raghavgaba0910-tech/CALCU-X-', primary: true }
    ]
  }
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ====================================================================
   0. INTRO SPLASH POPUP — Letter-by-letter Name + Portrait Reveal
==================================================================== */
(function initIntroSplash() {
  const splash = document.getElementById('intro-splash');
  const nameEl = document.getElementById('intro-name');
  const skipBtn = document.getElementById('intro-skip');

  if (!splash) {
    document.body.classList.remove('intro-lock');
    return;
  }

  if (prefersReducedMotion) {
    splash.remove();
    document.body.classList.remove('intro-lock');
    return;
  }

  // Split "Raghav Gaba" into animated characters
  if (nameEl) {
    const text = nameEl.textContent.trim();
    nameEl.textContent = '';
    [...text].forEach((ch, idx) => {
      const span = document.createElement('span');
      if (ch === ' ') {
        span.className = 'char-space';
        span.innerHTML = '&nbsp;';
      } else {
        span.className = 'char';
        span.textContent = ch;
        span.style.animationDelay = `${0.18 + idx * 0.045}s`;
      }
      nameEl.appendChild(span);
    });
  }

  const heroAvatarWrap = document.querySelector('.hero-avatar-wrap');
  const introAvatarWrap = splash.querySelector('.intro-avatar-wrap');
  if (heroAvatarWrap) heroAvatarWrap.classList.add('is-awaiting-landing');

  let closed = false;
  function dismiss() {
    if (closed) return;
    closed = true;

    let flyingClone = null;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (heroAvatarWrap) heroAvatarWrap.classList.remove('is-awaiting-landing');
      if (flyingClone) flyingClone.remove();
      splash.remove();
    };

    if (introAvatarWrap && heroAvatarWrap) {
      // Ensure target is measured at its exact final top-of-page hero position
      const fromRect = introAvatarWrap.getBoundingClientRect();
      const toRect = heroAvatarWrap.getBoundingClientRect();

      if (fromRect.width > 0 && toRect.width > 0) {
        flyingClone = introAvatarWrap.cloneNode(true);
        flyingClone.className = 'flying-avatar';
        flyingClone.style.left = `${fromRect.left}px`;
        flyingClone.style.top = `${fromRect.top}px`;
        flyingClone.style.width = `${fromRect.width}px`;
        flyingClone.style.height = `${fromRect.height}px`;
        document.body.appendChild(flyingClone);

        // Hide the static splash photo cleanly so only the gliding clone shows
        introAvatarWrap.style.visibility = 'hidden';

        const fromCX = fromRect.left + fromRect.width / 2;
        const fromCY = fromRect.top + fromRect.height / 2;
        const toCX = toRect.left + toRect.width / 2;
        const toCY = toRect.top + toRect.height / 2;
        const dx = toCX - fromCX;
        const dy = toCY - fromCY;
        const scale = toRect.width / fromRect.width;

        if (typeof flyingClone.animate === 'function') {
          const anim = flyingClone.animate(
            [
              { transform: 'translate3d(0px, 0px, 0) scale(1)' },
              {
                transform: `translate3d(${dx * 0.55}px, ${dy * 0.55 - 24}px, 0) scale(${1 + (scale - 1) * 0.55})`,
                offset: 0.52
              },
              { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})` }
            ],
            {
              duration: 920,
              easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)',
              fill: 'forwards'
            }
          );
          anim.onfinish = finish;
          setTimeout(finish, 1150);
        } else {
          flyingClone.style.transition = 'transform 0.92s cubic-bezier(0.25, 0.8, 0.25, 1)';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              flyingClone.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
            });
          });
          setTimeout(finish, 980);
        }
      }
    }

    splash.classList.add('is-exit');
    document.body.classList.remove('intro-lock');

    if (!flyingClone) {
      setTimeout(finish, 760);
    }
  }

  const autoTimer = setTimeout(dismiss, 2350);

  const manualDismiss = () => {
    clearTimeout(autoTimer);
    dismiss();
  };

  splash.addEventListener('click', manualDismiss);
  if (skipBtn) skipBtn.addEventListener('click', manualDismiss);
  window.addEventListener('keydown', (e) => {
    if (!closed && (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ')) {
      manualDismiss();
    }
  });
})();

/* ====================================================================
   1. INTERACTIVE PARTICLE CANVAS + GOLDEN EMBER CURSOR TRAIL
      - Neighbor connections + live golden threads to cursor
      - Safe repulsion (zero NaN when dist === 0)
      - Fading ember trail following fast cursor movement
      - Shockwave ripple on empty-space click
==================================================================== */
(function initCanvas() {
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  let trails = [];
  let ripples = [];
  const mouse = { x: null, y: null, radius: 150, linkDist: 175 };
  let width = 0;
  let height = 0;
  let lastTrailTime = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticles() {
    const count = Math.min(82, Math.floor((width * height) / 17500));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.6 + 0.9,
        warm: Math.random() > 0.35
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Golden ember cursor trail
    for (let i = trails.length - 1; i >= 0; i--) {
      const tr = trails[i];
      tr.x += tr.vx;
      tr.y += tr.vy;
      tr.r *= 0.955;
      tr.alpha -= 0.028;
      if (tr.alpha <= 0 || tr.r < 0.3) {
        trails.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(tr.x, tr.y, tr.r, 0, Math.PI * 2);
      ctx.fillStyle = tr.warm
        ? `rgba(251, 191, 36, ${tr.alpha})`
        : `rgba(232, 106, 51, ${tr.alpha})`;
      ctx.fill();
    }

    // Click shockwave ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 4.5;
      rp.alpha -= 0.018;
      if (rp.alpha <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(245, 158, 11, ${rp.alpha})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
      }

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 0.5 && dist < mouse.radius && !prefersReducedMotion) {
          const force = (mouse.radius - dist) / mouse.radius;
          p.x += (dx / dist) * force * 1.45;
          p.y += (dy / dist) * force * 1.45;
        }

        if (dist < mouse.linkDist) {
          const opacity = (1 - dist / mouse.linkDist) * 0.34;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(245, 158, 11, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 128) {
          const opacity = (1 - dist / 128) * 0.14;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = p.warm
            ? `rgba(245, 158, 11, ${opacity})`
            : `rgba(232, 106, 51, ${opacity})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.warm
        ? 'rgba(251, 191, 36, 0.58)'
        : 'rgba(232, 106, 51, 0.55)';
      ctx.fill();
    }

    if (!prefersReducedMotion) requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {
    resize();
    createParticles();
    if (prefersReducedMotion) draw();
  });

  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (hasFinePointer && !prefersReducedMotion) {
      const now = performance.now();
      if (now - lastTrailTime > 18) {
        lastTrailTime = now;
        trails.push({
          x: e.clientX + (Math.random() - 0.5) * 4,
          y: e.clientY + (Math.random() - 0.5) * 4,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5 - 0.35,
          r: Math.random() * 2.2 + 1.4,
          alpha: 0.52,
          warm: Math.random() > 0.3
        });
        if (trails.length > 42) trails.shift();
      }
    }
  });

  document.addEventListener('pointerleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('click', (e) => {
    if (prefersReducedMotion) return;
    if (e.target.closest('a, button, dialog, .intro-splash')) return;
    ripples.push({ x: e.clientX, y: e.clientY, r: 8, alpha: 0.45 });
    particles.forEach((p) => {
      const dx = p.x - e.clientX;
      const dy = p.y - e.clientY;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.5 && dist < 190) {
        const push = (1 - dist / 190) * 1.4;
        p.vx += (dx / dist) * push;
        p.vy += (dy / dist) * push;
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > 2.2) {
          p.vx = (p.vx / speed) * 2.2;
          p.vy = (p.vy / speed) * 2.2;
        }
      }
    });
  });

  resize();
  createParticles();
  draw();
})();

/* ====================================================================
   2. CUSTOM CURSOR RING WITH DYNAMIC LABELS, GLOW & MAGNETIC BUTTONS
==================================================================== */
(function initPointerFX() {
  if (!hasFinePointer || prefersReducedMotion) return;

  const glow = document.getElementById('cursor-glow');
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const label = document.getElementById('cursor-label');

  let targetX = -999;
  let targetY = -999;
  let ringX = -999;
  let ringY = -999;
  let glowX = -999;
  let glowY = -999;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    document.body.classList.add('cursor-active');
    if (dot) dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
  });

  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-active', 'cursor-hover', 'cursor-labeled');
  });

  const interactiveSelector = 'a, button, .project-card, .skill-chip, .cert-card, .contact-card';
  document.addEventListener('mouseover', (e) => {
    const labeled = e.target.closest('[data-cursor]');
    if (labeled) {
      if (label) label.textContent = labeled.dataset.cursor;
      document.body.classList.add('cursor-labeled');
      document.body.classList.remove('cursor-hover');
      return;
    }
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.add('cursor-hover');
      document.body.classList.remove('cursor-labeled');
    }
  });

  document.addEventListener('mouseout', (e) => {
    const to = e.relatedTarget;
    const stillLabeled = to && to.closest ? to.closest('[data-cursor]') : null;
    if (stillLabeled) {
      if (label) label.textContent = stillLabeled.dataset.cursor;
      return;
    }
    document.body.classList.remove('cursor-labeled');
    if (!(to && to.closest && to.closest(interactiveSelector))) {
      document.body.classList.remove('cursor-hover');
    }
  });

  function animateCursor() {
    ringX += (targetX - ringX) * 0.17;
    ringY += (targetY - ringY) * 0.17;
    glowX += (targetX - glowX) * 0.08;
    glowY += (targetY - glowY) * 0.08;

    if (ring) ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    if (glow) glow.style.transform = `translate3d(${glowX - 280}px, ${glowY - 280}px, 0)`;

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Spotlight glow + edge glint + subtle 3D tilt
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);

      if (card.classList.contains('tilt-card')) {
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        card.style.setProperty('--rx', `${(-py * 5.5).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(px * 6.5).toFixed(2)}deg`);
      }
    });

    card.addEventListener('mouseleave', () => {
      if (card.classList.contains('tilt-card')) {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      }
    });
  });

  // Magnetic pull on primary controls
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      el.style.transform = `translate3d(${dx * 0.18}px, ${dy * 0.22}px, 0)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
})();

/* ====================================================================
   3. HERO ROLE TYPEWRITER
==================================================================== */
(function typewriter() {
  const el = document.getElementById('role-text');
  if (!el) return;

  const roles = [
    'AI / ML Engineer in Training',
    'Computer Vision & Deep Learning',
    'Full-Stack Web Developer',
    'Open to Internships'
  ];

  if (prefersReducedMotion) {
    el.textContent = roles[0];
    return;
  }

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
        setTimeout(tick, 1600);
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
    setTimeout(tick, deleting ? 32 : 64);
  }

  tick();
})();

/* ====================================================================
   4. NAVBAR, SCROLL PROGRESS & TIMELINE SPINE FILL
==================================================================== */
(function initNavigationAndScroll() {
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scroll-progress');
  const timeline = document.getElementById('timeline');
  const timelineProgress = document.getElementById('timeline-progress');
  const navLinks = document.querySelectorAll('.nav-link');
  const navToggle = document.getElementById('nav-toggle');
  const navLinksWrap = document.getElementById('nav-links');
  const sections = document.querySelectorAll('section[id], header.hero[id]');

  function onScroll() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', y > 24);

    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.65;
      const pct = Math.min(100, Math.max(0, ((viewMid - rect.top) / rect.height) * 100));
      timelineProgress.style.height = `${pct}%`;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (navToggle && navLinksWrap) {
    navToggle.addEventListener('click', () => {
      const open = navLinksWrap.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinksWrap.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();

/* ====================================================================
   5. SCROLL REVEAL
==================================================================== */
(function revealOnScroll() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
})();

/* ====================================================================
   6. SKILL CHIPS — Cursor tilt/glow + Click pulse ripple
==================================================================== */
(function initSkillChips() {
  document.querySelectorAll('.skill-chip').forEach((chip) => {
    if (hasFinePointer && !prefersReducedMotion) {
      chip.addEventListener('mousemove', (e) => {
        const rect = chip.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        chip.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
        chip.style.setProperty('--my', `${(y / rect.height) * 100}%`);
        chip.style.setProperty('--rx', `${((x / rect.width - 0.5) * 12).toFixed(2)}deg`);
        chip.style.setProperty('--ry', `${((y / rect.height - 0.5) * -12).toFixed(2)}deg`);
      });

      chip.addEventListener('mouseleave', () => {
        chip.style.setProperty('--rx', '0deg');
        chip.style.setProperty('--ry', '0deg');
      });
    }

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
   7. PROJECT FILTER TABS (Default: AI & ML, NO 'All', balanced grid)
==================================================================== */
(function initFilters() {
  const grid = document.getElementById('projects-grid');
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!grid || !buttons.length || !cards.length) return;

  function applyFilter(filter) {
    let visibleCount = 0;

    cards.forEach((card) => {
      const categories = (card.dataset.categories || '').split(' ');
      const show = categories.includes(filter);
      card.hidden = !show;
      card.classList.remove('filter-enter');
      if (show) {
        visibleCount++;
        card.classList.add('in-view');
        // Force reflow so enter animation replays smoothly
        void card.offsetWidth;
        card.classList.add('filter-enter');
      }
    });

    // Use 2x2 grid for 4-card tabs so there are zero orphan slots
    grid.classList.toggle('grid-2', visibleCount === 4);
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      applyFilter(filter);
    });
  });

  // Ensure initial grid state matches default 'ml' tab
  const initialActive = document.querySelector('.filter-btn.active');
  applyFilter(initialActive ? initialActive.dataset.filter : 'ml');
})();

/* ====================================================================
   8. PROJECT DETAILS MODAL
==================================================================== */
(function initProjectDialog() {
  const dialog = document.getElementById('project-dialog');
  const closeBtn = document.getElementById('dialog-close');
  const kickerEl = document.getElementById('dialog-kicker');
  const titleEl = document.getElementById('dialog-title');
  const summaryEl = document.getElementById('dialog-summary');
  const highlightsEl = document.getElementById('dialog-highlights');
  const stackEl = document.getElementById('dialog-stack');
  const linksEl = document.getElementById('dialog-links');

  if (!dialog) return;

  function openProject(id) {
    const data = PROJECT_DETAILS[id];
    if (!data) return;

    kickerEl.textContent = data.kicker;
    titleEl.textContent = data.title;
    summaryEl.textContent = data.summary;

    highlightsEl.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      highlightsEl.appendChild(li);
    });

    stackEl.innerHTML = '';
    data.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.textContent = tech;
      stackEl.appendChild(span);
    });

    linksEl.innerHTML = '';
    data.links.forEach((link) => {
      const a = document.createElement('a');
      a.href = link.href;
      a.target = '_blank';
      a.rel = 'noopener';
      a.className = link.primary ? 'btn btn-primary' : 'btn btn-outline';
      a.textContent = `${link.label} ↗`;
      linksEl.appendChild(a);
    });

    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  function closeDialog() {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => openProject(trigger.dataset.openModal));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDialog);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeDialog();
  });
})();

/* ====================================================================
   9. COPY EMAIL & FOOTER EXTRAS
==================================================================== */
(function initExtras() {
  document.querySelectorAll('.copy-trigger').forEach((btn) => {
    const label = btn.querySelector('.copy-label');
    const original = label ? label.textContent : '';
    let timer;

    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        if (label) label.textContent = 'Copied ✓';
      } catch {
        if (label) label.textContent = value;
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (label) label.textContent = original;
      }, 2200);
    });
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
