import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { files } from './files.mjs';

const binary =
  process.env.PHP_BINARY ||
  (existsSync('../../work/php/php.exe') ? '../../work/php/php.exe' : 'php');
const version = spawnSync(binary, ['--version'], { encoding: 'utf8' });
if (version.error || version.status !== 0) {
  throw new Error('PHP unavailable. Install PHP 8.3+ or set PHP_BINARY.');
}
process.stdout.write(version.stdout);
const mode = process.argv[2];
if (mode === 'serve') {
  const port = process.argv[3] || '8080';
  if (!/^\d{4,5}$/.test(port) || Number(port) > 65535)
    throw new Error('Invalid port');
  const result = spawnSync(binary, ['-S', `127.0.0.1:${port}`, '-t', 'src'], {
    stdio: 'inherit',
  });
  process.exit(result.status ?? 1);
}
if (mode !== 'lint') throw new Error('Expected serve or lint');
const sources = files('src').filter((file) => file.endsWith('.php'));
for (const file of sources) {
  const result = spawnSync(binary, ['-l', file], { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
process.stdout.write(`PHP syntax: ${sources.length} files checked.\n`);
