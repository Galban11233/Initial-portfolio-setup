/* ==============================================
   js/contact.js
   Contact section: form validation —
   required fields, email format check,
   inline error messages, and success state
   ============================================== */


const form = document.getElementById('contactForm');


/* ── Helpers ─────────────────────────────────── */

/**
 * Show or hide a named error paragraph.
 * @param {string}  id   - element ID of the <p> error tag
 * @param {boolean} show - true to show, false to hide
 */
function showErr(id, show) {
  document.getElementById(id).classList.toggle('hidden', !show);
}

/**
 * Basic email format check via regex.
 * @param {string} value
 * @returns {boolean}
 */
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}


/* ── Form Submit Validation ──────────────────── */

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const nameInvalid  = !name;
  const emailInvalid = !email || !isValidEmail(email);
  const msgInvalid   = !message;

  // Show or hide field-level error messages
  showErr('nameErr',  nameInvalid);
  showErr('emailErr', emailInvalid);
  showErr('msgErr',   msgInvalid);

  // Stop here if any field is invalid
  if (nameInvalid || emailInvalid || msgInvalid) return;

  // ✅ All valid — show success banner and reset the form
  const successMsg = document.getElementById('successMsg');
  successMsg.classList.remove('hidden');
  form.reset();

  // Auto-hide success banner after 5 seconds
  setTimeout(() => successMsg.classList.add('hidden'), 5000);
});


/* ── Live Error Clear ────────────────────────── */
/* Remove the error state as soon as the user starts typing */

['name', 'email', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    const errId = id === 'message' ? 'msgErr' : id + 'Err';
    document.getElementById(errId).classList.add('hidden');
  });
});