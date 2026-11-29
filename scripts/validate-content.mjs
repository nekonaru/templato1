import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const rel = (file) => path.relative(root, file).replace(/\\/g, '/');
const problems = [];
const scanExtensions = new Set(['.ts', '.astro', '.mjs', '.js', '.css', '.json']);
const skippedDirs = new Set(['node_modules', 'dist', '.astro', '.git', 'coverage']);

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skippedDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (scanExtensions.has(path.extname(entry.name))) files.push(full);
  }
  return files;
}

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

function arrayObjects(text) {
  const result = [];
  for (const match of text.matchAll(/export const \w+(?:\s*:\s*[^=]+)?=\s*\[/g)) {
    const open = match.index + match[0].lastIndexOf('[');
    const close = findClosingBracket(text, open);
    if (close === -1) continue;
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
        continue;
      }
      if (char === '{') {
        if (depth === 0) start = index;
        depth += 1;
        continue;
      }
      if (char === '}') {
        depth -= 1;
        if (depth === 0 && start !== -1) {
          result.push(text.slice(start, index + 1));
          start = -1;
        }
      }
    }
  }
  return result;
}

function directIdentifier(objectText) {
  let depth = 0;
  let quote = null;
  for (let index = 0; index < objectText.length; index += 1) {
    const char = objectText[index];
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
    if (char === '{' || char === '[' || char === '(') {
      depth += 1;
      continue;
    }
    if (char === '}' || char === ']' || char === ')') {
      depth -= 1;
      continue;
    }
    if (depth !== 1) continue;
    const match = /^[A-Za-z_$][\w$]*/.exec(objectText.slice(index));
    if (!match) continue;
    if (match[0] === 'slug' || match[0] === 'id') {
      let cursor = index + match[0].length;
      while (/\s/.test(objectText[cursor])) cursor += 1;
      if (objectText[cursor] === ':') {
        cursor += 1;
        while (/\s/.test(objectText[cursor])) cursor += 1;
        const delimiter = objectText[cursor];
        if (delimiter === "'" || delimiter === '"') {
          let end = cursor + 1;
          while (end < objectText.length && objectText[end] !== delimiter) end += 1;
          return { key: match[0], value: objectText.slice(cursor + 1, end) };
        }
      }
    }
    index += match[0].length - 1;
  }
  return null;
}

// Check duplicate slugs and ids in the typed data arrays.
const identifierLocations = new Map();
for (const name of ['projects.ts', 'notes.ts', 'creative.ts', 'gallery.ts']) {
  const file = path.join(root, 'src', 'data', name);
  if (!fs.existsSync(file)) {
    problems.push(`Missing file: ${rel(file)}`);
    continue;
  }
  const text = fs.readFileSync(file, 'utf8');
  for (const object of arrayObjects(text)) {
    const field = directIdentifier(object);
    if (!field || !field.value) continue;
    const location = `${rel(file)} (${field.key}: ${field.value})`;
    if (!identifierLocations.has(field.value)) identifierLocations.set(field.value, []);
    identifierLocations.get(field.value).push(location);
  }
}
for (const [value, locations] of identifierLocations) {
  if (locations.length > 1) {
    problems.push(`Duplicate slug or id '${value}' in ${locations.join(', ')}`);
  }
}

// Check that every image path referenced in src resolves under src/assets.
const assetsDir = path.join(root, 'src', 'assets');
const srcDir = path.join(root, 'src');
if (fs.existsSync(srcDir)) {
  for (const file of walk(srcDir)) {
    const text = fs.readFileSync(file, 'utf8');
    for (const match of text.matchAll(/['"](?:~\/|\.\.\/|\.\/)?assets\/([^'"]+)['"]/g)) {
      const asset = match[1];
      if (!fs.existsSync(path.join(assetsDir, asset))) {
        problems.push(`Missing image: src/assets/${asset} referenced in ${rel(file)}`);
      }
    }
  }
}

// Check that JSON collections parse and that each array has unique ids.
const contentDir = path.join(root, 'src', 'content');
if (fs.existsSync(contentDir)) {
  const names = fs.readdirSync(contentDir).filter((name) => name.endsWith('.json')).sort();
  for (const name of names) {
    const file = path.join(contentDir, name);
    let data;
    try {
      data = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (error) {
      problems.push(`Invalid JSON: ${rel(file)} (${error.message})`);
      continue;
    }
    if (!Array.isArray(data)) continue;

    const idIndexes = new Map();
    data.forEach((entry, index) => {
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
        problems.push(`Invalid entry: ${rel(file)} index ${index}`);
        return;
      }
      if (typeof entry.id !== 'string' || entry.id === '') {
        problems.push(`Missing id: ${rel(file)} index ${index}`);
        return;
      }
      if (!idIndexes.has(entry.id)) idIndexes.set(entry.id, []);
      idIndexes.get(entry.id).push(index);
    });
    for (const [id, indexes] of idIndexes) {
      if (indexes.length > 1) {
        problems.push(`Duplicate id '${id}' in ${rel(file)} at indexes ${indexes.join(', ')}`);
      }
    }
  }
}

const unique = [...new Set(problems)];
if (unique.length) {
  console.error(`Content validation failed with ${unique.length} problem(s):`);
  for (const problem of unique) console.error(`- ${problem}`);
  process.exit(1);
}

console.log('Content validation clean.');
