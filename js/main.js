/* ==========================================================================
   KENMA — interactions
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Header on scroll ---------- */
  const header = document.getElementById('site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 80);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Hero scroll-driven frame sequence ---------- */
  const hero = document.querySelector('.hero');
  const heroFrames = hero ? Array.from(hero.querySelectorAll('.hero-frame')) : [];
  const heroCount = document.getElementById('hero-frame-count');
  const heroBar = document.getElementById('hero-progress-bar');
  const heroPad = (n) => String(n).padStart(2, '0');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (hero && heroFrames.length && !reduceMotion.matches) {
    let active = 0;
    let ticking = false;

    const updateHero = () => {
      ticking = false;
      const distance = hero.offsetHeight - window.innerHeight;
      if (distance <= 0) return;

      const progress = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / distance));
      const index = Math.min(heroFrames.length - 1, Math.round(progress * (heroFrames.length - 1)));

      if (index !== active) {
        heroFrames[active].classList.remove('on');
        heroFrames[index].classList.add('on');
        active = index;
        if (heroCount) heroCount.textContent = `${heroPad(index + 1)} / ${heroPad(heroFrames.length)}`;
      }

      heroFrames[active].style.transform = `translateX(-50%) scale(${(1 + progress * 0.04).toFixed(4)})`;
      if (heroBar) heroBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const requestHeroUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateHero);
      }
    };

    window.addEventListener('scroll', requestHeroUpdate, { passive: true });
    window.addEventListener('resize', requestHeroUpdate);
    updateHero();
  }

  /* ---------- Accordions ---------- */
  document.querySelectorAll('.accordion').forEach((group) => {
    const items = group.querySelectorAll('.accordion-item');

    items.forEach((item) => {
      const head = item.querySelector('.accordion-head');
      const arrow = item.querySelector('.acc-arrow');
      const originalArrow = arrow ? arrow.textContent.trim() : '';

      head.addEventListener('click', () => {
        const willOpen = !item.classList.contains('open');

        items.forEach((other) => {
          other.classList.remove('open');
          other.querySelector('.accordion-head').setAttribute('aria-expanded', 'false');
          const otherArrow = other.querySelector('.acc-arrow');
          if (otherArrow) otherArrow.textContent = '↘';
        });

        if (willOpen) {
          item.classList.add('open');
          head.setAttribute('aria-expanded', 'true');
          if (arrow) arrow.textContent = originalArrow === '↘' ? '↗' : originalArrow;
        }
      });
    });
  });

  /* ---------- Testimonials ---------- */
  const testimonials = [
    { name: 'OLIVIA BENNETT', role: 'MARKETING SPECIALIST', image: 'assets/images/testimonial-portrait.png',
      quote: 'Kenma turned a rough idea into something extraordinary. The attention to detail, the honesty of the process, and the final artwork exceeded everything we imagined.' },
    { name: 'ETHAN BROOKS', role: 'CREATIVE DIRECTOR', image: 'assets/images/artist-portrait.png',
      quote: 'A rare combination of strong concept and flawless execution. Every mark felt intentional, and the final piece became the centerpiece of our entire campaign.' },
    { name: 'SOFIA KELLER', role: 'BRAND MANAGER', image: 'assets/images/work-woman-city.png',
      quote: 'Working with the studio was effortless. They listened, translated our brief into a clear visual direction, and delivered artwork that feels truly timeless.' },
    { name: 'LIAM CARTER', role: 'FOUNDER', image: 'assets/images/work-architect-portrait.png',
      quote: 'The process was transparent from the first sketch to the final detail. What arrived was not just an illustration, but a piece with real character and soul.' },
    { name: 'MAYA RIVERA', role: 'ART DIRECTOR', image: 'assets/images/work-smoke-face.png',
      quote: 'Beautiful graphite work, precise communication, and a genuine care for the outcome. I would commission another piece without a second thought.' },
    { name: 'NOAH FISCHER', role: 'PRODUCT LEAD', image: 'assets/images/artist-portrait.png',
      quote: 'They took a complicated brief and made it look simple. The final artwork gave our product the visual identity it had been missing.' },
    { name: 'AVA THOMPSON', role: 'EDITOR', image: 'assets/images/testimonial-portrait.png',
      quote: 'The restraint of the palette makes the work feel confident. Every detail earned its place — nothing decorative, everything deliberate.' },
    { name: 'DANIEL REED', role: 'PHOTOGRAPHER', image: 'assets/images/work-city-figure.png',
      quote: 'An artist who understands light, texture and composition. The portrait captures more than a likeness — it captures a mood.' },
    { name: 'EMILY CLARK', role: 'STUDIO OWNER', image: 'assets/images/work-woman-city.png',
      quote: 'From the initial reference study to the last correction, the craft was obvious. A collaborator I would recommend to anyone seeking original artwork.' }
  ];

  let current = 0;
  const quoteEl = document.getElementById('testi-quote');
  const nameEl = document.getElementById('testi-name');
  const roleEl = document.getElementById('testi-role');
  const imageEl = document.getElementById('testi-image');
  const countEl = document.getElementById('testi-count');
  const selectEl = document.getElementById('testi-select');

  const pad = (n) => String(n).padStart(2, '0');

  testimonials.forEach((item, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = `<span>${pad(i + 1)} — ${item.name}</span><span aria-hidden="true">↘</span>`;
    button.addEventListener('click', () => showTestimonial(i));
    selectEl.appendChild(button);
  });

  function showTestimonial(index) {
    current = (index + testimonials.length) % testimonials.length;
    const item = testimonials[current];

    quoteEl.style.opacity = '0';
    window.setTimeout(() => {
      quoteEl.textContent = item.quote;
      nameEl.textContent = item.name;
      roleEl.textContent = item.role;
      imageEl.src = item.image;
      imageEl.alt = `${item.name} portrait`;
      countEl.textContent = `${pad(current + 1)} / ${pad(testimonials.length)}`;
      quoteEl.style.opacity = '1';
    }, 220);

    selectEl.querySelectorAll('button').forEach((b, i) => b.classList.toggle('active', i === current));
  }

  document.getElementById('testi-prev').addEventListener('click', () => showTestimonial(current - 1));
  document.getElementById('testi-next').addEventListener('click', () => showTestimonial(current + 1));
  showTestimonial(0);

  /* ---------- Contact form ---------- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.fullname.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailOk || !message) {
      status.style.color = '#fb0004';
      status.textContent = 'PLEASE COMPLETE THE REQUIRED FIELDS WITH A VALID EMAIL ADDRESS.';
      return;
    }

    status.style.color = '#7fe08a';
    status.textContent = 'THANK YOU — YOUR INQUIRY HAS BEEN RECEIVED. I WILL BE IN TOUCH SOON.';
    form.reset();
  });

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }
})();
