(() => {
  const progress = document.getElementById('reading-progress-bar');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const parts = [
    document.getElementById('part1'),
    document.getElementById('part2'),
    document.getElementById('part3')
  ].filter(Boolean);
  const splash = document.createElement('div');
  splash.className = 'scroll-drop-transition';
  splash.setAttribute('aria-hidden', 'true');
  splash.innerHTML = '<div class="scroll-drop-ripple"></div><div class="scroll-drop-blob"><span class="drop-shine"></span></div><i class="splash-particle particle-one"></i><i class="splash-particle particle-two"></i><i class="splash-particle particle-three"></i><i class="splash-particle particle-four"></i>';
  document.body.appendChild(splash);

  let activePart = 0;
  let locked = false;
  let touchY = null;
  let releaseTimer = null;
  let moveTimer = null;

  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${Math.min(100, Math.max(0, max > 0 ? window.scrollY / max * 100 : 0))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -25px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const hero = document.querySelector('.hero');
  if (hero) {
    [['✦','doodle-star'],['','doodle-circle'],['＋','doodle-cross'],['△','doodle-triangle']].forEach(([symbol,cls],i) => {
      const doodle = document.createElement('span');
      doodle.className = 'vector-doodle ' + cls;
      doodle.setAttribute('aria-hidden', 'true');
      doodle.textContent = symbol;
      doodle.style.animationDelay = (i * .7) + 's';
      hero.appendChild(doodle);
    });
  }

  const partAtViewportCenter = () => {
    const center = window.scrollY + window.innerHeight * .5;
    let found = 0;
    parts.forEach((part, index) => {
      if (center >= part.offsetTop) found = index;
    });
    return found;
  };

  const updateActivePart = () => {
    if (!locked) activePart = partAtViewportCenter();
  };
  window.addEventListener('scroll', updateActivePart, { passive: true });

  // Keep the next section hidden beneath a full-screen splash until the drop lands.
  const playDropTo = (nextIndex) => {
    if (locked || reduceMotion || !parts[nextIndex]) return;
    locked = true;
    const target = parts[nextIndex];
    const root = document.documentElement;
    const oldOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    splash.classList.remove('play', 'show-next');
    void splash.offsetWidth;
    splash.classList.add('play');

    // Move the page only after the expanding blue splash has covered it.
    moveTimer = window.setTimeout(() => {
      window.scrollTo(0, target.offsetTop);
      activePart = nextIndex;
      updateProgress();
      splash.classList.add('show-next');
    }, 920);

    releaseTimer = window.setTimeout(() => {
      splash.classList.remove('play', 'show-next');
      root.style.overflow = oldOverflow;
      locked = false;
      updateProgress();
    }, 1500);
  };

  const nextBoundaryReached = delta => {
    if (delta <= 0 || activePart >= parts.length - 1) return false;
    const next = parts[activePart + 1];
    const bottomAfterScroll = window.scrollY + window.innerHeight + delta;
    return bottomAfterScroll >= next.offsetTop - 1;
  };

  // Mouse wheel and trackpad: stop at the section boundary, then play the reveal.
  window.addEventListener('wheel', event => {
    if (locked) {
      event.preventDefault();
      return;
    }
    if (nextBoundaryReached(event.deltaY)) {
      event.preventDefault();
      playDropTo(activePart + 1);
    }
  }, { passive: false, capture: true });

  // Touch screens use the same boundary gate.
  window.addEventListener('touchstart', event => {
    touchY = event.touches[0]?.clientY ?? null;
  }, { passive: true });
  window.addEventListener('touchmove', event => {
    if (locked) {
      event.preventDefault();
      return;
    }
    const currentY = event.touches[0]?.clientY;
    if (touchY === null || currentY === undefined) return;
    const scrollDelta = touchY - currentY;
    if (nextBoundaryReached(scrollDelta)) {
      event.preventDefault();
      touchY = null;
      playDropTo(activePart + 1);
    } else {
      touchY = currentY;
    }
  }, { passive: false, capture: true });

  // Keyboard scrolling should follow the same transition, too.
  window.addEventListener('keydown', event => {
    if (locked) {
      if (['ArrowDown','PageDown',' ','End'].includes(event.key)) event.preventDefault();
      return;
    }
    if (['ArrowDown','PageDown',' '].includes(event.key) && nextBoundaryReached(window.innerHeight * .85)) {
      event.preventDefault();
      playDropTo(activePart + 1);
    }
  }, true);
})();