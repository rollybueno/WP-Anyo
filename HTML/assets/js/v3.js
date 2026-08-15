(() => {
  const body = document.body;
  const menu = document.querySelector('[data-menu]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const close = document.querySelector('[data-menu-close]');
  let previousFocus;

  const menuItems = () => [...menu.querySelectorAll('a,button')];
  const openMenu = () => {
    previousFocus = document.activeElement;
    menu.hidden = false;
    body.classList.add('locked');
    toggle.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => close.focus());
  };
  const closeMenu = () => {
    if (menu.hidden) return;
    menu.hidden = true;
    body.classList.remove('locked');
    toggle.setAttribute('aria-expanded', 'false');
    previousFocus?.focus();
  };
  toggle?.addEventListener('click', openMenu);
  close?.addEventListener('click', closeMenu);
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
    if (event.key !== 'Tab' || menu.hidden) return;
    const items = menuItems(), first = items[0], last = items.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  const preview = document.querySelector('[data-preview-image]');
  document.querySelectorAll('[data-preview]').forEach(link => {
    const update = () => {
      const next = `assets/images/${link.dataset.preview}`;
      if (!preview || preview.getAttribute('src') === next) return;
      preview.classList.add('changing');
      setTimeout(() => { preview.src = next; preview.classList.remove('changing'); }, 130);
    };
    link.addEventListener('mouseenter', update);
    link.addEventListener('focus', update);
  });

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('has-js');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: .1 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  }

  const searchForm = document.querySelector('[data-page-search]');
  const searchInput = document.querySelector('[data-page-search-input]');
  const searchItems = [...document.querySelectorAll('[data-search-item]')];
  const resultCount = document.querySelector('[data-results-count]');
  const resultTitle = document.querySelector('[data-results-title]');
  const noResults = document.querySelector('[data-no-results]');
  const filterResults = () => {
    const query = searchInput?.value.trim().toLowerCase() || '';
    let visible = 0;
    searchItems.forEach(item => {
      const match = !query || item.dataset.searchItem.includes(query);
      item.hidden = !match;
      if (match) visible++;
    });
    if (resultCount) resultCount.textContent = `${visible} ${visible === 1 ? 'entry' : 'entries'}`;
    if (resultTitle) resultTitle.textContent = query ? `Results for “${searchInput.value.trim()}”` : 'Browse everything';
    if (noResults) noResults.hidden = visible !== 0;
  };
  searchForm?.addEventListener('submit', event => { event.preventDefault(); filterResults(); });
  searchInput?.addEventListener('input', filterResults);
})();
