import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

export const phpBinary =
  process.env.PHP_BINARY ||
  (existsSync('../../work/php/php.exe')
    ? resolve('../../work/php/php.exe')
    : 'php');
