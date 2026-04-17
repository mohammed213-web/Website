/* ============================================================
   M20 CAPITAL GROUP — JAVASCRIPT
   Navigation | Particles | Cursor | Animations | Interactions
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // PAGE LOADER
  // ============================================================
  const loader = document.getElementById('pageLoader');
  setTimeout(() => {
    loader.classList.add('done');
    // Trigger initial animations after load
    setTimeout(() => triggerReveal(), 100);
  }, 1900);


  // ============================================================
  // CUSTOM CURSOR
  // ============================================================
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  const hoverEls = document.querySelectorAll('a, button, [data-tilt], .intel-card, .team-card, .phase-card, .lib-item');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });


  // ============================================================
  // PARTICLE CANVAS
  // ============================================================
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function createParticles() {
    particles = [];
    const count = Math.floor(W * H / 18000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.1,
        gold: Math.random() > 0.7,
      });
    }
  }
  createParticles();
  window.addEventListener('resize', createParticles);

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold
        ? `rgba(201, 168, 76, ${p.alpha})`
        : `rgba(130, 160, 200, ${p.alpha * 0.5})`;
      ctx.fill();

      // Draw connections
      particles.slice(i + 1).forEach(p2 => {
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          const alpha = (1 - dist / 120) * 0.08;
          ctx.strokeStyle = `rgba(201, 168, 76, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();


  // ============================================================
  // NAVIGATION & PAGE ROUTING
  // ============================================================
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const allPages = document.querySelectorAll('.page');
  const allLinks = document.querySelectorAll('[data-page]');

  // Scroll handler for navbar
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });

  // Page navigation
  function navigateTo(pageId) {
    allPages.forEach(p => p.classList.remove('active'));
    const target = document.getElementById(pageId);
    if (target) {
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Close mobile menu
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      // Trigger animations
      setTimeout(() => triggerReveal(), 100);
      setTimeout(() => animateCounters(), 400);
    }
  }

  allLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const pageId = link.getAttribute('data-page');
      if (pageId) navigateTo(pageId);
    });
  });

  // Handle hash on load
  function handleHash() {
    const hash = window.location.hash.slice(1);
    const validPage = hash && document.getElementById(hash);
    if (validPage) {
      navigateTo(hash);
    } else {
      navigateTo('home');
    }
  }
  handleHash();


  // ============================================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================================
  function triggerReveal() {
    const activePage = document.querySelector('.page.active');
    if (!activePage) return;

    const revealEls = activePage.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    revealEls.forEach(el => el.classList.remove('visible'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealEls.forEach(el => observer.observe(el));

    // Immediately show elements in view
    setTimeout(() => {
      revealEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add('visible');
        }
      });
    }, 50);
  }


  // ============================================================
  // ANIMATED COUNTERS
  // ============================================================
  function animateCounters() {
    const activePage = document.querySelector('.page.active');
    if (!activePage) return;

    const counters = activePage.querySelectorAll('[data-count]');
    counters.forEach(el => {
      const target = parseInt(el.getAttribute('data-count'));
      const duration = 1800;
      const start = performance.now();
      const startVal = 0;

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(startVal + (target - startVal) * eased);
        el.textContent = current >= 1000 ? current.toLocaleString() : current;
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target >= 1000 ? target.toLocaleString() : target;
      }
      requestAnimationFrame(update);
    });
  }
  setTimeout(animateCounters, 500);


  // ============================================================
  // 3D TILT EFFECT
  // ============================================================
  function initTilt() {
    const activePage = document.querySelector('.page.active');
    if (!activePage) return;

    const tiltEls = activePage.querySelectorAll('[data-tilt]');
    tiltEls.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        const tiltX = dy * -8;
        const tiltY = dx * 8;
        el.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(6px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0)';
        el.style.transition = 'transform 0.5s ease';
      });
      el.addEventListener('mouseenter', () => {
        el.style.transition = 'transform 0.1s ease';
      });
    });
  }

  // Re-init tilt on page change
  const origNavigate = navigateTo;
  window.addEventListener('pagechange', initTilt);
  document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', () => setTimeout(initTilt, 200));
  });
  setTimeout(initTilt, 200);


  // ============================================================
  // PIPELINE STEP PROGRESS ANIMATION
  // ============================================================
  function initPipelineAnimation() {
    const activePage = document.querySelector('.page.active');
    if (!activePage) return;

    const pipelineSteps = activePage.querySelectorAll('.pipeline-step');
    pipelineSteps.forEach((step, i) => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              step.style.opacity = '1';
              step.style.transform = 'translateX(0)';
            }, i * 150);
          }
        });
      }, { threshold: 0.3 });

      step.style.opacity = '0';
      step.style.transform = 'translateX(-20px)';
      step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(step);
    });
  }

  document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', () => setTimeout(initPipelineAnimation, 300));
  });
  setTimeout(initPipelineAnimation, 300);


  // ============================================================
  // PHASE CARD HOVER GLOW
  // ============================================================
  document.addEventListener('mousemove', (e) => {
    const activePage = document.querySelector('.page.active');
    if (!activePage) return;
    const cards = activePage.querySelectorAll('.phase-card, .case-card, .testimonial-card, .mvv-card, .intel-card-front, .service-col');
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });


  // ============================================================
  // FORM INTERACTIONS
  // ============================================================
  // Library Subscribe
  const libSubscribe = document.getElementById('libSubscribe');
  if (libSubscribe) {
    libSubscribe.addEventListener('click', () => {
      const email = document.getElementById('libEmail').value;
      if (email && email.includes('@')) {
        document.getElementById('libConfirm').style.display = 'block';
        document.getElementById('libEmail').value = '';
        libSubscribe.textContent = '✓ Subscribed';
        libSubscribe.style.background = 'linear-gradient(135deg, #4a7c59, #5a8c6a)';
      } else {
        document.getElementById('libEmail').style.borderColor = '#c0392b';
        document.getElementById('libEmail').focus();
        setTimeout(() => document.getElementById('libEmail').style.borderColor = '', 2000);
      }
    });
  }

  // Analyze Subscribe
  const analyzeSubscribe = document.getElementById('analyzeSubscribe');
  if (analyzeSubscribe) {
    analyzeSubscribe.addEventListener('click', () => {
      const email = document.getElementById('analyzeEmail').value;
      if (email && email.includes('@')) {
        document.getElementById('analyzeConfirm').style.display = 'block';
        document.getElementById('analyzeEmail').value = '';
        analyzeSubscribe.textContent = '✓ Subscribed';
        analyzeSubscribe.style.background = 'linear-gradient(135deg, #4a7c59, #5a8c6a)';
      } else {
        document.getElementById('analyzeEmail').style.borderColor = '#c0392b';
        document.getElementById('analyzeEmail').focus();
        setTimeout(() => document.getElementById('analyzeEmail').style.borderColor = '', 2000);
      }
    });
  }

  // Contact Form
  const contactSubmit = document.getElementById('contactSubmit');
  if (contactSubmit) {
    contactSubmit.addEventListener('click', () => {
      const firstName = document.getElementById('firstName').value;
      const lastName = document.getElementById('lastName').value;
      const email = document.getElementById('contactEmail').value;

      if (firstName && lastName && email && email.includes('@')) {
        document.getElementById('contactConfirm').style.display = 'block';
        contactSubmit.textContent = '✓ Inquiry Submitted';
        contactSubmit.style.background = 'linear-gradient(135deg, #4a7c59, #5a8c6a)';
        ['firstName','lastName','contactEmail','contactPhone','contactMessage'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.value = '';
        });
      } else {
        // Highlight empty required fields
        ['firstName','lastName','contactEmail'].forEach(id => {
          const el = document.getElementById(id);
          if (el && !el.value) {
            el.style.borderColor = '#c0392b';
            el.style.boxShadow = '0 0 0 3px rgba(192, 57, 43, 0.15)';
            setTimeout(() => {
              el.style.borderColor = '';
              el.style.boxShadow = '';
            }, 2500);
          }
        });
      }
    });
  }


  // ============================================================
  // NAVBAR ACTIVE STATE
  // ============================================================
  function updateNavActiveState(pageId) {
    document.querySelectorAll('.dropdown-item, .mobile-link').forEach(link => {
      link.classList.remove('active-link');
      if (link.getAttribute('data-page') === pageId) {
        link.classList.add('active-link');
      }
    });
  }

  // Add active link CSS
  const activeStyle = document.createElement('style');
  activeStyle.textContent = '.active-link { color: var(--gold) !important; background: var(--gold-pale); border-radius: 8px; }';
  document.head.appendChild(activeStyle);

  allLinks.forEach(link => {
    link.addEventListener('click', () => {
      const pageId = link.getAttribute('data-page');
      if (pageId) updateNavActiveState(pageId);
    });
  });


  // ============================================================
  // GOLD LINE DRAWING ANIMATION
  // ============================================================
  const goldLines = document.querySelectorAll('.gold-line');
  const lineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.transform = 'scaleX(1)';
      }
    });
  }, { threshold: 0.5 });
  goldLines.forEach(line => {
    line.style.transformOrigin = 'left';
    line.style.transform = 'scaleX(0)';
    line.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.3s';
    lineObserver.observe(line);
  });


  // ============================================================
  // HERO CUBE - PAUSE ON HOVER
  // ============================================================
  const cube = document.querySelector('.cube');
  const cubeWrapper = document.querySelector('.cube-wrapper');
  if (cube && cubeWrapper) {
    cubeWrapper.addEventListener('mouseenter', () => {
      cube.style.animationPlayState = 'paused';
    });
    cubeWrapper.addEventListener('mouseleave', () => {
      cube.style.animationPlayState = 'running';
    });
  }


  // ============================================================
  // SMOOTH SCROLL FOR ANCHOR LINKS WITHIN PAGE
  // ============================================================
  document.querySelectorAll('.pipeline-node, .phase-card').forEach(el => {
    el.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.1)';
    });
    el.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });


  // ============================================================
  // LIB ITEMS - CLICK RIPPLE
  // ============================================================
  document.querySelectorAll('.lib-item').forEach(item => {
    item.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      ripple.style.cssText = `
        position: absolute;
        width: 10px; height: 10px;
        border-radius: 50%;
        background: rgba(201,168,76,0.3);
        left: ${e.clientX - rect.left - 5}px;
        top: ${e.clientY - rect.top - 5}px;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `
    @keyframes ripple {
      to { transform: scale(30); opacity: 0; }
    }
  `;
  document.head.appendChild(rippleStyle);


  // ============================================================
  // BUTTON RIPPLE EFFECT
  // ============================================================
  document.querySelectorAll('.btn-primary, .btn-ghost, .btn-gold-sm').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px; height: ${size}px;
        border-radius: 50%;
        background: rgba(255,255,255,0.2);
        left: ${e.clientX - rect.left - size/2}px;
        top: ${e.clientY - rect.top - size/2}px;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });


  // ============================================================
  // FLOATING NUMBERS IN HERO
  // ============================================================
  function createFloatingNumbers() {
    const heroEl = document.querySelector('.hero');
    if (!heroEl) return;

    const numbers = ['0.0%', '24', 'IRR', 'KSA', 'UAE', 'GCC', '99%', 'M20'];
    numbers.forEach((num, i) => {
      const el = document.createElement('div');
      el.textContent = num;
      el.style.cssText = `
        position: absolute;
        font-family: 'Cormorant Garamond', serif;
        font-size: ${Math.random() * 1.2 + 0.7}rem;
        color: rgba(201, 168, 76, 0.06);
        pointer-events: none;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: floatNumber ${8 + Math.random() * 8}s ease-in-out infinite;
        animation-delay: ${Math.random() * -10}s;
        z-index: 0;
        user-select: none;
        letter-spacing: 0.1em;
      `;
      heroEl.querySelector('.hero-bg').appendChild(el);
    });
  }
  createFloatingNumbers();

  const floatNumberStyle = document.createElement('style');
  floatNumberStyle.textContent = `
    @keyframes floatNumber {
      0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.5; }
      25% { transform: translateY(-30px) rotate(5deg); opacity: 1; }
      75% { transform: translateY(20px) rotate(-3deg); opacity: 0.3; }
    }
  `;
  document.head.appendChild(floatNumberStyle);


  // ============================================================
  // PHASE CARDS — SEQUENTIAL ANIMATION ON PAGE ENTER
  // ============================================================
  function animatePhaseGrid() {
    const activePage = document.querySelector('.page.active');
    if (!activePage) return;
    const phaseCards = activePage.querySelectorAll('.phase-card');
    phaseCards.forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 200 + i * 100);
    });
  }
  document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', () => setTimeout(animatePhaseGrid, 300));
  });


  // ============================================================
  // APPROACH STEPS — SCROLL-TRIGGERED STAGGER
  // ============================================================
  const approachObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const steps = entry.target.querySelectorAll('.approach-step');
        steps.forEach((step, i) => {
          setTimeout(() => {
            step.style.opacity = '1';
            step.style.transform = 'translateX(0)';
          }, i * 150);
        });
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.approach-pipeline').forEach(pipeline => {
    pipeline.querySelectorAll('.approach-step').forEach(step => {
      step.style.opacity = '0';
      step.style.transform = 'translateX(-20px)';
      step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    approachObserver.observe(pipeline);
  });


  // ============================================================
  // CASE CARD — OUTCOME NUMBER ANIMATION
  // ============================================================
  const caseObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.case-card').forEach(card => caseObserver.observe(card));

  const caseStyle = document.createElement('style');
  caseStyle.textContent = `
    .case-card { transition: opacity 0.6s ease, transform 0.6s ease; }
    .case-card:not(.revealed) { opacity: 0; transform: translateY(30px); }
    .case-card.revealed { opacity: 1; transform: translateY(0); }
  `;
  document.head.appendChild(caseStyle);


  // ============================================================
  // TESTIMONIAL CARDS — HOVER 3D
  // ============================================================
  document.querySelectorAll('.testimonial-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      card.style.transform = `perspective(600px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
    });
  });


  // ============================================================
  // NAVBAR LINK UNDERLINE ANIMATION
  // ============================================================
  const navStyle = document.createElement('style');
  navStyle.textContent = `
    .nav-btn {
      position: relative;
    }
    .nav-btn::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 50%;
      transform: translateX(-50%) scaleX(0);
      width: 80%;
      height: 1px;
      background: var(--gold);
      transition: transform 0.3s ease;
    }
    .nav-btn:hover::after { transform: translateX(-50%) scaleX(1); }
    .nav-cta:hover { transform: translateY(-1px); }
    .stat-box { transition: all 0.4s ease; }
    .stat-box:hover .stat-box-num { color: var(--gold-bright); }
  `;
  document.head.appendChild(navStyle);


  // ============================================================
  // DYNAMIC BACKGROUND GRADIENT SHIFT ON MOUSE
  // ============================================================
  let bgAnimFrame;
  document.addEventListener('mousemove', (e) => {
    cancelAnimationFrame(bgAnimFrame);
    bgAnimFrame = requestAnimationFrame(() => {
      const xPercent = (e.clientX / window.innerWidth) * 100;
      const yPercent = (e.clientY / window.innerHeight) * 100;
      document.body.style.background = `radial-gradient(ellipse at ${xPercent}% ${yPercent}%, rgba(25,35,65,0.8) 0%, var(--navy) 60%)`;
    });
  });


  // ============================================================
  // INTELLIGENCE CARD — TOUCH SUPPORT (FLIP)
  // ============================================================
  document.querySelectorAll('.intel-card').forEach(card => {
    let flipped = false;
    card.addEventListener('touchend', (e) => {
      e.preventDefault();
      flipped = !flipped;
      card.querySelector('.intel-card-inner').style.transform = flipped ? 'rotateY(180deg)' : '';
    });
  });

  document.querySelectorAll('.team-card').forEach(card => {
    let flipped = false;
    card.addEventListener('touchend', (e) => {
      e.preventDefault();
      flipped = !flipped;
      card.querySelector('.team-card-inner').style.transform = flipped ? 'rotateY(180deg)' : '';
    });
  });


  // ============================================================
  // INPUT FOCUS ENHANCEMENT
  // ============================================================
  document.querySelectorAll('.form-input').forEach(input => {
    const label = input.previousElementSibling;
    input.addEventListener('focus', () => {
      if (label && label.tagName === 'LABEL') {
        label.style.color = 'var(--gold)';
      }
    });
    input.addEventListener('blur', () => {
      if (label && label.tagName === 'LABEL') {
        label.style.color = '';
      }
    });
  });


  // ============================================================
  // FOOTER REVEAL ON SCROLL
  // ============================================================
  const footer = document.querySelector('.footer');
  if (footer) {
    const footerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          footer.style.opacity = '1';
          footer.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });
    footer.style.opacity = '0';
    footer.style.transform = 'translateY(20px)';
    footer.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    footerObserver.observe(footer);
  }


  // ============================================================
  // GOLD SHIMMER EFFECT ON LOGO
  // ============================================================
  const logoStyle = document.createElement('style');
  logoStyle.textContent = `
    .logo-m20 {
      background: linear-gradient(90deg, var(--gold), var(--gold-bright), var(--gold));
      background-size: 200%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 4s linear infinite;
    }
    @keyframes shimmer {
      0% { background-position: 0% 50%; }
      100% { background-position: 200% 50%; }
    }
    .footer .logo-m20 {
      font-size: 2rem;
    }
  `;
  document.head.appendChild(logoStyle);


  // ============================================================
  // KEYBOARD NAVIGATION
  // ============================================================
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
    }
  });


  // ============================================================
  // WINDOW RESIZE — RE-INIT
  // ============================================================
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      triggerReveal();
      initTilt();
    }, 300);
  });


  // ============================================================
  // LOG
  // ============================================================
  console.log('%cM20 Capital Group', 'font-size:1.5rem;color:#c9a84c;font-weight:bold;font-family:Georgia,serif');
  console.log('%cPrivate Investment Advisory — UAE · KSA · Egypt', 'color:#8892a4;font-size:0.8rem');

});
