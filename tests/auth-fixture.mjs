import { randomBytes } from 'node:crypto';
import {
  mkdirSync,
  mkdtempSync,
  writeFileSync,
  readFileSync,
  rmSync,
} from 'node:fs';
import { resolve, join, dirname, basename } from 'node:path';
import { createReviewer } from '../scripts/create-reviewer.mjs';

export function prepareAuthFixture() {
  if (process.env.PORTFOLIO_TEST_PRIVATE_DIR)
    return process.env.PORTFOLIO_TEST_PRIVATE_DIR;
  const scratch = resolve('../../work');
  mkdirSync(scratch, { recursive: true });
  const directory = mkdtempSync(join(scratch, 'auth-fixture-'));
  const { username, password } = createReviewer(directory);
  const cases = {};
  const labels = {
    en: ['Test case', 'Temporary test content'],
    kk: ['Сынақ мысалы', 'Уақытша сынақ мазмұны'],
    ru: ['Тестовый пример', 'Временное тестовое содержимое'],
    am: ['የሙከራ ጥናት', 'ጊዜያዊ የሙከራ ይዘት'],
  };
  for (const [language, [title, body]] of Object.entries(labels))
    cases[language] = [
      { title, body: `${body} ${randomBytes(16).toString('hex')}` },
    ];
  writeFileSync(join(directory, 'case-studies.json'), JSON.stringify(cases));
  writeFileSync(
    join(directory, 'test-access.json'),
    JSON.stringify({ username, password, cases }),
  );
  process.env.PORTFOLIO_TEST_PRIVATE_DIR = directory;
  return directory;
}

export function readAuthFixture() {
  const directory = process.env.PORTFOLIO_TEST_PRIVATE_DIR;
  if (!directory) throw new Error('Authentication fixture not initialized');
  return {
    directory,
    ...JSON.parse(readFileSync(join(directory, 'test-access.json'), 'utf8')),
  };
}

export function cleanupAuthFixture() {
  const directory = process.env.PORTFOLIO_TEST_PRIVATE_DIR;
  if (!directory) return;
  const resolved = resolve(directory);
  if (
    dirname(resolved) !== resolve('../../work') ||
    !basename(resolved).startsWith('auth-fixture-')
  )
    throw new Error('Unsafe fixture cleanup target');
  rmSync(resolved, { recursive: true, force: true });
}
