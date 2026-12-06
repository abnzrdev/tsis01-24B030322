import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const languages = ['en', 'kk', 'ru', 'am'];
const dictionary = (language) =>
  JSON.parse(readFileSync(`src/content/${language}.json`, 'utf8'));

for (const language of languages) {
  for (const theme of ['light', 'dark']) {
    for (const [width, height] of [
      [1366, 768],
      [1440, 900],
    ]) {
      test(`T-40-${language}-${theme}-${width} AC-14: complete hero, portrait and actions fit the initial desktop viewport`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height });
        await page.emulateMedia({
          reducedMotion: 'reduce',
          colorScheme: theme,
        });
        await page.goto(`/?lang=${language}`);
        await page.evaluate(() => document.fonts.ready);
        for (const selector of [
          '.site-header',
          '.hero',
          '.hero-actions',
          '.hero-portrait',
          '.intro-copy',
          '.preferences',
        ]) {
          const node = page.locator(selector);
          await expect(node).toBeVisible();
          const box = await node.boundingBox();
          expect(box.y).toBeGreaterThanOrEqual(0);
          expect(box.y + box.height).toBeLessThanOrEqual(height);
        }
        expect(
          await page
            .locator('.hero-portrait')
            .evaluate((img) => img.complete && img.naturalWidth > 0),
        ).toBe(true);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
      });
    }
  }

  test(`T-41-${language} AC-16: every completed course opens a translated accessible dialog and restores focus`, async ({
    page,
  }) => {
    await page.goto(`/?lang=${language}`);
    const summaries = page.locator('.course summary');
    await expect(summaries).toHaveCount(9);
    for (let index = 0; index < 9; index++) {
      const trigger = summaries.nth(index);
      await trigger.focus();
      await page.keyboard.press('Enter');
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();
      await expect(dialog.locator('h2')).toHaveText(
        dictionary(language).subject_items[index],
      );
      await expect(dialog.locator('li')).toHaveCount(3);
      await expect(dialog).toContainText(
        dictionary(language).course_details[index].relevance,
      );
      await expect(dialog.locator('[data-close-course]')).toBeFocused();
      await page.keyboard.press('Tab');
      expect(
        await dialog.evaluate((node) => node.contains(document.activeElement)),
      ).toBe(true);
      if (index % 2 === 0) await page.keyboard.press('Escape');
      else await dialog.locator('[data-close-course]').click();
      await expect(dialog).not.toBeVisible();
      await expect(trigger).toBeFocused();
    }
  });

  test(`T-42-${language} AC-15: localized typewriter can finish or skip without changing layout or live announcements`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(`/?lang=${language}`);
    const intro = page.locator('[data-typewriter]');
    await expect(page.locator('[data-skip-intro]')).toBeVisible();
    const before = await page.locator('.hero-actions').boundingBox();
    await page.locator('[data-skip-intro]').click();
    await expect(intro).toHaveText(dictionary(language).intro);
    await expect(page.locator('[data-skip-intro]')).toBeHidden();
    const after = await page.locator('.hero-actions').boundingBox();
    expect(Math.abs(before.y - after.y)).toBeLessThanOrEqual(1);
    await expect(intro).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('.intro-copy [aria-live]')).toHaveCount(0);
    await page.reload();
    await expect(intro).toHaveAttribute('data-state', 'playing');
    await expect(intro).toHaveAttribute('data-state', 'complete', {
      timeout: 6000,
    });
    await expect(intro).toHaveText(dictionary(language).intro);
  });

  test(`T-43-${language} AC-15: reduced motion and a changed preference reveal the complete introduction immediately`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/?lang=${language}`);
    await expect(page.locator('[data-typewriter]')).toHaveText(
      dictionary(language).intro,
    );
    await expect(page.locator('[data-skip-intro]')).toBeHidden();
    expect(
      await page
        .locator('.hero-portrait')
        .evaluate((node) => getComputedStyle(node).animationName),
    ).toBe('none');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.reload();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('[data-typewriter]')).toHaveText(
      dictionary(language).intro,
    );
    await expect(page.locator('[data-skip-intro]')).toBeHidden();
  });

  test(`T-44-${language} AC-16: no-JavaScript fallback exposes every course description and static introduction`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 375, height: 812 },
    });
    try {
      const page = await context.newPage();
      await page.goto(`http://127.0.0.1:8094/?lang=${language}`);
      for (let index = 0; index < 9; index++) {
        const course = page.locator('.course').nth(index);
        await course.locator('summary').click();
        await expect(course.locator('.course-details')).toBeVisible();
        await expect(course).toContainText(
          dictionary(language).course_details[index].summary,
        );
      }
      await expect(page.locator('[data-typewriter]')).toHaveText(
        dictionary(language).intro,
      );
      await expect(page.locator('[data-skip-intro]')).toBeHidden();
    } finally {
      await context.close();
    }
  });

  test(`T-45-${language} AC-17: verified projects, localized image alternatives and mobile course content remain usable`, async ({
    page,
  }) => {
    for (const width of [375, 768]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/?lang=${language}`);
      await expect(page.locator('.project-row')).toHaveCount(6);
      await expect(
        page.locator('#projects img[src$="limmud-workspace.webp"]'),
      ).toHaveCount(1);
      await expect(page.locator('#projects')).not.toContainText('Minigames');
      await expect(page.locator('#projects')).not.toContainText('Alchemist');
      await expect(
        page.locator('#projects img[src$="smartmotion-award.webp"]'),
      ).toHaveCount(1);
      for (const name of [
        'Barii',
        'Limmud',
        'ZealRN',
        'Patch75',
        'SmartMotion',
      ])
        await expect(page.locator('#projects')).toContainText(name);
      for (const image of await page.locator('img').all()) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveAttribute('alt', /.+/);
        expect(
          await image.evaluate((img) => img.complete && img.naturalWidth > 0),
        ).toBe(true);
        await expect(image).toHaveAttribute('width', /\d+/);
        await expect(image).toHaveAttribute('height', /\d+/);
      }
      await page.locator('.course summary').first().click();
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();
      const box = await dialog.boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      await page.keyboard.press('Escape');
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
  });
}
