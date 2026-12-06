import assert from 'node:assert/strict';
import test from 'node:test';
import { validateTestRecords } from '../scripts/test-records.mjs';

test('test ledger requires real results, evidence, unique IDs and every acceptance criterion', () => {
  const row = {
    test_id: 'T-01',
    ac_id: 'AC-01',
    category: 'browser',
    steps: 'Open page',
    expected: 'Readable page',
    actual: 'Readable page',
    result: 'PASS',
    date: '2026-12-06',
    evidence: 'docs/evidence/t4-public-tests.log',
    fix: '',
  };
  validateTestRecords([row], ['AC-01']);
  assert.throws(() => validateTestRecords([row, row], ['AC-01']));
  assert.throws(() =>
    validateTestRecords([{ ...row, result: 'PENDING' }], ['AC-01']),
  );
  assert.throws(() => validateTestRecords([row], ['AC-01', 'AC-02']));
  assert.throws(() =>
    validateTestRecords(
      [{ ...row, evidence: 'does-not-exist.log' }],
      ['AC-01'],
    ),
  );
});
