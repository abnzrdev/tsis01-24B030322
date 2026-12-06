import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const paths = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' })
  .split('\0')
  .filter(Boolean);
const patterns = [
  /gh[pousr]_[A-Za-z0-9]{30,}/,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /AKIA[0-9A-Z]{16}/,
];
for (const path of paths) {
  const content = readFileSync(path, 'utf8');
  if (patterns.some((pattern) => pattern.test(content)))
    throw new Error(`Possible secret in ${path}`);
}
process.stdout.write(
  `Secret pattern scan passed: ${paths.length} tracked files. Limited patterns; CI also runs Gitleaks.\n`,
);
