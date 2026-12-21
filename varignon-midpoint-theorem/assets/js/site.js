(() => {
  const progress = document.getElementById('reading-progress-bar');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The blue drop plays automatically as each new part enters view.
  const splash = document.createElement('div');
  splash.className = 'scroll-drop-transition';
  splash.setAttribute('aria-hidden', 'true');
  splash.innerHTML = '<div class="scroll-drop-ripple"></div><div class="scroll-drop-blob"><span class="drop-shine"></span></div><i class="splash-particle particle-one"></i><i class="splash-particle particle-two"></i><i class="splash-particle particle-three"></i><i class="splash-particle particle-four"></i>';
  document.body.appendChild(splash);

  let previousPart = 1;
  let animationTimer = null;
  let locked = false;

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

  const parts = [
    document.getElementById('part1'),
    document.getElementById('part2'),
    document.getElementById('part3')
  ].filter(Boolean);

  const playDrop = () => {
    if (reduceMotion || locked) return;
    locked = true;
    splash.classList.remove('play');
    // Force a fresh animation when the next section is reached.
    void splash.offsetWidth;
    splash.classList.add('play');
    window.clearTimeout(animationTimer);
    animationTimer = window.setTimeout(() => {
      splash.classList.remove('play');
      locked = false;
    }, 850);
  };

  if ('IntersectionObserver' in window) {
    const partObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const currentPart = parts.indexOf(entry.target) + 1;
        if (currentPart > previousPart) {
          previousPart = currentPart;
          playDrop();
        } else if (currentPart < previousPart) {
          previousPart = currentPart;
        }
      });
    }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 });
    parts.forEach(part => partObserver.observe(part));
  }
})();