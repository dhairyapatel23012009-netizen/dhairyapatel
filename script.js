/* ═══════════════════════════════════════════════════════
   DHAIRYA PATEL #DP — PORTFOLIO SCRIPT
   Author: Dhairya Patel
   Version: 1.0
═══════════════════════════════════════════════════════ */

'use strict';

// ── 1. DOM READY ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // ── 2. LOADER ──────────────────────────────────────
  const loader    = document.getElementById('loader');
  const loaderBar = document.getElementById('loaderBar');
  const loaderTxt = document.getElementById('loaderText');

  const loaderMessages = [
    'Booting system...',
    'Loading assets...',
    'Compiling styles...',
    'Initializing UI...',
    'Almost ready...'
  ];

  let pct = 0;
  const loaderInterval = setInterval(() => {
    pct += Math.random() * 22 + 8;
    if (pct > 100) pct = 100;
    loaderBar.style.width = pct + '%';
    loaderTxt.textContent = loaderMessages[Math.min(Math.floor(pct / 22), loaderMessages.length - 1)];
    if (pct >= 100) {
      clearInterval(loaderInterval);
      loaderTxt.textContent = 'Welcome! 🚀';
      setTimeout(() => {
        loader.classList.add('hidden');
        // Start typing after loader hides
        setTimeout(startTyping, 300);
      }, 500);
    }
  }, 100);


  // ── 3. CUSTOM CURSOR ─────────────────────────────
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Smooth ring follow
  (function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();

  // Cursor hover effect
  const hoverTargets = 'a, button, .project-card, .service-card, .cert-card, .stat-card, .tech-icon-pill, .social-pill, .filter-btn, .timeline-card';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });

  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });


  // ── 4. HERO CANVAS (Particle Network) ────────────
  const canvas = document.getElementById('heroCanvas');
  const ctx    = canvas.getContext('2d');

  let particles = [];
  let W, H;

  function resizeCanvas() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', () => { resizeCanvas(); createParticles(); });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x   = Math.random() * W;
      this.y   = Math.random() * H;
      this.vx  = (Math.random() - 0.5) * 0.4;
      this.vy  = (Math.random() - 0.5) * 0.4;
      this.r   = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = isDark
        ? `rgba(0, 212, 255, ${this.alpha})`
        : `rgba(0, 102, 204, ${this.alpha * 0.5})`;
      ctx.fill();
    }
  }

  function createParticles() {
    const count = Math.min(Math.floor((W * H) / 12000), 120);
    particles = Array.from({ length: count }, () => new Particle());
  }
  createParticles();

  // Matrix-like number columns in background
  const cols = [];
  const colW = 22;
  const numCols = Math.floor(window.innerWidth / colW);
  for (let i = 0; i < numCols; i++) {
    cols.push({ x: i * colW, y: Math.random() * -200, speed: Math.random() * 0.5 + 0.2 });
  }

  function drawCanvas() {
    ctx.clearRect(0, 0, W, H);

    // Draw connections
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const a = (1 - dist / maxDist) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDark
            ? `rgba(0,212,255,${a})`
            : `rgba(0,102,204,${a * 0.5})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    // Draw & update particles
    particles.forEach(p => { p.update(); p.draw(); });

    // Falling digits (subtle)
    ctx.font = `bold 11px 'JetBrains Mono', monospace`;
    cols.forEach(col => {
      const chars = '10</>{}[]()=>+-*';
      const char  = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillStyle = isDark
        ? `rgba(0,212,255,0.04)`
        : `rgba(0,102,204,0.03)`;
      ctx.fillText(char, col.x, col.y);
      col.y += col.speed;
      if (col.y > H) { col.y = -20; }
    });

    requestAnimationFrame(drawCanvas);
  }
  drawCanvas();


  // ── 5. TYPING ANIMATION ──────────────────────────
  const typingEl = document.getElementById('typingText');
  const roles    = [
    'Frontend Developer',
    'Creative Coder',
    'Web Designer',
    'UI/UX Enthusiast',
    'Future Software Engineer'
  ];
  let rIdx = 0, cIdx = 0, deleting = false;

  function startTyping() {
    function type() {
      const current = roles[rIdx];
      if (!deleting) {
        typingEl.textContent = current.slice(0, cIdx + 1);
        cIdx++;
        if (cIdx === current.length) {
          deleting = true;
          setTimeout(type, 1800);
          return;
        }
        setTimeout(type, 80);
      } else {
        typingEl.textContent = current.slice(0, cIdx - 1);
        cIdx--;
        if (cIdx === 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
        }
        setTimeout(type, 45);
      }
    }
    type();
  }


  // ── 6. NAVBAR SCROLL BEHAVIOR ────────────────────
  const navbar  = document.getElementById('navbar');
  const navLinksAll = document.querySelectorAll('.nav-link');
  const sections    = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Sticky style
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlight
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) {
        current = sec.getAttribute('id');
      }
    });
    navLinksAll.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });

    // Back to top
    const btt = document.getElementById('backToTop');
    if (window.scrollY > 400) {
      btt.classList.add('visible');
    } else {
      btt.classList.remove('visible');
    }
  });


  // ── 7. HAMBURGER MENU ────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinksAll.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });


  // ── 8. THEME TOGGLE ──────────────────────────────
  const themeToggle = document.getElementById('themeToggle');
  const html        = document.documentElement;

  // Restore saved preference
  const savedTheme = localStorage.getItem('dp-theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('dp-theme', next);
  });


  // ── 9. SCROLL REVEAL ─────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');
  const revealOpts = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = entry.target.parentElement.querySelectorAll('.reveal');
        let delay = 0;
        siblings.forEach((sib, idx) => {
          if (sib === entry.target) delay = idx * 80;
        });
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, Math.min(delay, 300));

        revealObserver.unobserve(entry.target);

        // Trigger skill bars if inside skills section
        const fills = entry.target.querySelectorAll('.skill-fill');
        fills.forEach(fill => {
          fill.style.width = fill.dataset.width + '%';
        });
      }
    });
  }, revealOpts);

  revealEls.forEach(el => revealObserver.observe(el));


  // ── 10. SKILL BARS (triggered by reveal) ─────────
  // Also handle direct observation for skill categories
  const skillCategories = document.querySelectorAll('.skill-category');
  const skillObserver   = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.skill-fill');
        setTimeout(() => {
          fills.forEach(fill => {
            fill.style.width = fill.dataset.width + '%';
          });
        }, 200);
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  skillCategories.forEach(cat => skillObserver.observe(cat));


  // ── 11. COUNTER ANIMATION ────────────────────────
  const counters = document.querySelectorAll('.stat-num[data-count]');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.count);
        let current  = 0;
        const step   = Math.ceil(target / 60);
        const timer  = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = current;
        }, 20);
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => countObserver.observe(c));


  // ── 12. PROJECT FILTER ───────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.transition = 'all 0.35s ease';
        if (match) {
          card.classList.remove('hidden');
          card.style.transform = '';
          card.style.opacity   = '1';
        } else {
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => card.classList.add('hidden'), 350);
        }
      });
    });
  });


  // ── 13. 3D TILT CARDS ────────────────────────────
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -8;
      const rotateY = ((x - cx) / cx) *  8;
      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.01)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s ease';
      card.style.transform  = '';
      setTimeout(() => card.style.transition = '', 500);
    });
  });


  // ── 14. CONTACT FORM ─────────────────────────────
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name    = document.getElementById('fname').value.trim();
    const email   = document.getElementById('femail').value.trim();
    const message = document.getElementById('fmessage').value.trim();

    if (!name || !email || !message) return;

    // Simulate sending (replace with your backend/EmailJS/Formspree)
    const submitBtn = form.querySelector('.btn-primary');
    submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
    submitBtn.disabled  = true;

    setTimeout(() => {
      submitBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
      submitBtn.disabled  = false;
      successMsg.classList.add('visible');
      form.reset();
      setTimeout(() => successMsg.classList.remove('visible'), 5000);
    }, 1500);
  });


  // ── 15. BACK TO TOP ──────────────────────────────
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  // ── 16. SMOOTH ANCHOR SCROLL ─────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.offsetTop - 72; // navbar height
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  // ── 17. CANVAS RESIZE ────────────────────────────
  window.addEventListener('resize', () => {
    resizeCanvas();
    createParticles();
  });


  // ── 18. PROFILE IMAGE TILT ───────────────────────
  const profileGlow = document.querySelector('.profile-glow-ring');
  if (profileGlow) {
    profileGlow.addEventListener('mousemove', e => {
      const card = profileGlow.querySelector('.profile-card');
      const rect = profileGlow.getBoundingClientRect();
      const x    = (e.clientX - rect.left - rect.width  / 2) / 12;
      const y    = (e.clientY - rect.top  - rect.height / 2) / 12;
      card.style.transform = `perspective(400px) rotateY(${x}deg) rotateX(${-y}deg) scale(1.04)`;
    });
    profileGlow.addEventListener('mouseleave', () => {
      const card = profileGlow.querySelector('.profile-card');
      card.style.transition = 'transform 0.5s ease';
      card.style.transform  = '';
      setTimeout(() => card.style.transition = '', 500);
    });
  }


  // ── 19. KEYBOARD NAVIGATION ──────────────────────
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
    if (e.key === 'd' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      themeToggle.click();
    }
  });


  // ── 20. CURSOR: Add cursor targets for dynamic items ──
  // Re-register on DOM updates (for filtered cards)
  function reRegisterCursorTargets() {
    document.querySelectorAll(hoverTargets).forEach(el => {
      el.removeEventListener('mouseenter', onHoverEnter);
      el.removeEventListener('mouseleave', onHoverLeave);
      el.addEventListener('mouseenter', onHoverEnter);
      el.addEventListener('mouseleave', onHoverLeave);
    });
  }
  function onHoverEnter() { ring.classList.add('hover'); }
  function onHoverLeave() { ring.classList.remove('hover'); }
  reRegisterCursorTargets();

  const hoverTargets = 'a, button, .project-card, .service-card, .cert-card, .stat-card, .tech-icon-pill, .social-pill, .filter-btn, .timeline-card';

  // ── 21. SECTION ENTRANCE: stagger delays ─────────
  document.querySelectorAll('.projects-grid .reveal').forEach((el, i) => {
    el.style.transitionDelay = `${i * 80}ms`;
  });
  document.querySelectorAll('.services-grid .reveal').forEach((el, i) => {
    el.style.transitionDelay = `${i * 100}ms`;
  });
  document.querySelectorAll('.certs-grid .reveal').forEach((el, i) => {
    el.style.transitionDelay = `${i * 70}ms`;
  });


  // ── 22. NEON SECTION BACKGROUND PULSE ────────────
  // Subtle radial glow that shifts slowly in hero
  let glowAngle = 0;
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    setInterval(() => {
      glowAngle += 0.5;
      const x = 50 + Math.sin(glowAngle * Math.PI / 180) * 15;
      const y = 50 + Math.cos(glowAngle * Math.PI / 180) * 12;
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      if (isDark) {
        heroSection.style.background = `radial-gradient(ellipse at ${x}% ${y}%, rgba(124,58,237,0.12) 0%, rgba(0,212,255,0.05) 40%, transparent 70%), var(--bg-primary)`;
      } else {
        heroSection.style.background = `radial-gradient(ellipse at ${x}% ${y}%, rgba(0,102,204,0.06) 0%, rgba(109,40,217,0.03) 40%, transparent 70%), var(--bg-primary)`;
      }
    }, 60);
  }


  console.log(`
  ██████╗ ██████╗
  ██╔══██╗██╔══██╗
  ██║  ██║██████╔╝
  ██║  ██║██╔═══╝
  ██████╔╝██║
  ╚═════╝ ╚═╝

  🚀 Dhairya Patel — Portfolio v1.0
  ✨ Built with passion & coffee
  📧 Contact: dhairya@example.com
  `);

}); // end DOMContentLoaded