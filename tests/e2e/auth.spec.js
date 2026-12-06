import { test, expect } from '@playwright/test';
import {
  readFileSync,
  writeFileSync,
  existsSync,
  unlinkSync,
  mkdirSync,
  rmdirSync,
} from 'node:fs';
import { join } from 'node:path';
import { readAuthFixture } from '../auth-fixture.mjs';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { phpBinary } from '../../scripts/php-runtime.mjs';

const origin = 'http://127.0.0.1:8095';
const languages = ['en', 'kk', 'ru', 'am'];
test.describe.configure({ mode: 'serial' });
test.beforeEach(() => {
  const state = join(readAuthFixture().directory, 'state/login.json');
  if (existsSync(state)) unlinkSync(state);
});

async function openLogin(page, language = 'en') {
  await page.goto(`${origin}/login.php?lang=${language}`);
  return page.locator('input[name="csrf"]').inputValue();
}

async function login(page, language = 'en') {
  const fixture = readAuthFixture();
  const text = JSON.parse(readFileSync(`src/content/${language}.json`, 'utf8'));
  await openLogin(page, language);
  await page.getByLabel(text.username, { exact: true }).fill(fixture.username);
  await page.getByLabel(text.password, { exact: true }).fill(fixture.password);
  await page
    .getByRole('button', { name: text.login_button, exact: true })
    .click();
  await expect(page).toHaveURL(new RegExp(`reviewer.php\\?lang=${language}$`));
}

test('T-15 AC-09: direct unauthenticated access is denied before content is read', async ({
  request,
}) => {
  const response = await request.get(`${origin}/reviewer.php?lang=am`, {
    maxRedirects: 0,
  });
  expect(response.status()).toBe(303);
  expect(response.headers().location).toBe('/login.php?lang=am');
  expect(response.headers()['cache-control']).toContain('no-store');
  expect(
    (await response.text()).includes(readAuthFixture().cases.am[0].body),
  ).toBe(false);
});

for (const language of languages) {
  test(`T-16-${language} AC-08 AC-13: localized reviewer login and protected content`, async ({
    page,
    context,
  }) => {
    const text = JSON.parse(
      readFileSync(`src/content/${language}.json`, 'utf8'),
    );
    await login(page, language);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page).toHaveTitle(text.reviewer_title);
    await expect(page.locator('h1')).toHaveText(text.reviewer_heading);
    await expect(page.locator('.case-study')).toContainText(
      readAuthFixture().cases[language][0].body,
    );
    for (const code of languages)
      await expect(page.getByTestId(`lang-${code}`)).toBeVisible();
    const cookie = (await context.cookies()).find(
      (cookie) => cookie.name === 'portfolio_session',
    );
    expect(Boolean(cookie?.httpOnly)).toBe(true);
    expect(cookie?.sameSite).toBe('Lax');
  });
  test(`T-17-${language} AC-09 AC-13: failed login and validation are localized`, async ({
    page,
  }) => {
    const fixture = readAuthFixture();
    const text = JSON.parse(
      readFileSync(`src/content/${language}.json`, 'utf8'),
    );
    const csrf = await openLogin(page, language);
    const response = await page.request.post(
      `${origin}/login.php?lang=${language}`,
      {
        form: {
          csrf,
          username: fixture.username,
          password: fixture.password + 'x',
        },
        maxRedirects: 0,
      },
    );
    expect(response.status()).toBe(401);
    expect(await response.text()).toContain(text.auth_error);
    const invalid = await page.request.post(
      `${origin}/login.php?lang=${language}`,
      { form: { csrf, username: '', password: '' } },
    );
    expect(invalid.status()).toBe(400);
    expect(await invalid.text()).toContain(text.required_error);
  });
}

test('T-18 AC-08 AC-09: login rotates the session and rejects replay of the old ID', async ({
  page,
  context,
  browser,
}) => {
  await openLogin(page);
  const oldCookie = (await context.cookies()).find(
    (cookie) => cookie.name === 'portfolio_session',
  );
  await login(page);
  const current = (await context.cookies()).find(
    (cookie) => cookie.name === 'portfolio_session',
  );
  expect(
    Boolean(oldCookie && current && oldCookie.value !== current.value),
  ).toBe(true);
  const attacker = await browser.newContext();
  await attacker.addCookies([{ ...oldCookie }]);
  const response = await attacker.request.get(`${origin}/reviewer.php`, {
    maxRedirects: 0,
  });
  expect(response.status()).toBe(303);
  await attacker.close();
});

test('T-19 AC-09: missing or invalid CSRF never grants access', async ({
  page,
}) => {
  await openLogin(page);
  const fixture = readAuthFixture();
  for (const csrf of ['', 'invalid']) {
    const response = await page.request.post(`${origin}/login.php?lang=en`, {
      form: { csrf, username: fixture.username, password: fixture.password },
      maxRedirects: 0,
    });
    expect(response.status()).toBe(403);
  }
  expect(
    (
      await page.request.get(`${origin}/reviewer.php`, { maxRedirects: 0 })
    ).status(),
  ).toBe(303);
});

test('T-20 AC-09: brute-force limits survive new sessions and recover after the window', async ({
  browser,
}) => {
  const fixture = readAuthFixture();
  const context = await browser.newContext();
  const page = await context.newPage();
  let csrf = await openLogin(page);
  for (let attempt = 0; attempt < 6; attempt++) {
    if (attempt === 3) {
      await context.clearCookies();
      csrf = await openLogin(page);
    }
    const response = await page.request.post(`${origin}/login.php?lang=en`, {
      form: {
        csrf,
        username: fixture.username,
        password: fixture.password + 'x',
      },
      maxRedirects: 0,
      headers: { 'X-Forwarded-For': `192.0.2.${attempt}` },
    });
    expect(response.status()).toBe(attempt < 5 ? 401 : 429);
  }
  const path = join(fixture.directory, 'state/login.json');
  const state = JSON.parse(readFileSync(path, 'utf8'));
  expect(JSON.stringify(state).includes('127.0.0.1')).toBe(false);
  for (const bucket of Object.values(state))
    bucket.started = Math.floor(Date.now() / 1000) - 901;
  writeFileSync(path, JSON.stringify(state));
  const recovered = await page.request.post(`${origin}/login.php`, {
    form: {
      csrf,
      username: fixture.username,
      password: fixture.password + 'x',
    },
    maxRedirects: 0,
  });
  expect(recovered.status()).toBe(401);
  await context.close();
});

for (const [kind, field, seconds] of [
  ['idle', 'last_seen', 901],
  ['absolute', 'authenticated_at', 3601],
]) {
  test(`T-21-${kind} AC-09: expired session is rejected server-side`, async ({
    page,
    context,
  }) => {
    await login(page);
    const cookie = (await context.cookies()).find(
      (cookie) => cookie.name === 'portfolio_session',
    );
    expect(/^[A-Za-z0-9,-]+$/.test(cookie.value)).toBe(true);
    const path = join(
      readAuthFixture().directory,
      'sessions',
      `sess_${cookie.value}`,
    );
    const source = readFileSync(path, 'utf8');
    expect(source.includes(`${field}|i:`)).toBe(true);
    writeFileSync(
      path,
      source.replace(
        new RegExp(`${field}\\|i:\\d+;`),
        `${field}|i:${Math.floor(Date.now() / 1000) - seconds};`,
      ),
    );
    const response = await page.request.get(`${origin}/reviewer.php`, {
      maxRedirects: 0,
    });
    expect(response.status()).toBe(303);
  });
}

test('T-22 AC-08 AC-09: logout is CSRF-protected POST and removes access', async ({
  page,
}) => {
  await login(page, 'am');
  expect(
    (
      await page.request.get(`${origin}/logout.php?lang=am`, {
        maxRedirects: 0,
      })
    ).status(),
  ).toBe(405);
  expect(
    (
      await page.request.post(`${origin}/logout.php?lang=am`, {
        form: { csrf: 'invalid' },
        maxRedirects: 0,
      })
    ).status(),
  ).toBe(403);
  const csrf = await page
    .locator('form[action*="logout"] input[name="csrf"]')
    .inputValue();
  const response = await page.request.post(`${origin}/logout.php?lang=am`, {
    form: { csrf },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(303);
  expect(response.headers()['cache-control']).toContain('no-store');
  expect(
    (
      await page.request.get(`${origin}/reviewer.php?lang=am`, {
        maxRedirects: 0,
      })
    ).status(),
  ).toBe(303);
});

test('T-23 AC-09: missing/corrupt configuration and failed state writes fail closed', async ({
  page,
  request,
}) => {
  expect((await request.get('/login.php?lang=am')).status()).toBe(503);
  const fixture = readAuthFixture();
  const path = join(fixture.directory, 'config.json');
  const original = readFileSync(path);
  try {
    writeFileSync(path, '{');
    const response = await page.request.get(`${origin}/login.php?lang=am`);
    expect(response.status()).toBe(503);
    expect(await response.text()).not.toContain('Stack trace');
  } finally {
    writeFileSync(path, original);
  }
  const csrf = await openLogin(page);
  const state = join(fixture.directory, 'state/login.json');
  mkdirSync(state);
  try {
    const response = await page.request.post(`${origin}/login.php`, {
      form: { csrf, username: fixture.username, password: fixture.password },
      maxRedirects: 0,
    });
    expect(response.status()).toBe(503);
  } finally {
    rmdirSync(state);
  }
});

test('T-24 AC-09: private files and credential configuration are not web resources', async ({
  request,
}) => {
  for (const path of [
    '/private/config.json',
    '/case-studies.json',
    '/sessions/sess_unknown',
    '/state/login.json',
    '/config.local.php',
  ]) {
    const response = await request.get(origin + path);
    expect([403, 404].includes(response.status())).toBe(true);
    expect((await response.text()).includes(readAuthFixture().password)).toBe(
      false,
    );
  }
});

test('T-25 AC-09: protected text is escaped rather than executed as HTML', async ({
  page,
}) => {
  const path = join(readAuthFixture().directory, 'case-studies.json');
  const original = readFileSync(path);
  const cases = JSON.parse(original);
  cases.en[0].body = '<script>window.untrustedCaseExecuted=true</script>';
  try {
    writeFileSync(path, JSON.stringify(cases));
    await login(page);
    await expect(page.locator('.case-study')).toContainText('<script>');
    expect(
      await page.evaluate(() => window.untrustedCaseExecuted === undefined),
    ).toBe(true);
    await expect(page.locator('main script')).toHaveCount(0);
  } finally {
    writeFileSync(path, original);
  }
});

test('T-26: scalar and size validation rejects malformed input without PHP errors', async ({
  page,
}) => {
  const csrf = await openLogin(page);
  for (const form of [
    { csrf, 'username[]': 'x', password: 'x' },
    { csrf, username: 'x', password: 'x'.repeat(73) },
    { csrf, username: '<script>x</script>', password: 'x' },
  ]) {
    const response = await page.request.post(`${origin}/login.php`, {
      form,
      maxRedirects: 0,
    });
    expect(response.status()).toBe(400);
    expect(await response.text()).not.toContain('Stack trace');
  }
});

test('T-27 AC-13: authorized language switching preserves the reviewer page at 375px', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await login(page);
  for (const language of languages) {
    await page.getByTestId(`lang-${language}`).click();
    await expect(page).toHaveURL(
      new RegExp(`reviewer.php\\?lang=${language}$`),
    );
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await expect(page.locator('.case-study')).toContainText(
      readAuthFixture().cases[language][0].body,
    );
  }
});

test('T-28 AC-09: production cookie policy is secure and plain HTTP is refused', () => {
  const directory = readAuthFixture().directory;
  const environment = {
    ...process.env,
    PORTFOLIO_PRIVATE_DIR: directory,
    PORTFOLIO_ENV: 'production',
  };
  const run = (code) =>
    JSON.parse(
      execFileSync(phpBinary, ['-r', code], {
        encoding: 'utf8',
        env: environment,
      }),
    );
  const prefix =
    "require 'src/includes/auth.php'; $_SERVER['REMOTE_ADDR']='127.0.0.1';";
  expect(run(prefix + 'echo json_encode(auth_start(auth_config()));')).toBe(
    false,
  );
  const policy = run(
    prefix +
      "$_SERVER['HTTPS']='on'; auth_start(auth_config()); echo json_encode(['cookie'=>session_get_cookie_params(),'strict'=>ini_get('session.use_strict_mode'),'only_cookies'=>ini_get('session.use_only_cookies')]);",
  );
  expect(policy.cookie.secure).toBe(true);
  expect(policy.cookie.httponly).toBe(true);
  expect(policy.cookie.samesite).toBe('Lax');
  expect(policy.strict).toBe('1');
  expect(policy.only_cookies).toBe('1');
});

test('T-29 AC-09: parallel PHP processes enforce the shared file-lock rate limit', async () => {
  const environment = {
    ...process.env,
    PORTFOLIO_PRIVATE_DIR: readAuthFixture().directory,
  };
  const code =
    "require 'src/includes/auth.php'; $_SERVER['REMOTE_ADDR']='127.0.0.1'; echo json_encode(rate_limit(auth_config()));";
  const runs = await Promise.all(
    Array.from({ length: 6 }, () =>
      promisify(execFile)(phpBinary, ['-r', code], {
        env: environment,
        encoding: 'utf8',
      }),
    ),
  );
  const results = runs.map((run) => JSON.parse(run.stdout));
  expect(results.filter((value) => value === true)).toHaveLength(5);
  expect(results.filter((value) => value === false)).toHaveLength(1);
});

test('T-30 AC-09: corrupt throttling state is never silently reset', async ({
  page,
}) => {
  const csrf = await openLogin(page);
  const fixture = readAuthFixture();
  writeFileSync(join(fixture.directory, 'state/login.json'), '{');
  const response = await page.request.post(`${origin}/login.php`, {
    form: { csrf, username: fixture.username, password: fixture.password },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(503);
});
