import { randomBytes } from 'node:crypto';
import { mkdirSync, existsSync, writeFileSync, realpathSync } from 'node:fs';
import { resolve, relative, sep, join, isAbsolute } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { phpBinary } from './php-runtime.mjs';

export function createReviewer(target) {
  const root = realpathSync('.');
  let directory = resolve(target);
  const outside = (path) =>
    relative(root, path).startsWith(`..${sep}`) ||
    relative(root, path) === '..' ||
    isAbsolute(relative(root, path));
  if (!outside(directory))
    throw new Error(
      'Reviewer data must be outside the repository and public web root',
    );
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  directory = realpathSync(directory);
  if (!outside(directory))
    throw new Error(
      'Resolved reviewer directory must be outside the repository',
    );
  for (const name of ['config.json', 'reviewer-access.txt'])
    if (existsSync(join(directory, name)))
      throw new Error(
        'Reviewer configuration already exists; refusing overwrite',
      );
  const username = randomBytes(12).toString('hex');
  const password = randomBytes(24).toString('base64url');
  const hash = execFileSync(
    phpBinary,
    ['-r', 'echo password_hash(stream_get_contents(STDIN), PASSWORD_DEFAULT);'],
    { input: password, encoding: 'utf8' },
  );
  for (const name of ['sessions', 'state'])
    mkdirSync(join(directory, name), { recursive: true, mode: 0o700 });
  const save = (name, value) =>
    writeFileSync(join(directory, name), value, { mode: 0o600, flag: 'wx' });
  save(
    'config.json',
    JSON.stringify(
      {
        username,
        password_hash: hash,
        throttle_secret: randomBytes(32).toString('hex'),
      },
      null,
      2,
    ) + '\n',
  );
  save(
    'reviewer-access.txt',
    `Username: ${username}\nPassword: ${password}\nKeep this file private. Never upload it to htdocs or commit it.\n`,
  );
  if (!existsSync(join(directory, 'case-studies.json')))
    save(
      'case-studies.json',
      JSON.stringify({ en: [], kk: [], ru: [], am: [] }, null, 2) + '\n',
    );
  return { directory, username, password };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  if (!process.argv[2])
    throw new Error(
      'Usage: node scripts/create-reviewer.mjs <absolute-private-directory>',
    );
  const result = createReviewer(process.argv[2]);
  process.stdout.write(
    `Created private configuration in ${result.directory}. Read reviewer-access.txt locally; fill case-studies.json in all four languages. No credentials were printed.\n`,
  );
}
