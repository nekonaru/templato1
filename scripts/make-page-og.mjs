import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'public', 'og');
fs.mkdirSync(out, { recursive: true });

function extract(file) {
  const text = fs.readFileSync(path.join(root, 'src', 'data', file), 'utf8');
  const slugs = [...text.matchAll(/slug: '([^']+)'/g)].map((m) => m[1]);
  const titles = [...text.matchAll(/title: "([^"]+)"|title: '([^']+)'/g)].map((m) => m[1] || m[2]);
  return slugs.map((slug, index) => ({ slug, title: titles[index] || slug }));
}

const entries = [
  ...extract('projects.ts').map((item) => ({ ...item, prefix: 'project' })),
  ...extract('notes.ts').map((item) => ({ ...item, prefix: 'note' })),
];

const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

for (const entry of entries) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#17150f"/>
    <rect x="48" y="48" width="1104" height="534" fill="none" stroke="#b4472a" stroke-width="6"/>
    <text x="96" y="120" fill="#b4472a" font-family="monospace" font-size="28" letter-spacing="4">${entry.prefix.toUpperCase()} / 2026</text>
    <foreignObject x="96" y="200" width="1000" height="300">
      <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Georgia,serif;font-size:82px;line-height:1.05;color:#f2efe9">${escape(entry.title)}</div>
    </foreignObject>
    <text x="96" y="540" fill="#a9a296" font-family="sans-serif" font-size="28">your-username.github.io/templato1</text>
  </svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 86 }).toFile(path.join(out, `${entry.prefix}-${entry.slug}.jpg`));
}

console.log(`Generated ${entries.length} page OG images.`);
