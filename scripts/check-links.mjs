import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const base = process.env.SITE_BASE || '/templato1';
const site = 'https://your-username.github.io';

if (!fs.existsSync(dist)) {
  console.error('Run npm run build before checking links.');
  process.exit(1);
}

const broken = [];
const checked = new Set();

function toLocal(url) {
  if (url.startsWith(`${site}${base}`)) return url.slice(`${site}${base}`.length);
  if (url.startsWith(base)) return url.slice(base.length);
  return null;
}

function check(owner, url) {
  const local = toLocal(url);
  if (local === null) return;
  let clean = decodeURIComponent(local.split('#')[0].split('?')[0]);
  if (clean === '/404/') clean = '/404.html';
  if (!clean || checked.has(clean)) return;
  checked.add(clean);
  let target = path.join(dist, clean);
  if (clean.endsWith('/')) target = path.join(target, 'index.html');
  if (!fs.existsSync(target)) broken.push(`${owner} -> ${url}`);
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!entry.name.endsWith('.html') && !entry.name.endsWith('.xml')) continue;
    const text = fs.readFileSync(full, 'utf8');
    const owner = path.relative(dist, full);
    for (const match of text.matchAll(/(?:href|src|content)="([^"]+)"/g)) check(owner, match[1]);
    for (const match of text.matchAll(/<link>([^<]+)<\/link>/g)) check(owner, match[1]);
  }
}

walk(dist);

if (broken.length) {
  console.error(`Found ${broken.length} broken internal links:`);
  console.error(broken.slice(0, 40).join('\n'));
  process.exit(1);
}

console.log(`Internal link check clean (${checked.size} local URLs checked).`);
