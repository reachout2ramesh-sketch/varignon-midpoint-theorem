(() => {
  const progress = document.getElementById('reading-progress-bar');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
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
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));

  // Little floating vector doodles: hand-made classroom poster energy.
  const hero = document.querySelector('.hero');
  if (hero) {
    [['✦','doodle-star'],['','doodle-circle'],['＋','doodle-cross'],['△','doodle-triangle']].forEach(([symbol,cls],i) => {
      const doodle=document.createElement('span');
      doodle.className='vector-doodle '+cls;
      doodle.setAttribute('aria-hidden','true');
      doodle.textContent=symbol;
      doodle.style.animationDelay=(i*.7)+'s';
      hero.appendChild(doodle);
    });
  }

  // The blue panel turns into a falling drop as a new chapter opens.
  const transition=document.createElement('div');
  transition.className='page-transition';
  transition.setAttribute('aria-hidden','true');
  transition.innerHTML='<div class="liquid"></div><div class="drop"></div>';
  document.body.appendChild(transition);
  document.querySelectorAll('a[href]').forEach(link => {
    const href=link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || link.target==='_blank') return;
    const destination=new URL(link.href,location.href);
    if (destination.origin!==location.origin || destination.pathname===location.pathname || reduceMotion) return;
    link.addEventListener('click',event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
      event.preventDefault();
      transition.classList.add('active');
      window.setTimeout(()=>{location.href=destination.href;},1120);
    });
  });
})();