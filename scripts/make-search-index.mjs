import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const readJson = (file) => {
  const full = path.join(root, 'src', 'content', file);
  if (!fs.existsSync(full)) return [];
  try {
    const value = JSON.parse(fs.readFileSync(full, 'utf8'));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

// Import typed data directly. Node 24 strips TypeScript types natively.
const { projects } = await import('../src/data/projects.ts');
const { notes } = await import('../src/data/notes.ts');
const { gallery } = await import('../src/data/gallery.ts');

const entries = [];
entries.push(...projects.map((item) => ({
  id: item.slug,
  title: item.title,
  description: String(item.summary?.id || ''),
  kind: 'project',
  href: `projects/${item.slug}/`,
})));
entries.push(...notes.map((item) => ({
  id: item.slug,
  title: item.title,
  description: String(item.description?.id || ''),
  kind: 'note',
  href: `notes/${item.slug}/`,
})));
entries.push(...gallery.map((item) => ({
  id: item.id,
  title: item.title,
  description: String(item.subtitle?.id || ''),
  kind: 'photo',
  href: `gallery/#${item.id}`,
})));

for (const [file, kind, hrefBase] of [
  ['episodes.json', 'episode', 'episodes/'],
  ['videos.json', 'video', 'videos/'],
  ['series.json', 'series', 'series/'],
  ['updates.json', 'update', 'updates/'],
  ['labNotes.json', 'lab-note', 'lab-notes/'],
]) {
  entries.push(...readJson(file).map((item) => ({
    id: item.id || item.slug || '',
    title: String(item.titleId || item.title || item.id || ''),
    description: String(item.descriptionId || ''),
    kind,
    href: hrefBase,
  })));
}

function personaFor(kind) {
  if (kind === 'project' || kind === 'note') return 'professional';
  if (kind === 'service' || kind === 'update' || kind === 'lab-note') return 'studio';
  return 'creative';
}

const withPersona = entries.filter((entry) => entry.id).map((entry) => ({ ...entry, persona: personaFor(entry.kind) }));

const lines = [
  'export interface SearchEntry { id: string; title: string; description: string; kind: string; href: string; persona: string; }',
  '',
  'export const searchIndex: SearchEntry[] = [',
  ...withPersona.map((entry) => `  { id: ${JSON.stringify(entry.id)}, title: ${JSON.stringify(entry.title)}, description: ${JSON.stringify(entry.description)}, kind: ${JSON.stringify(entry.kind)}, href: ${JSON.stringify(entry.href)}, persona: ${JSON.stringify(entry.persona)} },`),
  '];',
  '',
];

fs.writeFileSync(path.join(root, 'src', 'data', 'searchIndex.ts'), lines.join('\n'));
console.log(`Generated search index with ${withPersona.length} entries.`);
