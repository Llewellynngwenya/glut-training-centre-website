/* =============================================
   GLUT COMPUTER TRAINING CENTRE - script.js
   Enhanced JS: Animations, 3D Scroll, Floating
   ============================================= */

/* ── Preloader ── */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.classList.add('fade-out');
    setTimeout(() => preloader.remove(), 600);
  }
  initAll();
});

function initAll() {
  initScrollReveal();
  initParallax();
  init3DTiltCards();
  initTypingHero();
  initCounters();
  initFloatingImages();
  initNavScroll();
  initParticles();
  initFAQ();
  initMobileMenu();
}

/* ── Scroll Reveal (Intersection Observer) ── */
function initScrollReveal() {
  const reveals = document.querySelectorAll(
    '.program-card, .why-card, .value-card, .goal-card, ' +
    '.blog-card, .job-card, .icon-box, .contacts-card, ' +
    '.about-container, .vm-card, .service-card, .why-feature'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Staggered delay based on sibling index
        const siblings = [...entry.target.parentElement.children];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, idx * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => {
    el.classList.add('reveal-hidden');
    observer.observe(el);
  });

  // Section headings fade-up
  document.querySelectorAll('h2, .section-title').forEach(el => {
    el.classList.add('heading-hidden');
    const hObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('heading-visible');
          hObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    hObs.observe(el);
  });
}

/* ── Parallax on Scroll ── */
function initParallax() {
  const hero = document.querySelector('.hero');
  const heroImg = document.querySelector('.homeim, .hero img');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (hero) {
      hero.style.backgroundPositionY = `${scrollY * 0.4}px`;
    }
    if (heroImg) {
      heroImg.style.transform = `translateY(${scrollY * 0.15}px) rotate(${scrollY * 0.01}deg)`;
    }
  }, { passive: true });
}

/* ── 3D Tilt on Cards ── */
function init3DTiltCards() {
  const cards = document.querySelectorAll(
    '.program-card, .why-card, .blog-card, .job-card, .value-card, .goal-card'
  );
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -10;
      const rotateY = ((x - cx) / cx) * 10;
      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
      card.style.transition = 'transform 0.1s ease';
      // Shine overlay
      const shine = card.querySelector('.card-shine');
      if (shine) {
        shine.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.18) 0%, transparent 70%)`;
      }
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) scale(1)';
      card.style.transition = 'transform 0.5s ease';
    });
    // Add shine div
    const shine = document.createElement('div');
    shine.className = 'card-shine';
    card.style.position = 'relative';
    card.style.overflow = 'hidden';
    card.appendChild(shine);
  });
}

/* ── Typing Effect on Hero ── */
function initTypingHero() {
  const heroH2 = document.querySelector('.hero h2');
  if (!heroH2) return;
  const text = heroH2.textContent;
  heroH2.textContent = '';
  heroH2.style.borderRight = '3px solid #05BFDB';
  heroH2.style.display = 'inline-block';
  let i = 0;
  const type = () => {
    if (i < text.length) {
      heroH2.textContent += text[i++];
      setTimeout(type, 45);
    } else {
      // Blink cursor then remove
      setTimeout(() => heroH2.style.borderRight = 'none', 1500);
    }
  };
  setTimeout(type, 400);
}

/* ── Animated Counters ── */
function initCounters() {
  // Inject a stats bar if on index page
  const aboutSection = document.querySelector('.about-preview');
  if (!aboutSection) return;

  const statsBar = document.createElement('div');
  statsBar.className = 'stats-bar';
  statsBar.innerHTML = `
    <div class="stat-item"><span class="counter" data-target="500">0</span><p>Students Trained</p></div>
    <div class="stat-item"><span class="counter" data-target="13">0</span><p>Years Experience</p></div>
    <div class="stat-item"><span class="counter" data-target="5">0</span><p>Courses Offered</p></div>
    <div class="stat-item"><span class="counter" data-target="98">0</span><p>% Satisfaction</p></div>
  `;
  aboutSection.after(statsBar);

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.counter').forEach(counter => {
          const target = +counter.dataset.target;
          let current = 0;
          const step = Math.ceil(target / 60);
          const tick = () => {
            current = Math.min(current + step, target);
            counter.textContent = current + (counter.dataset.suffix || '');
            if (current < target) requestAnimationFrame(tick);
          };
          tick();
        });
        obs.disconnect();
      }
    });
  }, { threshold: 0.3 });
  obs.observe(statsBar);
}

/* ── Floating / Orbiting Images ── */
function initFloatingImages() {
  // Make gallery images float at own pace
  document.querySelectorAll('.gallery img, .blog-card img').forEach((img, i) => {
    const duration = 3 + (i % 4) * 0.7;
    const delay = i * 0.3;
    img.style.animation = `floatImg ${duration}s ease-in-out ${delay}s infinite alternate`;
  });

  // Hero image gets its own orbit float
  const heroImg = document.querySelector('.homeim, .hero img');
  if (heroImg) {
    heroImg.style.animation = 'heroFloat 4s ease-in-out infinite';
  }

  // Icon boxes get pulse-float
  document.querySelectorAll('.icon-box i, .program-card i, .why-card i').forEach((ic, i) => {
    ic.style.animation = `iconPulse ${2 + (i % 3) * 0.4}s ease-in-out ${i * 0.2}s infinite alternate`;
    ic.style.display = 'inline-block';
  });
}

/* ── Sticky Nav with Shadow ── */
function initNavScroll() {
  const header = document.querySelector('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  }, { passive: true });
}

/* ── Canvas Particle Background (Hero) ── */
function initParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const canvas = document.createElement('canvas');
  canvas.id = 'particle-canvas';
  hero.prepend(canvas);
  const ctx = canvas.getContext('2d');

  let particles = [];
  const resize = () => {
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.r = Math.random() * 2.5 + 0.5;
      this.dx = (Math.random() - 0.5) * 0.6;
      this.dy = (Math.random() - 0.5) * 0.6;
      this.opacity = Math.random() * 0.5 + 0.2;
    }
    update() {
      this.x += this.dx;
      this.y += this.dy;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(5, 191, 219, ${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  // Connect nearby particles
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(5,191,219,${0.15 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();
}

/* ── FAQ Accordion ── */
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');
      const isOpen = answer.style.display === 'block';
      // Close all
      document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
      document.querySelectorAll('.faq-icon').forEach(ic => ic.textContent = '+');
      if (!isOpen) {
        answer.style.display = 'block';
        answer.style.animation = 'slideDown 0.3s ease';
        if (icon) icon.textContent = '−';
      }
    });
  });
}

/* ── Mobile Hamburger Menu ── */
function initMobileMenu() {
  const nav = document.querySelector('nav');
  if (!nav) return;
  const burger = document.createElement('button');
  burger.className = 'hamburger';
  burger.innerHTML = '<span></span><span></span><span></span>';
  burger.setAttribute('aria-label', 'Toggle menu');
  nav.prepend(burger);
  const ul = nav.querySelector('ul');
  burger.addEventListener('click', () => {
    ul.classList.toggle('nav-open');
    burger.classList.toggle('active');
  });
}

/* ── Smooth Scroll for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Back to Top Button ── */
const backTop = document.createElement('button');
backTop.id = 'back-top';
backTop.innerHTML = '&#8679;';
backTop.title = 'Back to top';
document.body.appendChild(backTop);
window.addEventListener('scroll', () => {
  backTop.style.opacity = window.scrollY > 400 ? '1' : '0';
  backTop.style.pointerEvents = window.scrollY > 400 ? 'auto' : 'none';
}, { passive: true });
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
