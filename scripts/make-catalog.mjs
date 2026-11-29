import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, 'src', 'data', file), 'utf8');

function pairs(text, slugPattern, titlePattern) {
  const slugs = [...text.matchAll(slugPattern)].map((m) => m[1]);
  const titles = [...text.matchAll(titlePattern)].map((m) => m[1] || m[2]);
  return slugs.map((slug, index) => ({ slug, title: titles[index] || slug }));
}

const worksExternal = {};

const projects = pairs(read('projects.ts'), /slug: '([^']+)'/g, /title: "([^"]+)"|title: '([^']+)'/g);
const works = pairs(read('creative.ts'), /slug: '([^']+)'/g, /title: "([^"]+)"|title: '([^']+)'/g);
const notes = pairs(read('notes.ts'), /slug: '([^']+)'/g, /title: "([^"]+)"|title: '([^']+)'/g);
const galleryText = read('gallery.ts');
const photoIds = [...galleryText.matchAll(/id: "(photo-\d+)"/g)].map((m) => m[1]);
const photoTitles = [...galleryText.matchAll(/title: "([^"]+)"/g)].map((m) => m[1]);

const lines = [
  'export interface CatalogItem { id: string; title: string; href: string; kind: string; }',
  '',
  'export const catalog: CatalogItem[] = [',
  ...projects.map((item) => `  { id: 'project-${item.slug}', title: ${JSON.stringify(item.title)}, href: \`\${import.meta.env.BASE_URL}projects/${item.slug}/\`, kind: 'project' },`),
  ...works.map((item) => {
    const href = worksExternal[item.slug] || '#';
    const value = href.startsWith('${base}') ? `\`\${import.meta.env.BASE_URL}${href.slice('${base}'.length)}\`` : JSON.stringify(href);
    return `  { id: 'work-${item.slug}', title: ${JSON.stringify(item.title)}, href: ${value}, kind: 'work' },`;
  }),
  ...photoIds.map((id, index) => `  { id: '${id}', title: ${JSON.stringify(photoTitles[index] || id)}, href: \`\${import.meta.env.BASE_URL}gallery/#${id}\`, kind: 'photo' },`),
  ...notes.map((item) => `  { id: 'note-${item.slug}', title: ${JSON.stringify(item.title)}, href: \`\${import.meta.env.BASE_URL}notes/${item.slug}/\`, kind: 'note' },`),
  '];',
  '',
].join('\n');

fs.writeFileSync(path.join(root, 'src', 'data', 'catalog.ts'), lines);
console.log(`Generated catalog with ${projects.length + works.length + photoIds.length + notes.length} items.`);
