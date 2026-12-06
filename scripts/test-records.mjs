import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

export function validateTestRecords(rows, acceptanceCriteria) {
  const ids = new Set();
  for (const row of rows) {
    assert.ok(
      /^T-[A-Za-z0-9-]+$/.test(row.test_id) && !ids.has(row.test_id),
      'Unique test ID required',
    );
    ids.add(row.test_id);
    assert.ok(
      !row.ac_id || acceptanceCriteria.includes(row.ac_id),
      'Unknown acceptance criterion',
    );
    assert.ok(
      ['PASS', 'FAIL'].includes(row.result),
      'Only executed PASS/FAIL results allowed',
    );
    assert.match(row.date, /^\d{4}-\d{2}-\d{2}$/);
    for (const key of ['category', 'steps', 'expected', 'actual'])
      assert.ok(row[key]?.trim(), key);
    assert.ok(
      row.evidence.startsWith('docs/evidence/') && existsSync(row.evidence),
      'Existing evidence required',
    );
  }
  for (const id of acceptanceCriteria)
    assert.ok(
      rows.some((row) => row.ac_id === id),
      `Unmapped ${id}`,
    );
}
