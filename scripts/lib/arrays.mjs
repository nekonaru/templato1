import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');

function textEntries(file, arrayName) {
  const source = fs.readFileSync(path.join(root, 'src', 'data', file), 'utf8');
  const marker = Math.max(source.indexOf(`${arrayName}:`), source.indexOf(`${arrayName} =`));
  if (marker < 0) return [];
  const equals = source.indexOf('=', marker);
  const start = equals < 0 ? -1 : source.indexOf('[', equals);
  if (start < 0) return [];
  let depth = 0;
  let end = start;
  let inString = null;
  for (let i = start; i < source.length; i += 1) {
    const char = source[i];
    if (inString) {
      if (char === '\\') { i += 1; continue; }
      if (char === inString) inString = null;
      continue;
    }
    if (char === '"' || char === "'" || char === '`') { inString = char; continue; }
    if (char === '[') depth += 1;
    if (char === ']') {
      depth -= 1;
      if (depth === 0) { end = i; break; }
    }
  }
  const body = source.slice(start + 1, end);
  const objects = body.split(/\},\s*\{/).map((part) => part.replace(/^\{|\}$/g, ''));
  return objects.map((object) => {
    const get = (key) => {
      const match = object.match(new RegExp(`${key}:\\s*(?:"([^"]*)"|'([^']*)'|\\{[^}]*id:\\s*"([^"]*)")`, 'm'));
      return match ? (match[1] || match[2] || match[3] || '') : '';
    };
    return { slug: get('slug'), id: get('id'), title: get('title') || get('name') };
  }).filter((entry) => entry.slug || entry.id);
}

export async function loadArray(file, arrayName) {
  try {
    const module = await import(`../src/data/${file}?v=${Date.now()}`);
    const value = module[arrayName];
    if (Array.isArray(value)) return value;
  } catch {
    /* fall through to text parsing */
  }
  return textEntries(file, arrayName);
}
