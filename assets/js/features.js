/* ==============================================
   js/features.js
   ============================================== */

(() => {
  function initFeaturesSlider() {
    const track = document.getElementById('sliderTrack');
    const dotsContainer = document.getElementById('dotsContainer');
    const progressFill = document.getElementById('progressFill');
    const counterEl = document.getElementById('slideCounter');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (!track || !dotsContainer || !progressFill || !counterEl) return;

    const slides = Array.from(track.querySelectorAll('.slide'));
    const totalSlides = slides.length;
    const interval = 3500;
    let current = 0;
    let autoplayTimer = null;
    let touchStartX = 0;

    if (!totalSlides) return;

    dotsContainer.innerHTML = '';

    function pad(n) {
      return String(n).padStart(2, '0');
    }

    function updateUI() {
      dotsContainer.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === current);
      });
      counterEl.innerHTML = `<span>${pad(current + 1)}</span> / ${pad(totalSlides)}`;
      slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === current);
      });
    }

    function startProgress() {
      progressFill.style.transition = 'none';
      progressFill.style.width = '0%';
      progressFill.getBoundingClientRect();
      progressFill.style.transition = `width ${interval}ms linear`;
      progressFill.style.width = '100%';
    }

    function scheduleAutoplay() {
      clearTimeout(autoplayTimer);
      startProgress();
      autoplayTimer = setTimeout(() => goTo(current + 1), interval);
    }

    function goTo(index) {
      current = (index + totalSlides) % totalSlides;
      track.style.transform = `translate3d(-${current * 100}%, 0, 0)`;
      updateUI();
      scheduleAutoplay();
    }

    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `dot${index === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
      dot.addEventListener('click', () => goTo(index));
      dotsContainer.appendChild(dot);
    });

    prevBtn?.addEventListener('click', () => goTo(current - 1));
    nextBtn?.addEventListener('click', () => goTo(current + 1));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') goTo(current - 1);
      if (event.key === 'ArrowRight') goTo(current + 1);
    });

    track.addEventListener('touchstart', (event) => {
      touchStartX = event.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', (event) => {
      const diff = touchStartX - event.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
    });

    updateUI();
    scheduleAutoplay();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFeaturesSlider, { once: true });
  } else {
    initFeaturesSlider();
  }
})();
