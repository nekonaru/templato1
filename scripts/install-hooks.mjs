import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const hooks = path.join(root, '.git', 'hooks');

if (!fs.existsSync(hooks)) {
  throw new Error('Run git init before installing hooks.');
}

const hook = path.join(hooks, 'pre-commit');
fs.writeFileSync(
  hook,
  '#!/bin/sh\nset -e\nnpm run verify:fast\n',
  { mode: 0o755 },
);

console.log('Installed pre-commit hook.');
