(() => {
  const progress = document.getElementById('reading-progress-bar');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const transition = document.createElement('div');
  transition.className = 'page-transition';
  transition.setAttribute('aria-hidden', 'true');
  transition.innerHTML = '<div class="liquid"></div><div class="drop"></div>';
  document.body.appendChild(transition);

  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${Math.min(100, Math.max(0, max > 0 ? window.scrollY / max * 100 : 0))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -25px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));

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

  const sectionLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const sections = sectionLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          sectionLinks.forEach(link => {
            const active = link.getAttribute('href') === '#' + entry.target.id;
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });
    sections.forEach(section => activeObserver.observe(section));
  }

  let moving = false;
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      if (moving) return;
      if (menuButton && nav) {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
      }
      if (reduceMotion) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
        history.pushState(null, '', targetId);
        return;
      }
      moving = true;
      transition.classList.remove('revealing');
      transition.classList.add('active');
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
        history.pushState(null, '', targetId);
      }, 340);
      window.setTimeout(() => transition.classList.add('revealing'), 420);
      window.setTimeout(() => {
        transition.classList.remove('active', 'revealing');
        moving = false;
        updateProgress();
      }, 1080);
    });
  });
})();