const themeControl = document.querySelector('[data-theme-toggle]');

if (themeControl) {
  let theme = matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
  try {
    const stored = localStorage.getItem('portfolio-theme');
    if (stored === 'light' || stored === 'dark') theme = stored;
  } catch {
    /* Preference storage is optional. */
  }
  const applyTheme = () => {
    document.documentElement.dataset.theme = theme;
    themeControl.setAttribute(
      'aria-label',
      theme === 'dark'
        ? themeControl.dataset.lightLabel
        : themeControl.dataset.darkLabel,
    );
  };
  applyTheme();
  themeControl.hidden = false;
  themeControl.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      /* Keep the current page usable. */
    }
  });
}

for (const link of document.querySelectorAll('[data-testid^="lang-"]')) {
  link.addEventListener('click', () => {
    const destination = new URL(link.href);
    destination.hash = location.hash;
    link.href = destination.href;
  });
}
