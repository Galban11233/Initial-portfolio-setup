/* ==============================================
   js/hero.js
   Hero section: looping typing effect for
   the "Jay-El" name display
   ============================================== */


/* ── Typing Effect ───────────────────────────── */
/* Types out the name character by character,
   pauses, then loops from the beginning        */

const typedEl = document.getElementById('typed-text');
const word    = 'Jay-El';
let   idx     = 0;

function type() {
  if (idx <= word.length) {
    typedEl.textContent = word.slice(0, idx++);
    // Pause at full word for 3s, else type at 130ms/char
    const delay = idx <= word.length ? 130 : 3000;
    setTimeout(type, delay);
  } else {
    // Reset and loop
    idx = 0;
    setTimeout(type, 500);
  }
}

// Delay start so hero animations begin first
setTimeout(type, 800);

