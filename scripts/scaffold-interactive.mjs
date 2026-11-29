import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';

const root = path.resolve(import.meta.dirname, '..');
const rel = (file) => path.relative(root, file).replace(/\\/g, '/');

const titleFromSlug = (slug) => slug
  .split('-')
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
  .join(' ');

const assetImports = {
  project: { variable: 'scaffoldCover', asset: '~/assets/placeholder-cover.jpg' },
  photo: { variable: 'scaffoldPhoto', asset: '~/assets/placeholder-cover.jpg' },
};

const tsTargets = {
  project: {
    file: 'src/data/projects.ts',
    array: 'projects',
    entry: (slug, variable) => [
      '  {',
      `    slug: '${slug}',`,
      `    title: '${titleFromSlug(slug)}',`,
      "    role: { id: 'Peran', en: 'Role' },",
      "    year: '2026',",
      "    category: 'web',",
      "    summary: { id: 'Ringkasan proyek.', en: 'Project summary.' },",
      "    outcome: { id: 'Hasil proyek.', en: 'Project outcome.' },",
      `    cover: ${variable},`,
      '    tags: [],',
      '  },',
    ],
  },
  note: {
    file: 'src/data/notes.ts',
    array: 'notes',
    entry: (slug) => [
      '  {',
      `    slug: '${slug}',`,
      `    title: '${titleFromSlug(slug)}',`,
      "    description: 'Short note description.',",
      "    date: '2026-01-01',",
      '    minutes: 1,',
      "    sections: [{ heading: 'Section', paragraphs: ['First paragraph.'] }],",
      '  },',
    ],
  },
  photo: {
    file: 'src/data/gallery.ts',
    array: 'gallery',
    entry: (slug, variable) => [
      '  {',
      `    id: '${slug}',`,
      `    title: '${titleFromSlug(slug)}',`,
      "    subtitle: { id: 'Subjudul', en: 'Subtitle' },",
      "    category: 'alam',",
      "    caption: { id: 'Keterangan.', en: 'Caption.' },",
      "    alt: { id: 'Deskripsi gambar.', en: 'Image description.' },",
      `    src: ${variable},`,
      '  },',
    ],
  },
};

const jsonTargets = {
  service: {
    file: 'src/content/services.json',
    entry: (slug) => ({
      id: slug,
      titleId: 'Judul layanan',
      titleEn: 'Service title',
      descriptionId: 'Deskripsi layanan.',
      descriptionEn: 'Service description.',
      deliverablesId: ['Hasil'],
      deliverablesEn: ['Deliverable'],
      timelineId: '1 minggu',
      timelineEn: '1 week',
    }),
  },
  episode: {
    file: 'src/content/episodes.json',
    entry: (slug) => ({
      id: slug,
      titleId: 'Judul episode',
      titleEn: 'Episode title',
      descriptionId: 'Deskripsi episode.',
      descriptionEn: 'Episode description.',
      date: '2026-01-01',
      duration: '30:00',
      audioUrl: '',
      transcriptId: '',
      transcriptEn: '',
    }),
  },
  video: {
    file: 'src/content/videos.json',
    entry: (slug) => ({
      id: slug,
      titleId: 'Judul video',
      titleEn: 'Video title',
      descriptionId: 'Deskripsi video.',
      descriptionEn: 'Video description.',
      platform: 'YouTube',
      href: '',
    }),
  },
  'lab-note': {
    file: 'src/content/labNotes.json',
    entry: (slug) => ({
      id: slug,
      titleId: 'Judul catatan lab',
      titleEn: 'Lab note title',
      date: '2026-01-01',
      tags: [],
      bodyId: 'Isi catatan.',
      bodyEn: 'Lab note body.',
    }),
  },
  'case-study': {
    file: 'src/content/caseStudies.json',
    entry: (slug) => ({
      id: slug,
      projectSlug: slug,
      challengeId: 'Tantangan.',
      challengeEn: 'Challenge.',
      processId: [],
      processEn: [],
      decisionId: 'Keputusan.',
      decisionEn: 'Decision.',
      learningsId: [],
      learningsEn: [],
    }),
  },
};

const supported = [...Object.keys(tsTargets), ...Object.keys(jsonTargets)];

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
          return objectText.slice(cursor + 1, end);
        }
      }
    }
    index += match[0].length - 1;
  }
  return null;
}

function appendTs(type, slug) {
  const target = tsTargets[type];
  const targetPath = path.join(root, target.file);
  if (!fs.existsSync(targetPath)) throw new Error(`Missing file / File tidak ada: ${target.file}`);

  let text = fs.readFileSync(targetPath, 'utf8');
  const existing = arrayObjects(text).map(directIdentifier).filter(Boolean);
  if (existing.includes(slug)) {
    throw new Error(`Duplicate slug or id '${slug}' in ${target.file} / Slug atau id '${slug}' sudah ada di ${target.file}`);
  }

  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const asset = assetImports[type];
  let variable = null;
  if (asset) {
    variable = asset.variable;
    const importLine = `import ${variable} from '${asset.asset}';`;
    if (!text.includes(importLine)) {
      const imports = [...text.matchAll(/^import [^\r\n]*;/gm)];
      const last = imports[imports.length - 1];
      if (last) {
        const at = last.index + last[0].length;
        text = `${text.slice(0, at)}${eol}${importLine}${text.slice(at)}`;
      } else {
        text = `${importLine}${eol}${eol}${text}`;
      }
    }
  }

  const declaration = text.indexOf(`export const ${target.array}`);
  if (declaration === -1) throw new Error(`Missing array '${target.array}' in ${target.file} / Array '${target.array}' tidak ada di ${target.file}`);
  const bracketStart = text.indexOf('[', text.indexOf('=', declaration));
  if (bracketStart === -1) throw new Error(`Missing array brackets in ${target.file} / Tanda kurung array tidak ada di ${target.file}`);
  const bracketEnd = findClosingBracket(text, bracketStart);
  if (bracketEnd === -1) throw new Error(`Unclosed array in ${target.file} / Array tidak ditutup di ${target.file}`);

  const inner = text.slice(bracketStart + 1, bracketEnd).replace(/\s*$/, '');
  const block = target.entry(slug, variable).join(eol);
  const nextInner = inner ? `${inner}${eol}${block}${eol}` : `${eol}${block}${eol}`;
  const updated = `${text.slice(0, bracketStart + 1)}${nextInner}${text.slice(bracketEnd)}`;
  fs.writeFileSync(targetPath, updated);
  console.log(`Wrote ${rel(targetPath)} / Ditulis ke ${rel(targetPath)}`);
}

function appendJson(type, slug) {
  const target = jsonTargets[type];
  const targetPath = path.join(root, target.file);
  if (!fs.existsSync(targetPath)) throw new Error(`Missing file / File tidak ada: ${target.file}`);

  let data;
  try {
    data = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
  } catch (error) {
    throw new Error(`Cannot parse ${target.file} / Gagal membaca ${target.file}: ${error.message}`);
  }
  if (!Array.isArray(data)) throw new Error(`${target.file} is not an array / ${target.file} bukan array`);
  if (data.some((entry) => entry && typeof entry === 'object' && entry.id === slug)) {
    throw new Error(`Duplicate id '${slug}' in ${target.file} / Id '${slug}' sudah ada di ${target.file}`);
  }

  data.push(target.entry(slug));
  fs.writeFileSync(targetPath, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`Wrote ${rel(targetPath)} / Ditulis ke ${rel(targetPath)}`);
}

async function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    const typeAnswer = await rl.question(`Type / Jenis (${supported.join(', ')}): `);
    const type = typeAnswer.trim();
    if (!supported.includes(type)) {
      throw new Error(`Unknown type / Jenis tidak dikenal: '${type}'. Use one of / Gunakan salah satu: ${supported.join(', ')}`);
    }

    const slugAnswer = await rl.question('Slug: ');
    const slug = slugAnswer.trim();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new Error(`Invalid slug / Slug tidak valid: '${slug}'. Use lowercase letters, digits and single hyphens. / Gunakan huruf kecil, angka, dan tanda hubung tunggal.`);
    }

    if (type in tsTargets) appendTs(type, slug);
    else appendJson(type, slug);
  } finally {
    rl.close();
  }
}

try {
  await main();
} catch (error) {
  console.error(`Error / Kesalahan: ${error.message}`);
  process.exitCode = 1;
}
