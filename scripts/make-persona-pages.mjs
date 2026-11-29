import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const source = path.join(root, 'src', 'pages');

function walk(dir, relative = '') {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['en', 'creative', 'studio'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    const rel = path.join(relative, entry.name);
    if (entry.isDirectory()) files.push(...walk(full, rel));
    else if (entry.name.endsWith('.astro') && rel !== 'index.astro') files.push(rel);
  }
  return files;
}

const files = walk(source);

for (const persona of ['creative', 'studio']) {
  const targetRoot = path.join(source, persona);
  fs.mkdirSync(targetRoot, { recursive: true });
  for (const file of files) {
    const from = path.join(source, file);
    const to = path.join(targetRoot, file);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    let text = fs.readFileSync(from, 'utf8');
    text = text.replace(/from '(?:\.\.\/)+lib\//g, "from '~/lib/");
    fs.writeFileSync(to, text);
  }
  console.log(`Generated ${persona} routes: ${files.length}`);
}
