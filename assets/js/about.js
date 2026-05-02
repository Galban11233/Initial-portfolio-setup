/* ==============================================
   js/about.js
   ============================================== */

(() => {
  function initAboutSkills() {
    const track = document.getElementById('aboutSkillTrack');
    if (!track) return;

    const originals = Array.from(track.children);
    const total = originals.length;
    let current = 0;
    let timer = null;

    if (!total) return;

    originals.forEach((item) => {
      track.appendChild(item.cloneNode(true));
    });

    const cards = Array.from(track.children);

    function getStep() {
      const first = cards[0];
      const styles = getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap) || 0;
      return first.getBoundingClientRect().width + gap;
    }

    function updateActive() {
      cards.forEach((card) => card.classList.remove('is-center'));
      const visibleCount = window.matchMedia('(max-width: 760px)').matches ? 3 : 5;
      const centerIndex = current + Math.floor(visibleCount / 2);
      cards[centerIndex]?.classList.add('is-center');
    }

    function moveNext() {
      current += 1;
      track.style.transition = 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)';
      track.style.transform = `translate3d(-${current * getStep()}px, 0, 0)`;
      updateActive();

      if (current === total) {
        window.setTimeout(() => {
          track.style.transition = 'none';
          current = 0;
          track.style.transform = 'translate3d(0, 0, 0)';
          updateActive();
        }, 760);
      }
    }

    function startLoop() {
      clearInterval(timer);
      timer = window.setInterval(moveNext, 1800);
    }

    window.addEventListener('resize', () => {
      track.style.transition = 'none';
      track.style.transform = `translate3d(-${current * getStep()}px, 0, 0)`;
      updateActive();
    }, { passive: true });

    updateActive();
    startLoop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAboutSkills, { once: true });
  } else {
    initAboutSkills();
  }
})();
