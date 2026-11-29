import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const rel = (file) => path.relative(root, file).replace(/\\/g, '/');
const dataDir = path.join(root, 'src', 'data');
const contentDir = path.join(root, 'src', 'content');
const outFile = path.join(root, 'preview', 'index.html');

const dataFiles = ['projects.ts', 'notes.ts', 'gallery.ts', 'creative.ts', 'skills.ts', 'timeline.ts'];

function findClosingBracket(text, start) {
  let depth = 0;
  let quote = null;
  for (let index = start; index < text.length; index += 1) {
    const char = text[index];
    if (quote) {
      if (char === '\\') {
        index += 1;
        continue;
      }
      if (char === quote) quote = null;
      continue;
    }
    if (char === "'" || char === '"' || char === '`') {
      quote = char;
      continue;
    }
    if (char === '[') depth += 1;
    if (char === ']') {
      depth -= 1;
      if (depth === 0) return index;
    }
  }
  return -1;
}

function splitElements(text, open, close) {
  const items = [];
  let depth = 0;
  let quote = null;
  let start = -1;
  for (let index = open + 1; index < close; index += 1) {
    const char = text[index];
    if (quote) {
      if (char === '\\') {
        index += 1;
        continue;
      }
      if (char === quote) quote = null;
      continue;
    }
    if (char === "'" || char === '"' || char === '`') {
      quote = char;
      if (start === -1) start = index;
      continue;
    }
    if (char === '{' || char === '[' || char === '(') {
      if (depth === 0 && start === -1) start = index;
      depth += 1;
      continue;
    }
    if (char === '}' || char === ']' || char === ')') {
      depth -= 1;
      continue;
    }
    if (char === ',' && depth === 0) {
      if (start !== -1) items.push(text.slice(start, index).trim());
      start = -1;
      continue;
    }
    if (!/\s/.test(char) && start === -1) start = index;
  }
  if (start !== -1) items.push(text.slice(start, close).trim());
  return items;
}

function parseTsArrays(text) {
  const result = [];
  const pattern = /export const ([A-Za-z_$][\w$]*)[^=;\r\n]*=\s*\[/g;
  for (const match of text.matchAll(pattern)) {
    const open = match.index + match[0].lastIndexOf('[');
    const close = findClosingBracket(text, open);
    if (close === -1) continue;
    const entries = splitElements(text, open, close).map((raw) => ({ source: raw }));
    result.push({ name: match[1], entries });
  }
  return result;
}

async function readTsCollections(file) {
  const source = rel(file);
  try {
    const module = await import(pathToFileURL(file).href);
    const collections = [];
    for (const [name, value] of Object.entries(module)) {
      if (Array.isArray(value)) collections.push({ label: name, source, entries: value });
    }
    if (collections.length) return collections;
  } catch {
    // Fall back to source parsing. Some data files import assets or use import.meta.env.
  }
  const text = fs.readFileSync(file, 'utf8');
  return parseTsArrays(text).map(({ name, entries }) => ({ label: name, source, entries }));
}

function readJsonCollections(dir) {
  if (!fs.existsSync(dir)) return [];
  const collections = [];
  const names = fs.readdirSync(dir).filter((name) => name.endsWith('.json')).sort();
  for (const name of names) {
    let entries = [];
    try {
      const data = JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'));
      if (Array.isArray(data)) entries = data;
    } catch {
      entries = [];
    }
    collections.push({ label: name.replace(/\.json$/, ''), source: `src/content/${name}`, entries });
  }
  return collections;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatValue(value) {
  if (value === null) return 'null';
  if (value === undefined) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') return String(value);
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function entryColumns(entry) {
  if (entry && typeof entry === 'object' && !Array.isArray(entry)) return Object.keys(entry);
  return ['value'];
}

function entryValue(entry, column) {
  if (entry && typeof entry === 'object' && !Array.isArray(entry)) return entry[column];
  return entry;
}

function renderCollection(collection) {
  const columns = [];
  for (const entry of collection.entries) {
    for (const key of entryColumns(entry)) {
      if (!columns.includes(key)) columns.push(key);
    }
  }

  let body;
  if (!collection.entries.length) {
    const span = Math.max(columns.length + 1, 1);
    body = `<tr><td class="empty" colspan="${span}">No entries / Tidak ada entri</td></tr>`;
  } else {
    body = collection.entries.map((entry, index) => {
      const cells = columns.map((column) => `<td><pre>${escapeHtml(formatValue(entryValue(entry, column)))}</pre></td>`).join('');
      return `<tr><th scope="row">${index + 1}</th>${cells}</tr>`;
    }).join('\n');
  }

  const head = columns.map((column) => `<th>${escapeHtml(column)}</th>`).join('');
  const countText = `${collection.entries.length} entries / ${collection.entries.length} entri`;
  return [
    '<section>',
    `  <h2>${escapeHtml(collection.label)} <span class="source">(${escapeHtml(collection.source)})</span></h2>`,
    `  <p class="count">${escapeHtml(countText)}</p>`,
    '  <div class="scroll">',
    '    <table>',
    '      <thead><tr><th>#</th>' + head + '</tr></thead>',
    '      <tbody>',
    body,
    '      </tbody>',
    '    </table>',
    '  </div>',
    '</section>',
  ].join('\n');
}

function renderHtml(collections) {
  const sections = collections.map(renderCollection).join('\n');
  const total = collections.reduce((sum, collection) => sum + collection.entries.length, 0);
  const summary = `${collections.length} collections / ${collections.length} koleksi, ${total} entries / ${total} entri`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Content preview / Pratinjau konten</title>
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { font-family: system-ui, -apple-system, Segoe UI, Arial, sans-serif; color: #1f2933; background: #f7f8fa; margin: 0 auto; padding: 2rem 1rem 4rem; max-width: 1100px; line-height: 1.5; }
  h1 { font-size: 1.75rem; margin-bottom: 0.25rem; }
  h2 { font-size: 1.2rem; margin: 0 0 0.25rem; }
  .subtitle, .summary { color: #52606d; margin-top: 0; }
  .note { background: #fff6d9; border: 1px solid #e4c45a; border-radius: 6px; padding: 0.75rem 1rem; margin: 1rem 0 2rem; }
  section { background: #fff; border: 1px solid #d9e2ec; border-radius: 8px; padding: 1rem 1.25rem; margin-bottom: 1.5rem; }
  .source { font-size: 0.85rem; font-weight: normal; color: #7b8794; }
  .count { color: #52606d; margin: 0 0 0.75rem; font-size: 0.9rem; }
  .scroll { overflow-x: auto; }
  table { border-collapse: collapse; width: 100%; font-size: 0.9rem; }
  th, td { border: 1px solid #d9e2ec; padding: 0.4rem 0.6rem; text-align: left; vertical-align: top; }
  thead th { background: #eef2f7; }
  tbody th { background: #f5f7fa; width: 2.5rem; text-align: center; }
  pre { margin: 0; white-space: pre-wrap; word-break: break-word; font-family: ui-monospace, Consolas, Menlo, monospace; font-size: 0.85rem; }
  .empty { color: #7b8794; font-style: italic; }
</style>
</head>
<body>
<h1>Content preview / Pratinjau konten</h1>
<p class="subtitle">Source: src/data and src/content / Sumber: src/data dan src/content</p>
<p class="note">Generated by scripts/content-preview.mjs. Do not commit this file. / Dibuat oleh scripts/content-preview.mjs. Jangan commit file ini.</p>
<p class="summary">${escapeHtml(summary)}</p>
${sections}
</body>
</html>
`;
}

async function main() {
  const collections = [];
  for (const name of dataFiles) {
    const file = path.join(dataDir, name);
    if (!fs.existsSync(file)) continue;
    try {
      collections.push(...await readTsCollections(file));
    } catch {
      collections.push({ label: name, source: `src/data/${name}`, entries: [] });
    }
  }
  collections.push(...readJsonCollections(contentDir));

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, renderHtml(collections));
  console.log(`Wrote ${rel(outFile)} / Ditulis ke ${rel(outFile)}`);
}

try {
  await main();
} catch (error) {
  console.error(`Preview error / Kesalahan pratinjau: ${error.message}`);
  process.exitCode = 1;
}
