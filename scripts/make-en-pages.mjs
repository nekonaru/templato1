import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const source = path.join(root, 'src', 'pages');
const target = path.join(source, 'en');

const titles = {
  'Koleksi Saya | Your Name': 'My Collection | Your Name',
  'Buku tamu | Your Name': 'Guestbook | Your Name',
  'Karya kreasi | Your Name': 'Creative Works | Your Name',
  'Pembuat wallpaper | Your Name': 'Wallpaper Studio | Your Name',
  'Lembar kontak | Your Name': 'Contact Sheet | Your Name',
  'Studio konten | Your Name': 'Content Studio | Your Name',
};

function walk(dir, relative = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'en') continue;
    const from = path.join(dir, entry.name);
    const rel = path.join(relative, entry.name);
    if (entry.isDirectory()) {
      walk(from, rel);
      continue;
    }
    if (!entry.name.endsWith('.astro') && !entry.name.endsWith('.ts')) continue;
    if (entry.name === 'rss.xml.ts') continue;
    const to = path.join(target, rel);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    let text = fs.readFileSync(from, 'utf8');
    if (entry.name.endsWith('.astro')) {
      text = text.replace(/<BaseLayout(?=[\s>])/g, '<BaseLayout lang="en"');
      text = text.replace(/from '\.\.\/lib\//g, "from '../../lib/");
      for (const [id, en] of Object.entries(titles)) {
        text = text.split(id).join(en);
      }
    }
    fs.writeFileSync(to, text);
  }
}

walk(source);
console.log('Generated English routes.');
