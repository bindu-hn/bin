/**
 * Bindu H N — Portfolio  |  script.js
 * Navbar scroll, mobile menu, scroll-reveal, skill bars,
 * active section highlight, contact form validation.
 */

'use strict';

/* ── Helpers ── */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ═══════════════════════════════════════════════════
   NAVBAR — scroll shadow + active link
   ═══════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar   = $('#navbar');
  const navLinks = $$('.nav-link');

  // Scroll shadow
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active section highlight via IntersectionObserver
  const sections = $$('main section[id]');
  if (!sections.length) return;

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(a => {
            const matches = a.getAttribute('href') === `#${id}`;
            a.classList.toggle('active', matches);
            a.setAttribute('aria-current', matches ? 'location' : 'false');
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach(s => io.observe(s));
})();

/* ═══════════════════════════════════════════════════
   MOBILE MENU
   ═══════════════════════════════════════════════════ */
(function initMobileMenu() {
  const toggle  = $('#navToggle');
  const menu    = $('#navMenu');
  const navLinks = $$('.nav-link');

  if (!toggle || !menu) return;

  const open  = () => { menu.classList.add('open');  toggle.classList.add('open');  toggle.setAttribute('aria-expanded', 'true');  document.body.style.overflow = 'hidden'; };
  const close = () => { menu.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
  const isOpen = () => menu.classList.contains('open');

  toggle.addEventListener('click', () => isOpen() ? close() : open());

  // Close on link click
  navLinks.forEach(a => a.addEventListener('click', close));

  // Close on outside click
  document.addEventListener('click', e => {
    if (isOpen() && !menu.contains(e.target) && !toggle.contains(e.target)) close();
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) { close(); toggle.focus(); }
  });
})();

/* ═══════════════════════════════════════════════════
   SCROLL REVEAL
   ═══════════════════════════════════════════════════ */
(function initReveal() {
  // Mark all section children as reveal targets
  $$('.section .container > *').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--i', i % 6); // cap delay stagger
  });

  // Also mark individual cards
  $$('.project-card, .skill-group, .achievement-card, .edu-card, .stat-card').forEach(el => {
    if (!el.classList.contains('reveal')) el.classList.add('reveal');
  });

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  $$('.reveal').forEach(el => io.observe(el));
})();

/* ═══════════════════════════════════════════════════
   SKILL BAR ANIMATION
   ═══════════════════════════════════════════════════ */
(function initSkillBars() {
  const fills = $$('.skill-fill');
  if (!fills.length) return;

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  fills.forEach(f => io.observe(f));
})();

/* ═══════════════════════════════════════════════════
   BACK TO TOP BUTTON
   ═══════════════════════════════════════════════════ */
(function initBackToTop() {
  const btn = $('#backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ═══════════════════════════════════════════════════
   CONTACT FORM VALIDATION
   ═══════════════════════════════════════════════════ */
(function initContactForm() {
  const form       = $('#contactForm');
  if (!form) return;

  const successBanner = $('#formSuccess');
  const submitBtn     = $('#submitBtn');

  /* Validation rules */
  const rules = {
    name: {
      validate: v => v.trim().length >= 2,
      message:  'Please enter your name (at least 2 characters).',
    },
    email: {
      validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      message:  'Please enter a valid email address.',
    },
    message: {
      validate: v => v.trim().length >= 10,
      message:  'Please write a message (at least 10 characters).',
    },
  };

  function getField(name) {
    return form.querySelector(`[name="${name}"]`);
  }
  function getError(name) {
    return $(`#${name}Error`);
  }

  function validate(name) {
    const rule  = rules[name];
    if (!rule) return true;
    const field = getField(name);
    const err   = getError(name);
    const ok    = rule.validate(field.value);
    field.classList.toggle('invalid', !ok);
    err.textContent = ok ? '' : rule.message;
    return ok;
  }

  // Live validation on blur
  Object.keys(rules).forEach(name => {
    const field = getField(name);
    if (field) {
      field.addEventListener('blur', () => validate(name));
      field.addEventListener('input', () => {
        if (field.classList.contains('invalid')) validate(name);
      });
    }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const allValid = Object.keys(rules).map(validate).every(Boolean);
    if (!allValid) return;

    // Simulate send (replace with real fetch/formspree/etc.)
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Sending…';

    setTimeout(() => {
      successBanner.hidden = false;
      form.reset();
      Object.keys(rules).forEach(name => {
        const f = getField(name);
        if (f) f.classList.remove('invalid');
      });
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').textContent = 'Send Message';
      successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 1200);
  });
})();

/* ═══════════════════════════════════════════════════
   FOOTER YEAR
   ═══════════════════════════════════════════════════ */
(function setYear() {
  const el = $('#year');
  if (el) el.textContent = new Date().getFullYear();
})();

/* ═══════════════════════════════════════════════════
   SMOOTH SCROLL polyfill for browsers without it
   ═══════════════════════════════════════════════════ */
(function smoothScrollFallback() {
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id  = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ═══════════════════════════════════════════════════
   PROFILE PHOTO FALLBACK
   Shows initials overlay when profile.jpg is missing or fails.
   ═══════════════════════════════════════════════════ */
(function initPhotoFallback() {
  // Hero photo
  const heroPhoto    = $('#heroPhoto');
  const heroFallback = $('#heroPhotoFallback');

  if (heroPhoto && heroFallback) {
    const showFallback = () => {
      heroPhoto.style.display   = 'none';
      heroFallback.classList.add('visible');
    };

    if (!heroPhoto.complete || heroPhoto.naturalWidth === 0) {
      // Not yet loaded or already broken — hook error
      heroPhoto.addEventListener('error', showFallback);
      // Also check after a brief tick in case error already fired
      heroPhoto.addEventListener('load', () => {
        if (heroPhoto.naturalWidth === 0) showFallback();
      });
    }
  }

  // About avatar
  const aboutImg      = $('#aboutAvatar');
  const aboutFallback = $('#aboutAvatarFallback');

  if (aboutImg && aboutFallback) {
    const showAboutFallback = () => {
      aboutImg.style.display = 'none';
      aboutFallback.classList.add('visible');
    };

    aboutImg.addEventListener('error', showAboutFallback);
    aboutImg.addEventListener('load', () => {
      if (aboutImg.naturalWidth === 0) showAboutFallback();
    });
  }
})();

/* ═══════════════════════════════════════════════════
   RESUME DRAWER
   Open / close / focus-trap / keyboard / print
   ═══════════════════════════════════════════════════ */
(function initResumeDrawer() {
  const drawer  = $('#resumeDrawer');
  const overlay = $('#drawerOverlay');
  if (!drawer || !overlay) return;

  /* All opener buttons */
  const openers = [
    $('#resumeDrawerOpen'),   // navbar button
    $('#heroResumeBtn'),       // hero tertiary CTA
    $('#resumeSectionOpen'),   // resume section primary CTA
  ].filter(Boolean);

  const closeBtn   = $('#resumeDrawerClose');
  const printBtn   = $('#resumePrintBtn');

  /* ── State helpers ── */
  let previousFocus = null;

  function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    openers.forEach(b => b && b.setAttribute('aria-expanded', 'true'));

    previousFocus = document.activeElement;
    // Delay focus so the CSS transition doesn't fight the browser
    requestAnimationFrame(() => {
      closeBtn && closeBtn.focus();
    });
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    openers.forEach(b => b && b.setAttribute('aria-expanded', 'false'));

    if (previousFocus) {
      previousFocus.focus();
      previousFocus = null;
    }
  }

  function isOpen() { return drawer.classList.contains('open'); }

  /* ── Open / close triggers ── */
  openers.forEach(btn => btn && btn.addEventListener('click', openDrawer));
  closeBtn  && closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  /* ── Keyboard ── */
  document.addEventListener('keydown', e => {
    if (!isOpen()) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDrawer();
      return;
    }
    // Focus trap
    if (e.key !== 'Tab') return;
    const focusable = [...drawer.querySelectorAll(
      'a[href],button:not([disabled]),input,textarea,[tabindex]:not([tabindex="-1"])'
    )].filter(el => !el.closest('[aria-hidden="true"]'));
    if (!focusable.length) return;

    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ── Print button ── */
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      // Briefly open the drawer if closed, then print, then restore
      const wasOpen = isOpen();
      if (!wasOpen) openDrawer();
      setTimeout(() => {
        window.print();
        if (!wasOpen) closeDrawer();
      }, 200);
    });
  }

})();
