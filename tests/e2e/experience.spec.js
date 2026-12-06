import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const languages = ['en', 'kk', 'ru', 'am'];
function contrast(first, second) {
  const luminance = (color) =>
    color
      .match(/[\d.]+/g)
      .slice(0, 3)
      .map(Number)
      .map((value) => value / 255)
      .map((value) =>
        value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
      )
      .reduce(
        (total, value, index) =>
          total + value * [0.2126, 0.7152, 0.0722][index],
        0,
      );
  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

for (const language of languages) {
  test(`T-06-${language} AC-04 AC-05 AC-06 AC-13: locale persistence and complete metadata`, async ({
    page,
  }) => {
    const text = JSON.parse(
      readFileSync(`src/content/${language}.json`, 'utf8'),
    );
    await page.goto(`/?lang=${language}`);
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page).toHaveTitle(text.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      text.description,
    );
    await expect(page.locator('#contact-title')).toHaveText(
      text.contact_heading + '.',
    );
  });
  test(`T-07-${language} AC-07: tablet and desktop fit translated content`, async ({
    page,
  }) => {
    for (const width of [768, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(`/?lang=${language}`);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
  });
}

test('T-08 AC-04 AC-13: language switch preserves the current fragment', async ({
  page,
}) => {
  await page.goto('/?lang=en#projects');
  for (const language of ['kk', 'ru', 'am', 'en']) {
    await page.getByTestId(`lang-${language}`).click();
    await expect(page).toHaveURL(new RegExp(`lang=${language}#projects$`));
    await expect(page.locator('html')).toHaveAttribute('lang', language);
  }
});

test('T-09 AC-10: theme works with blocked storage and keyboard focus is visible', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError');
      },
    }),
  );
  await page.goto('/?lang=en');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  const toggle = page.locator('[data-theme-toggle]');
  await toggle.focus();
  const before = await page.locator('html').getAttribute('data-theme');
  await page.keyboard.press('Enter');
  expect(await page.locator('html').getAttribute('data-theme')).not.toBe(
    before,
  );
  expect(
    await toggle.evaluate((node) => getComputedStyle(node).outlineStyle),
  ).not.toBe('none');
});

for (const theme of ['light', 'dark']) {
  test(`T-10-${theme} AC-10: text and control contrast meet design thresholds`, async ({
    page,
  }) => {
    await page.goto('/?lang=en');
    await page.evaluate(
      (theme) => (document.documentElement.dataset.theme = theme),
      theme,
    );
    const colors = await page.evaluate(() => {
      const css = getComputedStyle(document.documentElement);
      const color = (key) => {
        const el = document.createElement('span');
        el.style.color = css.getPropertyValue(key);
        document.body.append(el);
        const value = getComputedStyle(el).color;
        el.remove();
        return value;
      };
      return {
        bg: color('--color-bg'),
        text: color('--color-text'),
        muted: color('--color-muted'),
        accent: color('--color-accent'),
        border: getComputedStyle(document.querySelector('[data-theme-toggle]'))
          .borderTopColor,
      };
    });
    for (const key of ['text', 'muted', 'accent'])
      expect(contrast(colors[key], colors.bg), key).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors.border, colors.bg)).toBeGreaterThanOrEqual(3);
  });
}

test('T-11 AC-10: reduced motion removes movement without hiding content', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?lang=en');
  for (const node of ['.hero-copy', '.section', '.button']) {
    const style = await page
      .locator(node)
      .first()
      .evaluate((el) => ({
        opacity: getComputedStyle(el).opacity,
        transform: getComputedStyle(el).transform,
        duration: getComputedStyle(el).animationDuration,
      }));
    expect(style.opacity).toBe('1');
    expect(style.transform).toBe('none');
    expect(style.duration).toBe('0s');
  }
});

test('T-12 AC-13: Amharic loads the local compressed Ethiopic font', async ({
  page,
}) => {
  const fonts = [];
  page.on('response', (response) => {
    if (response.url().includes('.woff2')) fonts.push(response.status());
  });
  await page.goto('/?lang=am');
  await page.evaluate(() => document.fonts.ready);
  expect(
    await page.evaluate(() =>
      document.fonts.check('16px "Noto Sans Ethiopic"', 'አማርኛ'),
    ),
  ).toBe(true);
  expect(fonts.length).toBeGreaterThan(0);
  expect(fonts.every((status) => status === 200)).toBe(true);
});

test('T-13 AC-10: purposeful entrance and one-time reveals are configured', async ({
  page,
}) => {
  await page.goto('/?lang=en');
  expect(
    await page
      .locator('.hero-copy')
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe('entrance');
  await expect(page.locator('#education')).toHaveAttribute(
    'data-reveal',
    /ready|done/,
  );
});

test('T-14: no missing local assets or JavaScript errors', async ({ page }) => {
  const failures = [];
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('response', (response) => {
    if (
      response.url().startsWith('http://127.0.0.1') &&
      response.status() >= 400
    )
      failures.push(response.url());
  });
  for (const language of languages) await page.goto(`/?lang=${language}`);
  expect(failures).toEqual([]);
});
