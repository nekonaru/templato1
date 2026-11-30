import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const publicDir = path.join(root, 'public');
const srcDir = path.join(root, 'src');
const base = (process.env.SITE_BASE || '/templato1').replace(/\/+$/, '');
const imagePattern = /\.(?:png|jpe?g|webp|avif|gif|svg|ico|bmp)$/i;

function walk(dir, extensions) {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', '.astro', 'coverage'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full, extensions));
    else if (!extensions || extensions.has(path.extname(entry.name).toLowerCase())) files.push(full);
  }
  return files;
}

function srcsetTokens(value) {
  return value
    .split(',')
    .map((part) => part.trim().split(/\s+/)[0])
    .filter(Boolean);
}

function htmlReferences(html) {
  const refs = [];
  for (const match of html.matchAll(/\b(?:src|srcset|content)\s*=\s*["']([^"']+)["']/gi)) {
    refs.push(...srcsetTokens(match[1]));
  }
  for (const match of html.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) refs.push(match[1]);
  return refs;
}

function sourceReferences(text) {
  const refs = [];
  const pattern = /['"]([^'"]+\.(?:png|jpe?g|webp|avif|gif|svg|ico|bmp))['"]/gi;
  for (const match of text.matchAll(pattern)) refs.push(match[1]);
  for (const match of htmlReferences(text)) refs.push(match);
  return refs;
}

function dynamicReference(ref) {
  return /^(?:data:|blob:|https?:|mailto:|tel:|#|\{)/i.test(ref) || ref.includes('${') || ref.includes('import.meta');
}

function resolveTarget(ref, sourceFile, fromDist) {
  if (dynamicReference(ref)) return null;
  let clean = ref.split(/[?#]/)[0].trim().replace(/\\/g, '/');
  if (!clean || !imagePattern.test(clean)) return null;
  if (!clean.includes('/')) return null;

  // Absolute site URLs carry the configured base in built HTML.
  if (base && clean.startsWith(`${base}/`)) clean = clean.slice(base.length);
  else if (base && clean === base) return null;

  // Hashed images are emitted by Astro into dist/_astro, not into source dirs.
  if (clean.includes('/_astro/') || clean.startsWith('_astro/')) {
    return fromDist ? path.join(dist, clean.replace(/^\/+/, '')) : null;
  }

  const assets = clean.match(/^(?:~\/)?assets\/(.+)$/i);
  if (assets) return path.join(srcDir, 'assets', assets[1]);
  if (clean.startsWith('~/') || clean.startsWith('@/')) return null;

  if (clean.startsWith('/')) return path.join(publicDir, clean.replace(/^\/+/, ''));
  if (!fromDist) return path.resolve(path.dirname(sourceFile), clean);
  return path.join(dist, clean);
}

if (!fs.existsSync(dist) && !fs.existsSync(srcDir)) {
  console.error('Nothing to scan: dist and src are both missing.');
  process.exit(1);
}

const broken = [];
const seen = new Set();
let checked = 0;

for (const file of walk(dist, new Set(['.html']))) {
  const owner = path.relative(root, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  for (const ref of htmlReferences(html)) {
    const target = resolveTarget(ref, file, true);
    if (!target) continue;
    const key = `${owner}|${target}`;
    if (seen.has(key)) continue;
    seen.add(key);
    checked += 1;
    if (!fs.existsSync(target)) {
      const expected = path.relative(root, target).replace(/\\/g, '/');
      broken.push(`${owner}: ${ref} -> ${expected}`);
    }
  }
}

for (const file of walk(srcDir, new Set(['.astro']))) {
  const owner = path.relative(root, file).replace(/\\/g, '/');
  const text = fs.readFileSync(file, 'utf8');
  for (const ref of sourceReferences(text)) {
    const target = resolveTarget(ref, file, false);
    if (!target) continue;
    const key = `${owner}|${target}`;
    if (seen.has(key)) continue;
    seen.add(key);
    checked += 1;
    if (!fs.existsSync(target)) {
      const expected = path.relative(root, target).replace(/\\/g, '/');
      broken.push(`${owner}: ${ref} -> ${expected}`);
    }
  }
}

console.log(`Image reference check: ${checked} local reference(s) resolved.`);
if (broken.length) {
  console.error(`Found ${broken.length} broken image reference(s):`);
  console.error(broken.slice(0, 40).join('\n'));
  process.exit(1);
}

console.log('Image reference check clean.');
