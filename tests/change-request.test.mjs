import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parse } from 'csv-parse/sync';

test('CR-01 adds Amharic without deleting baseline IDs or mandatory languages', () => {
  const submission = JSON.parse(readFileSync('submission.json', 'utf8'));
  assert.deepEqual(submission.languages, ['kk', 'ru', 'en', 'am']);
  const rows = parse(readFileSync('docs/requirements.csv', 'utf8'), {
    columns: true,
  });
  for (const [type, count] of [
    ['FR', 15],
    ['NFR', 11],
    ['US', 13],
    ['AC', 13],
  ]) {
    for (let i = 1; i <= count; i++)
      assert.ok(
        rows.some((row) => row.id === `${type}-${String(i).padStart(2, '0')}`),
      );
  }
  const original = JSON.parse(readFileSync('docs/content/en.json', 'utf8'));
  const amharic = JSON.parse(readFileSync('docs/content/am.json', 'utf8'));
  assert.deepEqual(Object.keys(amharic).sort(), Object.keys(original).sort());
  for (const value of Object.values(amharic))
    assert.match(value, /[\u1200-\u137f]/u);
});
