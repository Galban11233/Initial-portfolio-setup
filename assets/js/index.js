document.addEventListener('DOMContentLoaded', () => {
  
  // ── Typewriter Effect with Exact Time Loop ──
  const typeText = "Hi , I'm Jaylord,";
  const typeWriterElement = document.getElementById('typewriter');
  const cursorElement = document.getElementById('typed-cursor');
  
  // Timing configuration (in milliseconds)
  const TIMING = {
    typeSpeed: 100,        // Time between each character typed
    deleteSpeed: 60,       // Time between each character deleted
    pauseAfterType: 2000,  // Pause duration after full text is typed
    pauseAfterDelete: 800, // Pause duration after text is fully deleted
    startDelay: 400        // Initial delay before typing starts
  };
  
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;
  let currentText = '';
  
  function typeWriterLoop() {
    if (isPaused) return;
    
    if (!isDeleting) {
      // TYPING PHASE
      if (charIndex < typeText.length) {
        currentText += typeText.charAt(charIndex);
        typeWriterElement.textContent = currentText;
        charIndex++;
        setTimeout(typeWriterLoop, TIMING.typeSpeed);
      } else {
        // Finished typing — pause then start deleting
        isPaused = true;
        setTimeout(() => {
          isPaused = false;
          isDeleting = true;
          typeWriterLoop();
        }, TIMING.pauseAfterType);
      }
    } else {
      // DELETING PHASE
      if (charIndex > 0) {
        charIndex--;
        currentText = typeText.substring(0, charIndex);
        typeWriterElement.textContent = currentText;
        setTimeout(typeWriterLoop, TIMING.deleteSpeed);
      } else {
        // Finished deleting — pause then start typing again
        isPaused = true;
        setTimeout(() => {
          isPaused = false;
          isDeleting = false;
          typeWriterLoop();
        }, TIMING.pauseAfterDelete);
      }
    }
  }
  
  // Start the loop
  setTimeout(typeWriterLoop, TIMING.startDelay);

  // ── Headline Character Split Animation ──
  const headline = document.getElementById('hero-headline');
  if (headline) {
    const rawText = headline.innerText || headline.textContent;
    const lines = rawText.split(/\r?\n/).map(line => line.trim()).filter(line => line.length > 0);
    
    headline.innerHTML = '';
    
    lines.forEach((line, lineIndex) => {
      const lineDiv = document.createElement('div');
      lineDiv.style.display = 'block';
      lineDiv.style.overflow = 'hidden';
      
      const chars = line.split('');
      chars.forEach((char, i) => {
        const span = document.createElement('span');
        span.className = 'char';
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.animationDelay = `${0.35 + (lineIndex * 0.15) + (i * 0.03)}s`;
        lineDiv.appendChild(span);
      });
      
      headline.appendChild(lineDiv);
    });
  }

  // ── Magnetic Button Effect ──
  const magneticBtn = document.querySelector('.magnetic-btn');
  if (magneticBtn) {
    magneticBtn.addEventListener('mousemove', (e) => {
      const rect = magneticBtn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      magneticBtn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    
    magneticBtn.addEventListener('mouseleave', () => {
      magneticBtn.style.transform = 'translate(0, 0)';
    });
  }

  // ── Mouse Parallax for Orbs ──
  const orbs = document.querySelectorAll('.orb');
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    
    orbs.forEach((orb, index) => {
      const depth = (index + 1) * 8;
      orb.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  });

  // ── Avatar 3D Tilt on Mouse Move ──
  const avatarContainer = document.getElementById('avatar-container');
  const avatarImg = document.getElementById('avatar-img');
  
  if (avatarContainer && avatarImg) {
    avatarContainer.addEventListener('mousemove', (e) => {
      const rect = avatarContainer.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      avatarImg.style.transform = `
        perspective(1000px)
        rotateY(${x * 10}deg)
        rotateX(${-y * 10}deg)
        scale(1.03)
      `;
    });
    
    avatarContainer.addEventListener('mouseleave', () => {
      avatarImg.style.transform = '';
    });
  }

  // ── Add Ambient Dust Particles ──
  const homeSection = document.getElementById('home');
  if (homeSection) {
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'dust-particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 15}s`;
      particle.style.animationDuration = `${12 + Math.random() * 10}s`;
      homeSection.appendChild(particle);
    }
  }

});