export async function initializeIntro() {
  const target = document.querySelector('[data-typewriter]');
  const skip = document.querySelector('[data-skip-intro]');

  if (!target || !skip) return;

  const fullText = target.textContent.trim();
  const preference = matchMedia('(prefers-reduced-motion: reduce)');

  let finished = false;
  let frameId;
  let origin;

  function finish() {
    finished = true;

    if (frameId !== undefined) {
      cancelAnimationFrame(frameId);
    }

    target.textContent = fullText;
    target.dataset.state = 'complete';
    skip.hidden = true;
  }

  if (preference.matches) {
    finish();
    return;
  }

  preference.addEventListener('change', (event) => {
    if (event.matches) finish();
  });

  skip.addEventListener('click', () => {
    const restoreFocus = document.activeElement === skip;

    finish();

    if (restoreFocus) {
      document.getElementById('identity')?.focus({
        preventScroll: true,
      });
    }
  });

  try {
    await document.fonts.ready;

    const hero = document.querySelector('.hero-copy');

    if (hero) {
      await Promise.allSettled(
        hero.getAnimations().map((animation) => animation.finished),
      );
    }
  } catch {
    finish();
    return;
  }

  if (finished || preference.matches) {
    finish();
    return;
  }

  const duration = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue(
      '--motion-typewriter',
    ),
  );

  if (!Number.isFinite(duration) || duration <= 0) {
    finish();
    return;
  }

  const characters =
    typeof Intl.Segmenter === 'function'
      ? Array.from(
          new Intl.Segmenter(document.documentElement.lang, {
            granularity: 'grapheme',
          }).segment(fullText),
          (part) => part.segment,
        )
      : Array.from(fullText);

  target.textContent = '';
  target.dataset.state = 'playing';
  skip.hidden = false;

  function animate(now) {
    if (finished) return;

    origin ??= now;

    const progress = Math.min(1, (now - origin) / duration);

    target.textContent = characters
      .slice(0, Math.floor(progress * characters.length))
      .join('');

    if (progress >= 1) {
      finish();
    } else {
      frameId = requestAnimationFrame(animate);
    }
  }

  frameId = requestAnimationFrame(animate);
}
