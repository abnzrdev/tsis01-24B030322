import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'node:fs';

const paths = [
  'scripts/quality-probe.js',
  'styles/_quality-probe.scss',
  'src/quality-probe.php',
  'tests/quality-probe.test.mjs',
  '.quality-message',
];
for (const path of paths)
  assert.ok(!existsSync(path), `Refuse overwrite: ${path}`);
const originalPackage = readFileSync('package.json', 'utf8');
const run = (name, command, args, expectedFailure = true) => {
  const result = spawnSync(command, args, { encoding: 'utf8' });
  if (result.error) throw result.error;
  process.stdout.write(
    `\n## ${name}\n${result.stdout}${result.stderr}\nExit: ${result.status}\n`,
  );
  if (expectedFailure)
    assert.ok(result.status !== 0, `${name} must reject fixture`);
  else assert.equal(result.status, 0, `${name} must pass`);
};
const node = (name, script, args = [], fails = true) =>
  run(name, process.execPath, [script, ...args], fails);
try {
  writeFileSync(paths[0], 'console.log("quality probe");\n');
  node('ESLint rejects console.log', 'node_modules/eslint/bin/eslint.js', [
    paths[0],
    '--max-warnings',
    '0',
  ]);
  run('Actual pre-commit hook rejects production debug call', 'git', [
    'hook',
    'run',
    'pre-commit',
  ]);
  writeFileSync(paths[0], 'const unusedProbe = 1;\n');
  node('ESLint rejects unused variable', 'node_modules/eslint/bin/eslint.js', [
    paths[0],
    '--max-warnings',
    '0',
  ]);
  writeFileSync(paths[0], 'export const probe={answer:42}\n');
  node(
    'Prettier rejects formatting violation',
    'node_modules/prettier/bin/prettier.cjs',
    ['--check', paths[0]],
  );
  unlinkSync(paths[0]);
  writeFileSync(paths[1], '.probe { color: ; invalid-property: red; }\n');
  node(
    'Stylelint rejects invalid SCSS',
    'node_modules/stylelint/bin/stylelint.mjs',
    [paths[1], '--max-warnings', '0'],
  );
  writeFileSync(paths[1], '.probe { padding: 13px; }\n');
  node('AST token gate rejects hardcoded design value', 'scripts/tokens.mjs');
  unlinkSync(paths[1]);
  writeFileSync(paths[2], '<?php function broken( {\n');
  node('PHP lint rejects syntax error', 'scripts/php.mjs', ['lint']);
  unlinkSync(paths[2]);
  writeFileSync(paths[4], 'invalid commit message\n');
  run('Actual commit-msg hook rejects invalid message', 'git', [
    'hook',
    'run',
    'commit-msg',
    '--',
    paths[4],
  ]);
  writeFileSync(paths[4], 'docs: verify quality gate enforcement\n');
  run(
    'Actual commit-msg hook accepts Conventional Commit',
    'git',
    ['hook', 'run', 'commit-msg', '--', paths[4]],
    false,
  );
  unlinkSync(paths[4]);
  const pkg = JSON.parse(originalPackage);
  pkg.dependencies = { react: '0.0.0-probe' };
  writeFileSync('package.json', JSON.stringify(pkg));
  node(
    'Dependency gate rejects prohibited runtime package',
    'scripts/dependencies.mjs',
  );
  writeFileSync('package.json', originalPackage);
  writeFileSync(
    paths[3],
    "import test from 'node:test';\ntest('deliberate gate probe', () => { throw new Error('probe'); });\n",
  );
  run('Actual pre-push hook rejects failing fast test', 'git', [
    'hook',
    'run',
    'pre-push',
  ]);
  unlinkSync(paths[3]);
  run(
    'Actual pre-push hook accepts clean build and tests',
    'git',
    ['hook', 'run', 'pre-push'],
    false,
  );
  process.stdout.write(
    '\nAll 12 quality-gate probes met their expected outcomes. Temporary fixtures removed.\n',
  );
} finally {
  writeFileSync('package.json', originalPackage);
  for (const path of paths) if (existsSync(path)) unlinkSync(path);
}
