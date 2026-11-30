import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');

// Static proxy only. This is NOT real Lighthouse. It inspects built files on
// disk. It does not launch a browser, measure real scores, or load resources.
// LIGHTHOUSE_MIN is a documented threshold placeholder. Real Lighthouse scores
// cannot be produced without a browser, so the value is reported, not enforced.
function readNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

const minScore = readNumber(process.env.LIGHTHOUSE_MIN, 0.95);
const jsBudgetKb = readNumber(process.env.LIGHTHOUSE_JS_BUDGET_KB, 250);

// Configure the audit set here, or pass a comma separated list in
// LIGHTHOUSE_PAGES with paths relative to dist.
const defaultPages = [
  'index.html',
  'about/index.html',
  'gallery/index.html',
  'projects/index.html',
  'contact/index.html',
  'cv/index.html',
  'en/index.html',
  'lab/index.html',
];

const override = (process.env.LIGHTHOUSE_PAGES || '')
  .split(',')
  .map((value) => value.trim().replace(/^\/+/, ''))
  .filter(Boolean);
const pages = override.length ? override : defaultPages;

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function metaContent(html, keyName, keyValue) {
  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = match[0];
    const key = new RegExp(`\\b${keyName}\\s*=\\s*["']${escapeRegex(keyValue)}["']`, 'i');
    if (!key.test(tag)) continue;
    const content = tag.match(/\bcontent\s*=\s*["']([^"']*)["']/i);
    if (content && content[1].trim()) return content[1].trim();
  }
  return '';
}

function canonicalHref(html) {
  for (const match of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = match[0];
    if (!/\brel\s*=\s*["']canonical["']/i.test(tag)) continue;
    const href = tag.match(/\bhref\s*=\s*["']([^"']+)["']/i);
    if (href && href[1].trim()) return href[1].trim();
  }
  return '';
}

function inlineScriptBytes(html) {
  let total = 0;
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc\s*=/i.test(match[1] || '')) continue;
    total += Buffer.byteLength(match[2] || '', 'utf8');
  }
  return total;
}

function formatKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

if (!fs.existsSync(dist)) {
  console.error('Run npm run build before running the Lighthouse static proxy.');
  process.exit(1);
}

const allFiles = walk(dist);
const htmlFiles = allFiles.filter((file) => file.toLowerCase().endsWith('.html'));
const jsFiles = allFiles.filter((file) => file.toLowerCase().endsWith('.js'));
const failures = [];

console.log('Lighthouse static proxy (NOT real Lighthouse)');
console.log('This script reads dist HTML and JS from disk. No browser was launched.');
console.log('Scores, paint timing and accessibility scoring are not measured here.');
console.log(`LIGHTHOUSE_MIN placeholder: ${minScore.toFixed(2)} (documented threshold only)`);
console.log('');

for (const page of pages) {
  const target = path.join(dist, page);
  if (!fs.existsSync(target)) {
    failures.push(`${page}: file not found`);
    console.log(`FAIL ${page}: file not found`);
    continue;
  }

  const html = fs.readFileSync(target, 'utf8');
  const missing = [];
  const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  if (!title || !title[1].trim()) missing.push('title');
  if (!metaContent(html, 'name', 'description')) missing.push('description');
  if (!canonicalHref(html)) missing.push('canonical');
  if (!metaContent(html, 'property', 'og:image')) missing.push('og:image');
  const htmlTag = html.match(/<html\b[^>]*>/i);
  const lang = htmlTag && htmlTag[0].match(/\blang\s*=\s*["']([^"']+)["']/i);
  if (!lang || !lang[1].trim()) missing.push('lang');
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (!/(?:^|\/)lab\/index\.html$/.test(page) && h1Count !== 1) missing.push(`one h1 (found ${h1Count})`);

  if (missing.length) {
    failures.push(`${page}: ${missing.join(', ')}`);
    console.log(`FAIL ${page}: ${missing.join(', ')}`);
  } else {
    console.log(`PASS ${page}: title, description, canonical, og:image, lang, one h1`);
  }
}

let inlineTotal = 0;
let inlineMax = 0;
for (const file of htmlFiles) {
  const bytes = inlineScriptBytes(fs.readFileSync(file, 'utf8'));
  inlineTotal += bytes;
  if (bytes > inlineMax) inlineMax = bytes;
}
const externalJsTotal = jsFiles.reduce((sum, file) => sum + fs.statSync(file).size, 0);

console.log('');
console.log(`Inline JS across ${htmlFiles.length} HTML files: ${formatKb(inlineTotal)}`);
console.log(`Budget: ${jsBudgetKb} KB (env LIGHTHOUSE_JS_BUDGET_KB)`);
console.log(`Largest inline JS on one page: ${formatKb(inlineMax)}`);
console.log(`External JS: ${jsFiles.length} files, ${formatKb(externalJsTotal)} (informational)`);

if (inlineMax > jsBudgetKb * 1024) {
  failures.push(`inline JS on one page ${formatKb(inlineMax)} exceeds ${jsBudgetKb} KB`);
}

if (failures.length) {
  console.error('');
  console.error(`Static proxy found ${failures.length} problems:`);
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log('');
console.log('Static proxy checks passed. Real Lighthouse still requires a browser run.');
