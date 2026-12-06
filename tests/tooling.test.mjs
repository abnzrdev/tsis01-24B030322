import assert from 'node:assert/strict';
import test from 'node:test';
import { violations } from '../scripts/tokens.mjs';
import { validateDependencies } from '../scripts/dependencies.mjs';

test('tokenized declarations and structural values are accepted', () => {
  assert.deepEqual(
    violations(
      '.a { padding: var(--space-md); width: 100%; margin: 0 auto; color: var(--text); }',
    ),
    [],
  );
});
test('hardcoded visual values and breakpoints are rejected', () => {
  for (const source of [
    '.a { color: #fff; }',
    '.a { padding: 12px; }',
    '.a { border-radius: 4px; }',
    '.a { transition: opacity 200ms; }',
    '@media (width > 40rem) { .a { display: grid; } }',
    '.a { font-weight: 700; }',
    '.a { opacity: .5; }',
  ])
    assert.ok(violations(source).length, source);
});
test('approved tooling only; runtime packages fail closed', () => {
  validateDependencies({ devDependencies: { sass: '1' } }, ['sass']);
  assert.throws(() =>
    validateDependencies({ dependencies: { react: '1' } }, []),
  );
  assert.throws(() =>
    validateDependencies({ devDependencies: { unknown: '1' } }, []),
  );
});
