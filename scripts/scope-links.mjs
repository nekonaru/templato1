import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const base = process.env.SITE_BASE || '/templato1';

if (!fs.existsSync(dist)) {
  console.error('Run npm run build first.');
  process.exit(1);
}

function personaFor(relative) {
  const value = relative.replace(/\\/g, '/');
  if (value.startsWith('creative/')) return 'creative';
  if (value.startsWith('studio/')) return 'studio';
  return 'professional';
}

function prefixFor(persona) {
  return persona === 'professional' ? '' : `${persona}/`;
}

let changed = 0;
let scanned = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!entry.name.endsWith('.html')) continue;
    scanned += 1;
    const relative = path.relative(dist, full);
    const persona = personaFor(relative);
    const prefix = prefixFor(persona);
    if (!prefix) continue;

    const before = fs.readFileSync(full, 'utf8');
    const after = before.replace(/<a\b[^>]*>/g, (tag) => {
      if (tag.includes('data-allow-persona')) return tag;
      return tag.replace(/href="([^"]*)"/g, (match, href) => {
        if (!href.startsWith(`${base}/`) && href !== base && !href.startsWith(base + '/')) return match;
        if (!href.startsWith(`${base}/`)) return match;
        const rest = href.slice(base.length + 1);
        if (!rest || rest.startsWith('_') || /\.[a-z]+$/i.test(rest)) return match;
        if (rest.startsWith(`${prefix}/`) || rest.startsWith(prefix)) return match;
        return `href="${base}/${prefix}${rest}"`;
      });
    });
    if (after !== before) {
      fs.writeFileSync(full, after);
      changed += 1;
    }
  }
}

walk(dist);
console.log(`Scoped links in ${changed} of ${scanned} pages.`);
