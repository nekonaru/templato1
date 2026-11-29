import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
const json = (relative) => JSON.parse(read(relative));

function pairs(text, slugPattern, titlePattern, descriptionPattern) {
  const slugs = [...text.matchAll(slugPattern)].map((m) => m[1]);
  const titles = [...text.matchAll(titlePattern)].map((m) => m[1] || m[2]);
  const descriptions = [...text.matchAll(descriptionPattern)].map((m) => m[1] || m[2] || '');
  return slugs.map((slug, index) => ({
    id: slug,
    title: titles[index] || slug,
    description: descriptions[index] || '',
  }));
}

const projectText = read('src/data/projects.ts');
const noteText = read('src/data/notes.ts');
const galleryText = read('src/data/gallery.ts');
const creativeText = read('src/data/creative.ts');

function personaFor(kind) {
  if (kind === 'project' || kind === 'note') return 'professional';
  if (kind === 'service' || kind === 'update') return 'studio';
  return 'creative';
}

const entries = [
  ...pairs(projectText, /slug: '([^']+)'/g, /title: "([^"]+)"|title: '([^']+)'/g, /summary:\s*\{\s*id:\s*['"][^'"]*['"],\s*en:\s*['"]([^'"]+)['"]/g).map((item) => ({ ...item, kind: 'project', href: `projects/${item.id}/` })),
  ...pairs(noteText, /slug: '([^']+)'/g, /title: "([^"]+)"|title: '([^']+)'/g, /description: "([^"]+)"/g).map((item) => ({ ...item, kind: 'note', href: `notes/${item.id}/` })),
  ...[...galleryText.matchAll(/id: "(photo-\d+)"/g)].map((m, index) => {
    const titles = [...galleryText.matchAll(/title: "([^"]+)"/g)].map((x) => x[1]);
    return { id: m[1], title: titles[index] || m[1], description: '', kind: 'photo', href: `gallery/#${m[1]}` };
  }),
  ...[...creativeText.matchAll(/slug: '([^']+)'/g)].map((m) => ({ id: m[1], title: m[1], description: '', kind: 'work', href: `karya/#${m[1]}` })),
  ...json('src/content/episodes.json').map((item) => ({ id: item.id, title: item.titleEn, description: item.descriptionEn, kind: 'episode', href: `episodes/#${item.id}` })),
  ...json('src/content/videos.json').map((item) => ({ id: item.id, title: item.titleEn, description: item.descriptionEn, kind: 'video', href: `videos/#${item.id}` })),
  ...json('src/content/series.json').map((item) => ({ id: item.id, title: item.titleEn, description: item.descriptionEn, kind: 'series', href: `series/#${item.id}` })),
  ...json('src/content/updates.json').map((item) => ({ id: item.id, title: item.titleEn, description: item.bodyEn, kind: 'update', href: `updates/#${item.id}` })),
];

const withPersona = entries.map((entry) => ({ ...entry, persona: personaFor(entry.kind) }));

const lines = [
  'export interface SearchEntry { id: string; title: string; description: string; kind: string; href: string; persona: string; }',
  '',
  'export const searchIndex: SearchEntry[] = [',
  ...withPersona.map((entry) => `  { id: ${JSON.stringify(entry.id)}, title: ${JSON.stringify(entry.title)}, description: ${JSON.stringify(entry.description)}, kind: ${JSON.stringify(entry.kind)}, href: ${JSON.stringify(entry.href)}, persona: ${JSON.stringify(entry.persona)} },`),
  '];',
  '',
].join('\n');

fs.writeFileSync(path.join(root, 'src', 'data', 'searchIndex.ts'), lines);
console.log(`Generated search index with ${entries.length} entries.`);
