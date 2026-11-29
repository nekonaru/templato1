import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

// Import typed data directly. Node 24 strips TypeScript types natively.
const { projects } = await import('../src/data/projects.ts');
const { notes } = await import('../src/data/notes.ts');
const { gallery } = await import('../src/data/gallery.ts');

const entries = [
  ...projects.map((item) => ({
    id: `project-${item.slug}`,
    title: item.title,
    href: '`${import.meta.env.BASE_URL}projects/' + item.slug + '/`',
    kind: 'project',
  })),
  ...notes.map((item) => ({
    id: `note-${item.slug}`,
    title: item.title,
    href: '`${import.meta.env.BASE_URL}notes/' + item.slug + '/`',
    kind: 'note',
  })),
  ...gallery.map((item) => ({
    id: item.id,
    title: item.title,
    href: '`${import.meta.env.BASE_URL}gallery/#' + item.id + '`',
    kind: 'photo',
  })),
];

const lines = [
  'export interface CatalogItem { id: string; title: string; href: string; kind: string; }',
  '',
  'export const catalog: CatalogItem[] = [',
  ...entries.map((entry) => `  { id: ${JSON.stringify(entry.id)}, title: ${JSON.stringify(entry.title)}, href: ${entry.href}, kind: ${JSON.stringify(entry.kind)} },`),
  '];',
  '',
].join('\n');

fs.writeFileSync(path.join(root, 'src', 'data', 'catalog.ts'), lines);
console.log(`Generated catalog with ${entries.length} items.`);
