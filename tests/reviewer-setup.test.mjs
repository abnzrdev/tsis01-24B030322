import assert from 'node:assert/strict';
import test from 'node:test';
import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  existsSync,
  rmSync,
} from 'node:fs';
import { resolve, join } from 'node:path';
import { createReviewer } from '../scripts/create-reviewer.mjs';

test('reviewer provisioning creates private hashed config and refuses public or overwrite targets', () => {
  const scratch = resolve('../../work');
  mkdirSync(scratch, { recursive: true });
  const directory = mkdtempSync(join(scratch, 'reviewer-setup-test-'));
  assert.ok(directory.startsWith(join(scratch, 'reviewer-setup-test-')));
  try {
    const result = createReviewer(directory);
    const config = JSON.parse(
      readFileSync(join(directory, 'config.json'), 'utf8'),
    );
    assert.equal(config.username === result.username, true);
    assert.equal(config.password_hash !== result.password, true);
    assert.equal(JSON.stringify(config).includes(result.password), false);
    assert.ok(existsSync(join(directory, 'sessions')));
    assert.throws(() => createReviewer(directory), /already exists/);
    assert.throws(
      () => createReviewer(resolve('src/private')),
      /outside the repository/,
    );
    assert.equal(existsSync('src/private'), false);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
