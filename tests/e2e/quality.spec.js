import { test, expect } from '@playwright/test';
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

test('T-39 AC-07: semantic section navigation links to every required content block', async ({
  page,
}) => {
  for (const language of ['en', 'kk', 'ru', 'am']) {
    await page.goto(`/?lang=${language}`);
    const links = await page
      .locator('.section-index a')
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')));
    expect(links.sort()).toEqual(
      [
        '#intro',
        '#education',
        '#subjects',
        '#activities',
        '#projects',
        '#plans',
        '#contact',
        '#privacy',
      ].sort(),
    );
  }
});

test('T-31 AC-03: verified project/professional destinations use HTTPS', async ({
  page,
}) => {
  await page.goto('/?lang=en');
  const links = await page
    .locator('a[href^="https://"]')
    .evaluateAll((nodes) => nodes.map((node) => node.href));
  expect(links).toContain('https://github.com/abnzrdev/barii');
  const profile = JSON.parse(readFileSync('src/content/profile.json', 'utf8'));
  for (const project of profile.projects) {
    expect(links).toContain(project.url);
    if (project.website) expect(links).toContain(project.website);
  }
  expect(links).toContain('https://github.com/abnzrdev/limmud');
  expect(links).toContain('https://github.com/zealrn/zealrn-desktop');
  expect(links).toContain('https://github.com/abnzrdev/Patch75');
  expect(links).toContain(
    'https://www.kbtu.kz/en/news/5377-kbtu-hosts-annual-inter-university-sdg-impact-hackathon-2026',
  );
  expect(links).toContain('https://github.com/abnzrdev');
  await expect(page.locator('[href^="http://"], [src^="http://"]')).toHaveCount(
    0,
  );
});

test('T-32 AC-11: privacy statement matches policy and no third-party assets load', async ({
  page,
}) => {
  const outside = [];
  page.on('request', (request) => {
    if (
      !request.url().startsWith('http://127.0.0.1') &&
      !request.url().startsWith('data:')
    )
      outside.push(request.url());
  });
  for (const language of ['en', 'kk', 'ru', 'am']) {
    await page.goto(`/?lang=${language}`);
    const text = JSON.parse(
      readFileSync(`src/content/${language}.json`, 'utf8'),
    );
    await expect(page.locator('[data-section="privacy"]')).toContainText(
      text.privacy,
    );
  }
  const identity = JSON.parse(readFileSync('submission.json', 'utf8'));
  expect(
    (await page.locator('body').innerText()).includes(identity.student_id),
  ).toBe(false);
  expect(outside).toEqual([]);
});

test('T-33 AC-07: 200 percent zoom and forced-colors retain usable navigation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/?lang=ru');
  await page.evaluate(() => (document.documentElement.style.zoom = '2'));
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.emulateMedia({ forcedColors: 'active' });
  await page.getByTestId('lang-am').focus();
  await expect(page.getByTestId('lang-am')).toBeFocused();
  expect(
    await page
      .getByTestId('lang-am')
      .evaluate((node) => getComputedStyle(node).outlineStyle),
  ).not.toBe('none');
});

test('T-34: localized missing pages return real 404 responses', async ({
  page,
}) => {
  for (const language of ['en', 'kk', 'ru', 'am']) {
    const response = await page.goto(`/not-a-page?lang=${language}`);
    expect(response.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page.locator('h1')).toHaveText(
      JSON.parse(readFileSync(`src/content/${language}.json`, 'utf8'))
        .not_found,
    );
  }
});

test('T-35: initial HTML/CSS/JS stays below the compressed 150KB budget', async ({
  request,
}) => {
  const html = await (await request.get('/?lang=am')).body();
  const css = readFileSync('src/assets/css/main.css');
  const js = ['main', 'intro', 'courses'].map((name) =>
    readFileSync(`src/assets/js/${name}.js`),
  );
  const total = [html, css, ...js].reduce(
    (sum, file) => sum + gzipSync(file).length,
    0,
  );
  expect(total).toBeLessThanOrEqual(150 * 1024);
});

test('T-36 AC-02: approved education and selected completed subjects are present', async ({
  page,
}) => {
  await page.goto('/?lang=en');
  await expect(page.locator('[data-section="education"]')).toContainText(
    'Kotebe University of Education Menelik I Science Shared Campus',
  );
  await expect(page.locator('[data-section="education"]')).toContainText(
    'Computer Systems and Software (CSS)',
  );
  await expect(page.locator('.subject-list > li')).toHaveCount(9);
  await expect(page.locator('.subject-list')).toContainText(
    'Programming Principles I and II',
  );
  await expect(page.locator('.subject-list')).toContainText(
    'Operating Systems and System Programming',
  );
});

test('T-37 AC-05: explicit language remains usable without preference cookies', async ({
  page,
  context,
}) => {
  await page.goto('/?lang=en');
  await page.getByTestId('lang-ru').click();
  await context.clearCookies();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
});

test('T-38: personal project facts are editable without logic changes and unsafe URLs are rejected', async ({
  page,
}) => {
  const path = 'src/content/profile.json';
  const original = readFileSync(path);
  try {
    const profile = JSON.parse(original);
    profile.projects[0].label = 'Editable project title';
    profile.projects[0].url = 'javascript:window.unsafeLink=true';
    writeFileSync(path, JSON.stringify(profile));
    await page.goto('/?lang=en');
    const link = page
      .getByRole('heading', { name: 'Editable project title' })
      .locator('a');
    await expect(link).toHaveAttribute('href', '/');
    expect(await page.evaluate(() => window.unsafeLink === undefined)).toBe(
      true,
    );
  } finally {
    writeFileSync(path, original);
  }
});
