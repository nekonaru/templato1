import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');

if (!fs.existsSync(dist)) {
  console.error('Run npm run build before design lint.');
  process.exit(1);
}

const problems = [];

const EXEMPT_H1 = /(?:^|\/)lab\/index\.html$/;
const EXEMPT_SEO = /^offline\.html$/;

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
  if (!EXEMPT_H1.test(name)) {
    const h1 = (html.match(/<h1\b/g) || []).length;
    if (h1 !== 1) problems.push(`${name}: expected 1 h1, found ${h1}`);
  }
  if (!EXEMPT_SEO.test(name)) {
    if (!html.includes('<meta name="description"')) problems.push(`${name}: missing description`);
    if (!html.includes('rel="canonical"')) problems.push(`${name}: missing canonical`);
    if (!html.includes('property="og:image"')) problems.push(`${name}: missing OG image`);
  }
  const inlineHex = html.match(/style="[^"]*#[0-9a-f]{3,8}/i);
  if (inlineHex) problems.push(`${name}: raw hex colour in inline style`);
}

walk(dist);

if (problems.length) {
  console.error(`Design lint found ${problems.length} issues:`);
  console.error(problems.slice(0, 40).join('\n'));
  process.exit(1);
}

console.log('Design lint clean.');
