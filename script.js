(() => {
  const nav = document.querySelector('.main-nav');
  const openButton = document.querySelector('.open-menu');
  const closeButton = document.querySelector('.close-menu');
  const overlay = document.querySelector('.overlay');
  const dropdownItems = Array.from(document.querySelectorAll('.nav-link[data-dropdown]'));
  const mediaQuery = window.matchMedia('(max-width: 767px)');

  if (!nav || !openButton || !closeButton || !overlay) return;

  function closeDropdowns(except = null) {
    dropdownItems.forEach((item) => {
      if (item === except) return;
      item.classList.remove('link-open');
      const trigger = item.querySelector('.nav-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  }

  function closeMenu() {
    nav.classList.remove('is-open');
    overlay.classList.remove('is-visible');
    overlay.setAttribute('aria-hidden', 'true');
    openButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }

  function openMenu() {
    nav.classList.add('is-open');
    overlay.classList.add('is-visible');
    overlay.setAttribute('aria-hidden', 'false');
    openButton.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    closeDropdowns();
    const firstTrigger = nav.querySelector('.nav-trigger');
    if (firstTrigger) firstTrigger.focus({ preventScroll: true });
  }

  dropdownItems.forEach((item) => {
    item.addEventListener('click', (event) => {
      // A link inside the dropdown should navigate normally, not toggle its parent.
      if (event.target.closest('.dropdown-link a')) return;

      const isOpen = item.classList.contains('link-open');
      closeDropdowns(item);
      item.classList.toggle('link-open', !isOpen);
      const trigger = item.querySelector('.nav-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', String(!isOpen));
    });

    item.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeDropdowns();
        const trigger = item.querySelector('.nav-trigger');
        if (trigger) trigger.focus();
      }
    });
  });

  openButton.addEventListener('click', openMenu);
  closeButton.addEventListener('click', () => {
    closeMenu();
    openButton.focus({ preventScroll: true });
  });
  overlay.addEventListener('click', closeMenu);

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-link[data-dropdown]')) closeDropdowns();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDropdowns();
      if (nav.classList.contains('is-open')) {
        closeMenu();
        openButton.focus({ preventScroll: true });
      }
    }
  });

  mediaQuery.addEventListener?.('change', () => {
    closeMenu();
    closeDropdowns();
  });
})();
