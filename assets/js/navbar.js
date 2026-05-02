(() => {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (!nav) return;

    nav.style.background = '#ffffff';
  }, { passive: true });
})();
