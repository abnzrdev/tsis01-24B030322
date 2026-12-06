import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { parse } from 'csv-parse/sync';
import { validateTestRecords } from './test-records.mjs';

const keys = [
  'student_id',
  'full_name',
  'group',
  'site_url',
  'repo_url',
  'release_tag',
  'vibe_platform',
  'vibe_project_url',
  'languages',
  'has_auth',
  'known_limitations',
];
const data = JSON.parse(readFileSync('submission.json', 'utf8'));
assert.deepEqual(Object.keys(data).sort(), keys.sort());
assert.equal(data.student_id, '24B030322');
assert.equal(data.full_name, 'Abenezer Alemayehu Lemma');
assert.equal(data.group, 'Thu, 14 - 17');
assert.deepEqual(data.languages, ['kk', 'ru', 'en', 'am']);
assert.equal(typeof data.has_auth, 'boolean');
assert.ok(Array.isArray(data.known_limitations));
assert.equal(data.release_tag, 'v1.0');
for (const key of ['site_url', 'repo_url', 'vibe_project_url'])
  assert.ok(data[key] === '' || data[key].startsWith('https://'), key);
const source = readFileSync('docs/requirements.csv', 'utf8');
assert.equal(
  source.split(/\r?\n/)[0],
  'id,type,parent,text,priority,iteration',
);
const rows = parse(source, { columns: true, skip_empty_lines: true });
const map = new Map(rows.map((row) => [row.id, row]));
assert.equal(map.size, rows.length, 'Duplicate requirement ID');
for (const row of rows) {
  assert.ok(['FR', 'NFR', 'US', 'AC'].includes(row.type));
  assert.match(row.id, new RegExp(`^${row.type}-[0-9]{2}$`));
  assert.ok(row.text.trim());
  assert.ok(['high', 'medium', 'low'].includes(row.priority));
  assert.ok(['1', '2'].includes(row.iteration));
  if (row.type === 'AC') {
    assert.equal(map.get(row.parent)?.type, 'US');
    assert.match(row.text, /Given .+When .+Then /);
  } else if (row.type === 'US') {
    assert.ok(['FR', 'NFR'].includes(map.get(row.parent)?.type));
    assert.ok(
      rows.some((child) => child.type === 'AC' && child.parent === row.id),
    );
  } else assert.equal(row.parent, '');
}
for (const [type, minimum] of [
  ['FR', 12],
  ['NFR', 8],
  ['US', 8],
])
  assert.ok(
    rows.filter((row) => row.type === type).length >= minimum,
    `${type} minimum`,
  );
assert.equal(new Set(rows.map((row) => row.iteration)).size, 2);
assert.equal(
  readFileSync('docs/tests.csv', 'utf8').split(/\r?\n/)[0],
  'test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix',
);
const testRows = parse(readFileSync('docs/tests.csv', 'utf8'), {
  columns: true,
  skip_empty_lines: true,
});
if (testRows.length) {
  assert.ok(testRows.length >= 12, 'At least twelve executed test records');
  validateTestRecords(
    testRows,
    rows.filter((row) => row.type === 'AC').map((row) => row.id),
  );
  process.stdout.write(
    `Test ledger: ${testRows.length} executed records, ${testRows.filter((row) => row.result === 'FAIL').length} FAIL results (see limitations).\n`,
  );
}
for (const path of [
  'README.md',
  'AGENTS.md',
  'LICENSES.md',
  'src',
  'ai',
  'submission',
  ...Array.from(
    { length: 8 },
    (_, index) =>
      `docs/${['01_requirements', '02_content_privacy', '03_design', '04_testing', '05_ai_review', '06_deployment', '07_reflection', '08_checkpoints'][index]}.md`,
  ),
])
  assert.ok(existsSync(path), path);
process.stdout.write(
  `Submission baseline validated: ${rows.length} requirement records. Final artifacts and executed website tests remain T4–T8 gates.\n`,
);
