(() => {
  const page = document.body;
  const header = document.querySelector('.site-head');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.head-menu');
  const mobile = window.matchMedia('(max-width: 1100px)');
  if (!header || !toggle || !menu || !page.classList.contains('hidayori-part-page')) return;

  const headerHeight = () => header.getBoundingClientRect().height;
  const updateScrollPadding = () => {
    document.documentElement.style.setProperty('--hidayori-scroll-padding', `${headerHeight() + 16}px`);
  };
  const closeMenu = (restoreFocus = false) => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'メニューを開く');
    menu.classList.remove('is-open');
    requestAnimationFrame(() => {
      updateScrollPadding();
      if (restoreFocus) toggle.focus();
    });
  };
  const headingFor = (anchor) => {
    if (page.classList.contains('part1-v03')) return anchor.querySelector('.section-head') || anchor.querySelector('.shell > .overline');
    if (page.classList.contains('part-design')) return anchor.querySelector('.section-title');
    return anchor.querySelector('.chapter-kicker');
  };
  let lastTarget = null;
  const scrollToHash = (hash, behavior = 'smooth') => {
    if (!hash || hash === '#top') {
      lastTarget = null;
      window.scrollTo({ top: 0, behavior });
      return;
    }
    let anchor;
    try { anchor = document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return; }
    if (!anchor) return;
    lastTarget = anchor;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      updateScrollPadding();
      const heading = headingFor(anchor) || anchor;
      const headingRect = heading.getBoundingClientRect();
      const desired = headerHeight() + 16;
      const top = window.scrollY + headingRect.top - desired;
      window.scrollTo({ top: Math.max(0, top), behavior });
    }));
  };
  const navigate = (hash) => {
    if (mobile.matches) closeMenu();
    if (location.hash !== hash) history.pushState(null, '', hash);
    scrollToHash(hash, 'smooth');
  };

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    menu.classList.toggle('is-open', open);
    requestAnimationFrame(updateScrollPadding);
  });
  menu.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    navigate(link.getAttribute('href'));
  }));
  document.querySelectorAll('.part-hero-nav a[href^="#"]')
    .forEach((link) => link.addEventListener('click', (event) => {
      event.preventDefault();
      navigate(link.getAttribute('href'));
    }));
  document.querySelectorAll('a[href="#top"]').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    navigate('#top');
  }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  mobile.addEventListener('change', () => closeMenu());
  window.addEventListener('popstate', () => scrollToHash(location.hash, 'auto'));
  window.addEventListener('hashchange', () => scrollToHash(location.hash, 'auto'));
  const observer = new ResizeObserver(() => {
    updateScrollPadding();
    if (lastTarget && location.hash) scrollToHash(location.hash, 'auto');
  });
  observer.observe(header);
  updateScrollPadding();
  if (location.hash) scrollToHash(location.hash, 'auto');
})();