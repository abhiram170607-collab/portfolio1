/* =========================================================
   C. Abhiram — Portfolio Interactivity & Configuration
   ========================================================= */

/**
 * QUICK CONFIG: Drop your real URLs & handles here!
 * Updating these values automatically updates the Contact
 * cards, Email buttons, and Project Modal action links.
 */
const SITE_LINKS = {
  email: 'abhiram170607@gmail.com',
  github: {
    url: 'https://github.com/abhiram170607-collab',
    handle: '@abhiram170607-collab'
  },
  linkedin: {
    url: 'https://www.linkedin.com/in/abhi-ram-challa-5abab642a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    handle: 'in/abhi-ram-challa'
  }
};

/**
 * Rich project dataset powering the expandable detail modals.
 */
const PROJECTS_DATA = {
  'thermal-alert': {
    kicker: 'Embedded Hardware & Firmware · Batch-08',
    accent: 'amber',
    title: 'Automated Temperature Alert System',
    role: 'Lead Hardware & Firmware Team — Batch-08',
    summary:
      'Engineered a real-time ambient thermal monitoring and acoustic alert system built for under ₹800. Designed for server enclosures, micro-data centers, and smart greenhouses where dependable low-cost thermal protection matters.',
    specs: [
      { label: 'TOTAL BOM COST', value: '< ₹800' },
      { label: 'SAMPLING RATE', value: '1 Hz' },
      { label: 'TRIGGER POINT', value: '> 30.0 °C' },
      { label: 'ALARM OUTPUT', value: '85 dB Piezo' },
      { label: 'CURRENT DRAW', value: '< 30 mA' },
      { label: 'MCU PLATFORM', value: 'ATmega328P' }
    ],
    highlights: [
      'Built on Arduino Uno R3 (ATmega328P) interfaced with a DHT11 digital temperature & humidity sensor and an active 5V piezo buzzer.',
      'Implemented single-bus checksum verification and NaN error filtering so corrupted sensor frames never trigger false alarms.',
      'Engineered software hysteresis (triggers ON above 30.0 °C, clears below 29.0 °C) to eliminate rapid buzzer chatter near the boundary.',
      'Maintained sub-30 mA continuous operating current while targeting compact unattended enclosures such as micro-data centers and smart greenhouses.'
    ],
    tags: [
      'Arduino Uno R3 (ATmega328P)',
      'DHT11 Sensor',
      'Active 5V Piezo Buzzer',
      'Embedded C/C++',
      'Hysteresis Control'
    ],
    hasSimulator: true,
    primaryLinkLabel: 'View on GitHub',
    primaryLinkUrl: SITE_LINKS.github.url
  },
  'rf-agentic': {
    kicker: 'Academic Research Paper · In Progress',
    accent: 'violet',
    title: 'Agentic AI for Autonomous RF Spectrum Negotiation',
    role: 'Author / Researcher — Vignan University',
    summary:
      'Developing an academic research paper exploring how autonomous multi-agent AI systems can negotiate and optimize dynamic radio-frequency spectrum allocation across competing wireless nodes without rigid static partitioning.',
    specs: [
      { label: 'DOMAIN', value: 'Wireless / RF' },
      { label: 'ARCHITECTURE', value: 'Multi-Agent AI' },
      { label: 'AUTHORING', value: 'Overleaf / LaTeX' },
      { label: 'STATUS', value: 'In Development' }
    ],
    highlights: [
      'Investigates decentralized negotiation protocols where autonomous AI agents adaptively claim, yield, and share RF channels.',
      'Examines spectrum utilization trade-offs between collision avoidance, fairness, and low-overhead signaling.',
      'Structured and typeset rigorously in Overleaf using LaTeX following academic technical writing conventions.'
    ],
    tags: [
      'Agentic AI',
      'Multi-Agent Systems',
      'Wireless Spectrum Sharing',
      'Technical Writing (Overleaf/LaTeX)'
    ],
    hasSimulator: false,
    primaryLinkLabel: 'Request Preprint / GitHub',
    primaryLinkUrl: SITE_LINKS.github.url
  },
  'project-tracker': {
    kicker: 'Collaborative Web Build',
    accent: 'cyan',
    title: 'Lovable Project Tracker',
    role: 'Collaborator — Rapid Prototyping & Web Build',
    summary:
      'Collaborated on building and iterating a project tracking web application using modern AI-assisted development workflows, focusing on clear milestone visibility and fast feedback loops.',
    specs: [
      { label: 'PLATFORM', value: 'Web App' },
      { label: 'WORKFLOW', value: 'Bolt / AI-Assisted' },
      { label: 'TYPE', value: 'Collaborative' },
      { label: 'FOCUS', value: 'Rapid Iteration' }
    ],
    highlights: [
      'Structured collaborative task tracking flows to organize project stages, deliverables, and updates cleanly.',
      'Used Bolt and AI-assisted prototyping workflows to compress design-to-demo iteration cycles.',
      'Focused on crisp responsive UI and maintainable component structure while refining features as a team.'
    ],
    tags: ['Bolt', 'Rapid Prototyping', 'Web Development', 'AI-Assisted Workflows'],
    hasSimulator: false,
    primaryLinkLabel: 'View Project Links',
    primaryLinkUrl: SITE_LINKS.github.url
  },
  'algo-foundations': {
    kicker: 'Core Computer Science & Circuits',
    accent: 'emerald',
    title: 'Algorithmic & Systems Foundations',
    role: 'Ongoing Engineering Practice',
    summary:
      'A continuous foundation of low-level algorithm implementations (including sorting algorithms in C), classical electrical circuit analysis (KVL/KCL), and disciplined competitive programming practice on GeeksforGeeks.',
    specs: [
      { label: 'LANGUAGES', value: 'C · Python · Java' },
      { label: 'PARADIGMS', value: 'OOP & DSA' },
      { label: 'CIRCUITS', value: 'KVL / KCL' },
      { label: 'PLATFORMS', value: 'GeeksforGeeks' }
    ],
    highlights: [
      'Implemented foundational sorting and searching algorithms in C with attention to pointer logic, edge cases, and time/space complexity.',
      'Built strong object-oriented modeling habits in Java (OOP) alongside rapid scripting fluency in Python.',
      'Applied Kirchhoff’s Voltage & Current Laws (KVL/KCL) to analyze practical resistor/sensor networks.',
      'Maintains consistent timed coding practice on GeeksforGeeks.'
    ],
    tags: ['C', 'Python', 'Java (OOP)', 'Data Structures & Algorithms', 'KVL / KCL'],
    hasSimulator: false,
    primaryLinkLabel: 'View GitHub / Practice',
    primaryLinkUrl: SITE_LINKS.github.url
  }
};

/* =========================================================
   Initialize on DOM Ready
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  applySiteLinks();
  initGravityToggle();
  initAntiGravityCanvas();
  initCursorSpotlight();
  initTiltCards();
  initMagneticButtons();
  initScrollEffects();
  initMobileDrawer();
  initHeroThermalNode();
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
});

/* ---------------------------------------------------------
   1. Populate placeholder links from SITE_LINKS config
   --------------------------------------------------------- */
function applySiteLinks() {
  document.querySelectorAll('[data-link="email"]').forEach((el) => {
    el.setAttribute('href', `mailto:${SITE_LINKS.email}`);
  });
  document.querySelectorAll('[data-handle="email"]').forEach((el) => {
    el.textContent = SITE_LINKS.email;
  });

  ['github', 'linkedin'].forEach((key) => {
    const entry = SITE_LINKS[key];
    if (!entry) return;
    document.querySelectorAll(`[data-link="${key}"]`).forEach((el) => {
      el.setAttribute('href', entry.url);
    });
    document.querySelectorAll(`[data-handle="${key}"]`).forEach((el) => {
      el.textContent = entry.handle;
    });
  });
}

/* ---------------------------------------------------------
   2. Zero-G Motion Toggle
   --------------------------------------------------------- */
let motionActive = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initGravityToggle() {
  const toggleBtn = document.getElementById('gravityToggle');
  if (!toggleBtn) return;

  const syncState = () => {
    document.body.setAttribute('data-motion', motionActive ? 'active' : 'paused');
    toggleBtn.setAttribute('aria-pressed', String(motionActive));
  };

  syncState();

  toggleBtn.addEventListener('click', () => {
    motionActive = !motionActive;
    syncState();
    showToast(motionActive ? 'Zero-G physics resumed' : 'Zero-G physics paused');
  });
}

/* ---------------------------------------------------------
   3. Anti-Gravity Orbital Particle Canvas
   --------------------------------------------------------- */
function initAntiGravityCanvas() {
  const canvas = document.getElementById('antiGravityCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  const mouse = { x: -9999, y: -9999 };
  const palette = ['201, 65, 27', '217, 119, 6', '14, 116, 144', '79, 70, 229'];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 640 ? 28 : Math.min(62, Math.floor((width * height) / 21000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: -0.06 - Math.random() * 0.18, // subtle anti-gravity upward drift
      r: 1.1 + Math.random() * 1.8,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 0.25 + Math.random() * 0.45
    }));
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });
  window.addEventListener('pointerleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  }, { passive: true });

  resize();

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (motionActive) {
        // Gentle repulsion around cursor
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 130) {
          const force = (130 - dist) / 130;
          p.x += (dx / dist) * force * 0.9;
          p.y += (dy / dist) * force * 0.9;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Wrap softly around edges
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fill();

      // Subtle constellation links
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 125) {
          const lineAlpha = (1 - d / 125) * 0.11;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(154, 82, 48, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(drawFrame);
  }

  requestAnimationFrame(drawFrame);
}

/* ---------------------------------------------------------
   4. Desktop Cursor Spotlight
   --------------------------------------------------------- */
function initCursorSpotlight() {
  const spot = document.getElementById('cursorSpotlight');
  if (!spot || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  window.addEventListener('pointermove', (e) => {
    spot.style.setProperty('--cursor-x', `${e.clientX}px`);
    spot.style.setProperty('--cursor-y', `${e.clientY}px`);
    spot.classList.add('is-visible');
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    spot.classList.remove('is-visible');
  });
}

/* ---------------------------------------------------------
   5. Pointer-Tracked 3D Tilt & Specular Glare
   --------------------------------------------------------- */
function initTiltCards() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;

      card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);

      if (!motionActive) {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--lift', '-3px');
        return;
      }

      const maxTilt = card.classList.contains('about-main') ? 2.6 : 5;
      const rx = (0.5 - py) * maxTilt * 2;
      const ry = (px - 0.5) * maxTilt * 2;
      card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      card.style.setProperty('--lift', '-5px');
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--lift', '0px');
    });
  });
}

/* ---------------------------------------------------------
   6. Magnetic Hover Physics for Primary Buttons
   --------------------------------------------------------- */
function initMagneticButtons() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      if (!motionActive) return;
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });

    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ---------------------------------------------------------
   7. Scroll Reveal, Progress Bar & Active Nav Spy
   --------------------------------------------------------- */
function initScrollEffects() {
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  // Reveal observer
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Scroll listener for progress hairline + sticky header glass
  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
    if (header) header.classList.toggle('is-scrolled', scrollTop > 28);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active nav spy
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.section === id);
        });
      });
    },
    { rootMargin: '-38% 0px -52% 0px' }
  );

  sections.forEach((sec) => spyObserver.observe(sec));
}

/* ---------------------------------------------------------
   8. Mobile Navigation Drawer
   --------------------------------------------------------- */
function initMobileDrawer() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!btn || !drawer) return;

  const closeDrawer = () => {
    btn.setAttribute('aria-expanded', 'false');
    drawer.hidden = true;
  };

  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!isOpen));
    drawer.hidden = isOpen;
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 780) closeDrawer();
  });
}

/* ---------------------------------------------------------
   9. Hero Live Thermal Node (1 Hz Hysteresis Preview)
   --------------------------------------------------------- */
function initHeroThermalNode() {
  const tempEl = document.getElementById('heroTempValue');
  const stateEl = document.getElementById('heroThermalState');
  const arcEl = document.getElementById('heroTempArc');
  if (!tempEl || !stateEl || !arcEl) return;

  const circumference = 2 * Math.PI * 26;
  let temp = 28.6;
  let dir = 1;
  let alarmLatched = false;

  const updateReadout = () => {
    tempEl.textContent = temp.toFixed(1);

    // Real firmware hysteresis logic: ON > 30.0 °C, OFF <= 29.0 °C
    if (temp > 30.0) alarmLatched = true;
    else if (temp <= 29.0) alarmLatched = false;

    const norm = Math.max(0, Math.min(1, (temp - 24) / 10));
    arcEl.style.strokeDashoffset = (circumference * (1 - norm)).toFixed(2);

    if (alarmLatched) {
      arcEl.setAttribute('stroke', temp > 30.0 ? '#fb7185' : '#fbbf24');
      stateEl.textContent = temp > 30.0 ? 'ALERT' : 'HOLD';
      stateEl.classList.remove('is-nominal');
      stateEl.classList.add('is-alert');
    } else {
      arcEl.setAttribute('stroke', '#34d399');
      stateEl.textContent = 'NOMINAL';
      stateEl.classList.remove('is-alert');
      stateEl.classList.add('is-nominal');
    }
  };

  updateReadout();

  // Sample at 1 Hz (matching real DHT11 system spec)
  setInterval(() => {
    if (!motionActive) return;
    temp += dir * (0.2 + Math.random() * 0.25);
    if (temp >= 30.8) dir = -1;
    if (temp <= 28.1) dir = 1;
    updateReadout();
  }, 1000);
}

/* ---------------------------------------------------------
   10. Project Category Filters
   --------------------------------------------------------- */
function initProjectFilters() {
  const pills = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('.project-card');
  if (!pills.length || !cards.length) return;

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      pills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
      });
    });
  });
}

/* ---------------------------------------------------------
   11. Expandable Project Detail Modal (+ Thermal Simulator)
   --------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const closeBtn = document.getElementById('modalCloseBtn');
  if (!modal || !modalBody || !closeBtn) return;

  let lastTrigger = null;

  const accentColors = {
    amber: '#c9411b',
    violet: '#4f46e5',
    cyan: '#0e7490',
    emerald: '#059669'
  };

  const openModal = (projectId, triggerEl) => {
    const data = PROJECTS_DATA[projectId];
    if (!data) return;

    lastTrigger = triggerEl || null;
    const accent = accentColors[data.accent] || '#38bdf8';

    const specsHtml = data.specs
      .map(
        (s) => `
          <div class="spec-box">
            <span>${s.label}</span>
            <strong>${s.value}</strong>
          </div>
        `
      )
      .join('');

    const highlightsHtml = data.highlights.map((item) => `<li>${item}</li>`).join('');
    const tagsHtml = data.tags.map((tag) => `<span class="tag">${tag}</span>`).join('');

    const simHtml = data.hasSimulator
      ? `
        <div class="sim-box">
          <div class="sim-top">
            <span class="sim-title">INTERACTIVE HYSTERESIS SIMULATOR &middot; DHT11 + 85 dB BUZZER</span>
            <span class="sim-temp-display" id="simTempDisplay" style="color: #34d399;">27.5 &deg;C</span>
          </div>
          <input type="range" id="simTempSlider" class="sim-slider" min="20" max="40" step="0.5" value="27.5" aria-label="Simulate ambient temperature in Celsius" />
          <div class="sim-tick-marks" aria-hidden="true">
            <i style="left: 45%;"></i>
            <i style="left: 50%; background: rgba(244, 63, 94, 0.85);"></i>
          </div>
          <div class="sim-scale">
            <span class="tick-min">20 &deg;C</span>
            <span class="tick-band">29.0 reset / 30.0 trip</span>
            <span class="tick-max">40 &deg;C</span>
          </div>
          <div class="sim-status-row" id="simStatusRow">
            <span id="simStatusLabel"><strong>NOMINAL</strong> &mdash; Monitoring at 1 Hz (&lt;30 mA draw)</span>
            <span class="mono-dim" id="simBuzzerLabel">BUZZER: OFF</span>
          </div>
        </div>
      `
      : '';

    modalBody.innerHTML = `
      <div class="modal-kicker" style="color: ${accent};">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${accent};box-shadow:0 0 10px ${accent};"></span>
        <span>${data.kicker}</span>
      </div>
      <h2 id="modalTitle" class="modal-title">${data.title}</h2>
      <p class="modal-role">${data.role}</p>
      <p class="modal-desc">${data.summary}</p>

      <div class="modal-specs">${specsHtml}</div>
      ${simHtml}

      <div class="modal-section-label">Engineering Highlights</div>
      <ul class="modal-highlights">${highlightsHtml}</ul>

      <div class="modal-section-label">Technologies &amp; Methods</div>
      <div class="tag-list">${tagsHtml}</div>

      <div class="modal-actions">
        <a href="${data.primaryLinkUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <span>${data.primaryLinkLabel}</span>
          <span aria-hidden="true">&#8599;</span>
        </a>
        <button type="button" class="btn btn-glass" id="modalSecondaryClose">Close</button>
      </div>
    `;

    modal.hidden = false;
    document.body.classList.add('modal-open');
    closeBtn.focus();

    const secondaryClose = document.getElementById('modalSecondaryClose');
    if (secondaryClose) secondaryClose.addEventListener('click', closeModal);

    if (data.hasSimulator) {
      initThermalSimulator();
    }
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.projectId, card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.projectId, card);
      }
    });
  });

  const heroShowcaseBtn = document.getElementById('heroShowcaseTrigger');
  if (heroShowcaseBtn) {
    heroShowcaseBtn.addEventListener('click', () => openModal('thermal-alert', heroShowcaseBtn));
  }

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function initThermalSimulator() {
  const slider = document.getElementById('simTempSlider');
  const display = document.getElementById('simTempDisplay');
  const statusRow = document.getElementById('simStatusRow');
  const statusLabel = document.getElementById('simStatusLabel');
  const buzzerLabel = document.getElementById('simBuzzerLabel');
  if (!slider || !display || !statusRow || !statusLabel || !buzzerLabel) return;

  let latched = false;

  const updateSim = () => {
    const val = parseFloat(slider.value);
    display.innerHTML = `${val.toFixed(1)} &deg;C`;

    if (val > 30.0) {
      latched = true;
    } else if (val <= 29.0) {
      latched = false;
    }

    statusRow.classList.remove('is-alarm', 'is-latch');

    if (val > 30.0) {
      display.style.color = '#f43f5e';
      statusRow.classList.add('is-alarm');
      statusLabel.innerHTML = '<strong>THERMAL ALERT</strong> &mdash; Threshold (&gt;30.0 &deg;C) exceeded';
      buzzerLabel.textContent = 'BUZZER: 85 dB ON';
      buzzerLabel.style.color = '#fda4af';
    } else if (latched) {
      display.style.color = '#fb923c';
      statusRow.classList.add('is-latch');
      statusLabel.innerHTML = '<strong>HYSTERESIS HOLD</strong> &mdash; Cooling below 29.0 &deg;C to reset';
      buzzerLabel.textContent = 'BUZZER: LATCHED ON';
      buzzerLabel.style.color = '#fcd34d';
    } else {
      display.style.color = '#34d399';
      statusLabel.innerHTML = '<strong>NOMINAL</strong> &mdash; Monitoring at 1 Hz (&lt;30 mA draw)';
      buzzerLabel.textContent = 'BUZZER: OFF';
      buzzerLabel.style.color = '#94a3b8';
    }
  };

  slider.addEventListener('input', updateSim);
  updateSim();
}

/* ---------------------------------------------------------
   12. Copy Email + Toast Notification
   --------------------------------------------------------- */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  const text = document.getElementById('toastMessage');
  if (!toast || !text) return;

  text.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  const label = document.getElementById('copyEmailText');
  if (!btn || !label) return;

  btn.addEventListener('click', async () => {
    const email = SITE_LINKS.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback for file:// contexts without clipboard API permissions
      const temp = document.createElement('textarea');
      temp.value = email;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
    }

    const original = label.textContent;
    label.textContent = 'Copied!';
    showToast(`Copied ${email} to clipboard`);
    setTimeout(() => {
      label.textContent = original;
    }, 2000);
  });
}
