import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const rel = (file) => path.relative(root, file).replace(/\\/g, '/');
const dataDir = path.join(root, 'src', 'data');
const contentDir = path.join(root, 'src', 'content');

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
    const count = splitElements(text, open, close).length;
    result.push({ name: match[1], count });
  }
  return result;
}

async function readTsCollections(file) {
  const source = rel(file);
  try {
    const module = await import(pathToFileURL(file).href);
    const collections = [];
    for (const [name, value] of Object.entries(module)) {
      if (Array.isArray(value)) collections.push({ name, count: value.length });
    }
    if (collections.length) return { source, collections };
  } catch {
    // Fall back to source parsing. Some data files import assets or use import.meta.env.
  }
  const text = fs.readFileSync(file, 'utf8');
  return { source, collections: parseTsArrays(text) };
}

function readJsonCollections(dir) {
  const sections = [];
  if (!fs.existsSync(dir)) return sections;
  const names = fs.readdirSync(dir).filter((name) => name.endsWith('.json')).sort();
  for (const name of names) {
    let count = 0;
    let unreadable = false;
    try {
      const data = JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'));
      count = Array.isArray(data) ? data.length : 0;
      if (!Array.isArray(data)) unreadable = true;
    } catch {
      unreadable = true;
    }
    sections.push({
      source: `src/content/${name}`,
      collections: [{ name: name.replace(/\.json$/, ''), count, unreadable }],
    });
  }
  return sections;
}

function statusLine(collection, source) {
  const status = collection.count > 0 ? 'FILLED / TERISI' : 'EMPTY / KOSONG';
  const entries = `${collection.count} entries / ${collection.count} entri`;
  const note = collection.unreadable ? ' (unreadable / tidak dapat dibaca)' : '';
  return `  ${collection.name} (${source}): ${entries} [${status}]${note}`;
}

async function main() {
  console.log('Content status / Status konten');
  console.log('');
  console.log('Data collections / Koleksi data');

  let total = 0;
  let empty = 0;
  let filled = 0;

  for (const name of dataFiles) {
    const file = path.join(dataDir, name);
    let section;
    if (!fs.existsSync(file)) {
      section = { source: `src/data/${name}`, collections: [{ name: 'missing / tidak ada', count: 0, unreadable: true }] };
    } else {
      try {
        section = await readTsCollections(file);
      } catch {
        section = { source: `src/data/${name}`, collections: [{ name: 'error / kesalahan', count: 0, unreadable: true }] };
      }
    }
    for (const collection of section.collections) console.log(statusLine(collection, section.source));
    for (const collection of section.collections) {
      total += 1;
      if (collection.count > 0) filled += 1;
      else empty += 1;
    }
  }

  console.log('');
  console.log('Content collections / Koleksi konten');

  for (const section of readJsonCollections(contentDir)) {
    for (const collection of section.collections) console.log(statusLine(collection, section.source));
    for (const collection of section.collections) {
      total += 1;
      if (collection.count > 0) filled += 1;
      else empty += 1;
    }
  }

  console.log('');
  console.log(`Summary / Ringkasan: ${total} collections / ${total} koleksi, ${empty} empty / ${empty} kosong, ${filled} filled / ${filled} terisi.`);
}

try {
  await main();
} catch (error) {
  console.error(`Report error / Kesalahan laporan: ${error.message}`);
}

process.exitCode = 0;
