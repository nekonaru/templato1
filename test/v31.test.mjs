import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('English routes are generated', () => {
  const routes = ['index', 'about', 'education', 'skills', 'projects/index', 'gallery', 'notes/index', 'manifesto', 'contact', 'karya', 'cv', 'collection', 'guestbook', 'lab', 'wallpaper', 'contact-sheet'];
  for (const route of routes) {
    assert.equal(fs.existsSync(path.join(root, 'src', 'pages', 'en', `${route}.astro`)), true, `missing en/${route}`);
  }
  assert.match(read('src/pages/en/index.astro'), /<BaseLayout lang="en"/);
});

test('media tools exist', () => {
  for (const file of [
    'src/components/Slideshow.astro',
    'src/components/ConsentBanner.astro',
    'src/pages/wallpaper.astro',
    'src/pages/contact-sheet.astro',
    'scripts/make-en-pages.mjs',
  ]) {
    assert.equal(fs.existsSync(path.join(root, file)), true, `missing ${file}`);
  }
});

test('lightbox exposes file information', () => {
  const grid = read('src/components/GalleryGrid.astro');
  assert.match(grid, /data-width=/);
  assert.match(grid, /data-format=/);
  const lightbox = read('src/components/Lightbox.astro');
  assert.match(lightbox, /lightbox-exif/);
});

test('visual regression runs in CI', () => {
  const ci = read('.github/workflows/ci.yml');
  assert.match(ci, /Visual regression check/);
  assert.match(ci, /visual-check\.py/);
});
