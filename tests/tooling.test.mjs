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

test('structural grid fractions and repeat counts need no design tokens', () => {
  assert.deepEqual(
    violations('.a { display: grid; grid-template-columns: repeat(2, 1fr); }'),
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

test('token validator rejects named colors, raw font families and unitless visual constants', () => {
  for (const source of [
    '.a { background: red; }',
    '.a { border: 0 solid blue; }',
    '.a { font-family: Georgia, serif; }',
    '.a { transform: scale(.97); }',
    '.a { box-shadow: 0 0 red; }',
    '.a { padding: var(--space, 12px); }',
    '.a { color: var(--ink, red); }',
  ])
    assert.ok(violations(source).length, source);
});
