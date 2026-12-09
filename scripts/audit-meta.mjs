import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');

if (!fs.existsSync(dist)) {
  console.error('Run npm run build first.');
  process.exit(1);
}

const problems = [];
const titles = new Map();

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) check(full);
  }
}

function check(file) {
  const html = fs.readFileSync(file, 'utf8');
  const name = path.relative(dist, file).replace(/\\/g, '/');
  if (name === 'offline.html') return;

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  const lang = html.match(/<html[^>]+lang="(id|en)"/)?.[1] || 'id';
  if (!title) problems.push(`${name}: missing title`);
  else {
    const key = `${lang}:${title}`;
    const list = titles.get(key) || [];
    list.push(name);
    titles.set(key, list);
  }
  if (!/<meta name="description" content="[^"]+"/.test(html)) problems.push(`${name}: missing description`);
  if (!/rel="canonical"/.test(html)) problems.push(`${name}: missing canonical`);
  if (!/property="og:image"/.test(html)) problems.push(`${name}: missing og:image`);
  if (!/hreflang="(id|en)"/.test(html)) problems.push(`${name}: missing hreflang`);
  if (!/<html[^>]+lang="(id|en)"/.test(html)) problems.push(`${name}: missing html lang`);
}

walk(dist);

for (const [title, pages] of titles) {
  if (pages.length > 1) problems.push(`duplicate title "${title}" on ${pages.length} pages`);
}

if (problems.length) {
  console.error(`Meta audit found ${problems.length} issues:`);
  console.error(problems.slice(0, 40).join('\n'));
  process.exit(1);
}

console.log(`Meta audit clean (${titles.size} unique titles).`);
