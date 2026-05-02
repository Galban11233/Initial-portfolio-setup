/* ==============================================
   main.js
   All interactive JavaScript for Jay-El website
   ============================================== */


/* ══════════════════════════════════════════════
   DARK MODE
   Persists preference in localStorage.
   Falls back to system preference on first visit.
══════════════════════════════════════════════ */

const html        = document.documentElement;
const darkToggles = document.querySelectorAll('#darkToggle, #darkToggleMobile');

/**
 * Apply or remove dark mode on <html>.
 * @param {boolean} on - true to enable dark mode
 */
function applyDark(on) {
  html.classList.toggle('dark', on);
  localStorage.setItem('dark', on ? '1' : '0');
}

// Toggle on button click
darkToggles.forEach(btn =>
  btn.addEventListener('click', () => applyDark(!html.classList.contains('dark')))
);


/* ══════════════════════════════════════════════
   MOBILE MENU TOGGLE
   Opens / closes the hamburger dropdown.
══════════════════════════════════════════════ */

const menuBtn    = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
  const isHidden = mobileMenu.classList.toggle('hidden');
  mobileMenu.classList.toggle('flex', !isHidden);
});

// Close menu when any link inside it is clicked
mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
  })
);


/* ══════════════════════════════════════════════
   NAVBAR SCROLL BLUR
   Enhances the glass nav backdrop on scroll.
══════════════════════════════════════════════ */

window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.style.backdropFilter = window.scrollY > 10 ? 'blur(20px)' : '';
}, { passive: true });


/* ══════════════════════════════════════════════
   TYPING EFFECT
   Loops through typing and clearing "Jay-El".
══════════════════════════════════════════════ */

const typedEl = document.getElementById('typed-text');
const word    = 'Jay-El';
let   idx     = 0;

function type() {
  if (!typedEl) return;

  if (idx <= word.length) {
    typedEl.textContent = word.slice(0, idx++);
    // Pause at end of word, then restart
    const delay = idx <= word.length ? 130 : 3000;
    setTimeout(type, delay);
  } else {
    idx = 0;
    setTimeout(type, 500);
  }
}

// Start typing after hero animation begins
if (typedEl) {
  setTimeout(type, 800);
}


/* ══════════════════════════════════════════════
   SCROLL REVEAL
   Fade-in + slide-up elements as they enter the viewport.
══════════════════════════════════════════════ */

const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // animate once only
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));


/* ══════════════════════════════════════════════
   SCROLL-TO-TOP BUTTON
   Appears after scrolling 300px down.
══════════════════════════════════════════════ */

const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('hidden-btn', window.scrollY < 300);
}, { passive: true });

scrollTopBtn.addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);


/* ══════════════════════════════════════════════
   CONTACT FORM VALIDATION
   Validates required fields and email format
   before showing a success message.
══════════════════════════════════════════════ */

const form = document.getElementById('contactForm');

/**
 * Show or hide a named error element.
 * @param {string} id   - element ID of the error paragraph
 * @param {boolean} show - true to show, false to hide
 */
function showErr(id, show) {
  document.getElementById(id).classList.toggle('hidden', !show);
}

/**
 * Basic email format check.
 * @param {string} value
 * @returns {boolean}
 */
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const nameInvalid  = !name;
  const emailInvalid = !email || !isValidEmail(email);
  const msgInvalid   = !message;

  // Show or hide field-level errors
  showErr('nameErr',  nameInvalid);
  showErr('emailErr', emailInvalid);
  showErr('msgErr',   msgInvalid);

  if (nameInvalid || emailInvalid || msgInvalid) return;

  // ✅ All valid — show success message and reset
  const successMsg = document.getElementById('successMsg');
  successMsg.classList.remove('hidden');
  form.reset();

  setTimeout(() => successMsg.classList.add('hidden'), 5000);
});

// Live-clear errors as the user types
['name', 'email', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    const errId = id === 'message' ? 'msgErr' : id + 'Err';
    document.getElementById(errId).classList.add('hidden');
  });
});


/* ══════════════════════════════════════════════
   SMOOTH SCROLL
   Intercepts all internal anchor clicks and
   scrolls smoothly instead of jumping.
══════════════════════════════════════════════ */

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothScrollTo(target, duration = 520) {
  const nav = document.getElementById('navbar');
  const navOffset = nav ? nav.offsetHeight + 12 : 0;
  const startY = window.scrollY;
  const targetY = target.getBoundingClientRect().top + window.scrollY - navOffset;
  const distance = targetY - startY;
  let startTime = null;

  function animateScroll(currentTime) {
    if (!startTime) startTime = currentTime;

    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * easedProgress);

    if (progress < 1) {
      requestAnimationFrame(animateScroll);
    }
  }

  requestAnimationFrame(animateScroll);
}

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    const target = href && href !== '#' ? document.querySelector(href) : null;

    if (!target) return;

    e.preventDefault();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      target.scrollIntoView();
      return;
    }

    smoothScrollTo(target);
  });
});
