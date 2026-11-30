import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const ui = fs.readFileSync(path.join(root, 'src/i18n/ui.ts'), 'utf8');
const problems = [];

function keysOf(block) {
  return [...block.matchAll(/^\s{4}([a-zA-Z][\w]*):/gm)].map((match) => match[1]);
}

const idStart = ui.indexOf('id: {');
const enStart = ui.indexOf('en: {');
const idKeys = keysOf(ui.slice(idStart, enStart));
const enKeys = keysOf(ui.slice(enStart));

const missingInEn = idKeys.filter((key) => !enKeys.includes(key));
const missingInId = enKeys.filter((key) => !idKeys.includes(key));
if (missingInEn.length) problems.push(`Missing in en: ${missingInEn.join(', ')}`);
if (missingInId.length) problems.push(`Missing in id: ${missingInId.join(', ')}`);

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', '.astro'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!entry.name.endsWith('.astro')) continue;
    const text = fs.readFileSync(full, 'utf8');
    const relative = path.relative(root, full).replace(/\\/g, '/');

    for (const match of text.matchAll(/<B\b[^>]*>/g)) {
      const tag = match[0];
      const value = "(?:\\\"[^\\\"]*\\\"|'[^']*'|\\{[^}]*\\})";
      const hasId = new RegExp(`\\bid=${value}`).test(tag);
      const hasEn = new RegExp(`\\ben=${value}`).test(tag);
      if (!hasId || !hasEn) {
        problems.push(`${relative}: B without both id and en props`);
      }
    }
    for (const match of text.matchAll(/<T\b[^>]*\bk="([^"]+)"/g)) {
      const key = match[1];
      if (!idKeys.includes(key)) problems.push(`${relative}: unknown i18n key ${key}`);
    }
  }
}

walk(path.join(root, 'src'));

if (problems.length) {
  console.error(`i18n check found ${problems.length} issues:`);
  console.error([...new Set(problems)].slice(0, 40).join('\n'));
  process.exit(1);
}

console.log(`i18n check clean (${idKeys.length} keys).`);
