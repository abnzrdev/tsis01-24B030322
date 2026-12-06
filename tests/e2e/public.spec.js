import { test, expect } from '@playwright/test';

const languages = ['en', 'kk', 'ru', 'am'];
const sections = [
  'intro',
  'education',
  'subjects',
  'activities',
  'projects',
  'plans',
  'contact',
  'privacy',
];

test('T-01 AC-01 AC-02: homepage presents truthful identity and all eight sections', async ({
  page,
}) => {
  const response = await page.goto('/?lang=en');
  expect(response.status()).toBe(200);
  await expect(page.locator('h1')).toContainText('Abenezer');
  for (const section of sections)
    await expect(page.locator(`[data-section="${section}"]`)).toBeVisible();
  await expect(page.locator('[data-section="education"]')).toContainText(
    'Computer Systems and Software',
  );
});

for (const language of languages) {
  test(`T-02-${language} AC-04 AC-05 AC-06 AC-13: public locale, metadata and grading markers`, async ({
    page,
  }) => {
    await page.goto(`/?lang=${language}`);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    expect(await page.title()).not.toBe('');
    expect(
      await page.locator('meta[name="description"]').getAttribute('content'),
    ).not.toBe('');
    await expect(page.locator('meta[charset]')).toHaveAttribute(
      'charset',
      'utf-8',
    );
    await expect(page.locator('meta[name="viewport"]')).toHaveCount(1);
    for (const code of languages) {
      await expect(page.getByTestId(`lang-${code}`)).toBeVisible();
      await expect(page.getByTestId(`lang-${code}`)).toHaveAttribute(
        'href',
        new RegExp(`lang=${code}$`),
      );
    }
    if (language === 'am')
      expect(await page.locator('main').innerText()).toMatch(
        /[\u1200-\u137f]/u,
      );
  });
  test(`T-03-${language} AC-07: responsive mobile content has no overflow`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`/?lang=${language}`);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    for (const code of languages)
      await expect(page.getByTestId(`lang-${code}`)).toBeVisible();
  });
}

test('T-04 AC-12: content and locale links work without JavaScript', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/?lang=en');
  await page.getByTestId('lang-am').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'am');
  for (const section of sections)
    await expect(page.locator(`[data-section="${section}"]`)).toBeVisible();
  await context.close();
});

test('T-05: invalid and array locale input fall back safely', async ({
  page,
}) => {
  for (const query of ['lang=../../etc/passwd', 'lang[]=am']) {
    await page.goto(`/?${query}`);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toContainText('Abenezer');
  }
});
