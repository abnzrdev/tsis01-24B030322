import { initializeCourses } from './courses.js';
import { initializeIntro } from './intro.js';

const themeControl = document.querySelector('[data-theme-toggle]');

document.addEventListener('keydown', () => {
  document.documentElement.dataset.input = 'keyboard';
});
document.addEventListener('pointerdown', () => {
  document.documentElement.dataset.input = 'pointer';
});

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

if (
  'IntersectionObserver' in window &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches
) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.dataset.reveal = 'done';
      observer.unobserve(entry.target);
    }
  });
  for (const section of document.querySelectorAll('.section')) {
    section.dataset.reveal = 'ready';
    observer.observe(section);
  }
}

void initializeIntro();

initializeCourses();
