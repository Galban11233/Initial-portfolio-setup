/* ==============================================
   js/footer.js
   Footer: scroll-to-top FAB —
   shows after scrolling 300px, hides at top
   ============================================== */


/* ── Scroll-to-Top Button ────────────────────── */

const scrollTopBtn = document.getElementById('scrollTop');

// Show the button once the user scrolls past 300px
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('hidden-btn', window.scrollY < 300);
}, { passive: true });

// Smooth-scroll back to the top on click
scrollTopBtn.addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);