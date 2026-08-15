(() => {
  const body = document.body;
  const menu = document.querySelector('[data-menu]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const search = document.querySelector('[data-search]');
  const searchOpen = document.querySelector('[data-search-open]');
  const searchClose = document.querySelector('[data-search-close]');
  let lastFocus = null;

  const setLayer = (layer, open, trigger) => {
    if (!layer) return;
    layer.hidden = !open;
    body.classList.toggle('overlay-open', open);
    if (trigger) trigger.setAttribute('aria-expanded', String(open));
    if (open) {
      lastFocus = document.activeElement;
      requestAnimationFrame(() => (layer.querySelector('input, a, button') || layer).focus());
    } else if (lastFocus) lastFocus.focus();
  };

  menuToggle?.addEventListener('click', () => setLayer(menu, menu.hidden, menuToggle));
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setLayer(menu, false, menuToggle)));
  searchOpen?.addEventListener('click', () => setLayer(search, true));
  searchClose?.addEventListener('click', () => setLayer(search, false));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!search?.hidden) setLayer(search, false);
    if (!menu?.hidden) setLayer(menu, false, menuToggle);
  });

  const preview = document.querySelector('[data-preview-image]');
  document.querySelectorAll('[data-preview]').forEach(link => {
    const show = () => {
      if (!preview) return;
      const next = `assets/images/${link.dataset.preview}`;
      if (preview.getAttribute('src') === next) return;
      preview.classList.add('is-changing');
      window.setTimeout(() => { preview.src = next; preview.classList.remove('is-changing'); }, 120);
    };
    link.addEventListener('mouseenter', show);
    link.addEventListener('focus', show);
  });

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('has-js');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  const header = document.querySelector('[data-header]');
  const watch = document.createElement('span');
  watch.className = 'scroll-sentinel';
  body.prepend(watch);
  new IntersectionObserver(([entry]) => header?.classList.toggle('is-scrolled', !entry.isIntersecting)).observe(watch);
})();
