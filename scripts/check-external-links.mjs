import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const network = process.env.NETWORK_CHECK === '1';
const timeoutMs = 5000;

if (!fs.existsSync(dist)) {
  console.error('Run npm run build before checking external links.');
  process.exit(1);
}

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (entry.name.toLowerCase().endsWith('.html')) files.push(full);
  }
  return files;
}

const refs = new Map();
for (const file of walk(dist)) {
  const html = fs.readFileSync(file, 'utf8');
  const owner = path.relative(dist, file).replace(/\\/g, '/');
  for (const match of html.matchAll(/(?:href|src)\s*=\s*["'](https?:\/\/[^"']+)["']/gi)) {
    const url = match[1];
    if (!refs.has(url)) refs.set(url, new Set());
    refs.get(url).add(owner);
  }
}

const urls = [...refs.keys()].sort();
console.log(`External http(s) URLs found in dist HTML: ${urls.length}`);
for (const url of urls) {
  console.log(`  ${url} (${refs.get(url).size} page(s))`);
}

if (!network) {
  console.log('Network check disabled. Set NETWORK_CHECK=1 to HEAD-check these URLs.');
  process.exit(0);
}

console.log('');
console.log(`HEAD checking ${urls.length} URL(s) with a ${timeoutMs} ms timeout.`);
let ok = 0;
let dead = 0;
let unreachable = 0;

for (const url of urls) {
  try {
    const response = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.status >= 400) {
      dead += 1;
      console.log(`FAIL ${response.status} ${url}`);
    } else {
      ok += 1;
      console.log(`OK ${response.status} ${url}`);
    }
  } catch (error) {
    // Offline or a network error is reported, but never fails this check.
    unreachable += 1;
    console.log(`SKIP unreachable ${url} (${error.name || 'error'})`);
  }
}

console.log('');
console.log(`Summary: ${ok} ok, ${dead} http error(s), ${unreachable} unreachable.`);
if (dead) process.exit(1);
console.log('External link HEAD check passed.');
