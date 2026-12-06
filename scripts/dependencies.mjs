import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function validateDependencies(pkg, approved) {
  if (Object.keys(pkg.dependencies || {}).length)
    throw new Error('Runtime dependencies are not approved');
  const actual = Object.keys(pkg.devDependencies || {}).sort();
  if (JSON.stringify(actual) !== JSON.stringify([...approved].sort()))
    throw new Error('Development dependency list differs from approved list');
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  validateDependencies(
    JSON.parse(readFileSync('package.json')),
    JSON.parse(readFileSync('approved-dependencies.json')),
  );
  process.stdout.write('Dependency policy passed.\n');
}
