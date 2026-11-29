import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const exists = (relative) => fs.existsSync(path.join(root, relative));

test('all required routes exist', () => {
  const routes = [
    'src/pages/index.astro',
    'src/pages/about.astro',
    'src/pages/education.astro',
    'src/pages/skills.astro',
    'src/pages/projects/index.astro',
    'src/pages/projects/[slug].astro',
    'src/pages/gallery.astro',
    'src/pages/karya.astro',
    'src/pages/notes/index.astro',
    'src/pages/notes/[slug].astro',
    'src/pages/manifesto.astro',
    'src/pages/contact.astro',
    'src/pages/collection.astro',
    'src/pages/guestbook.astro',
    'src/pages/cv.astro',
    'src/pages/lab.astro',
    'src/pages/success.astro',
    'src/pages/404.astro',
    'src/pages/rss.xml.ts',
  ];
  for (const route of routes) assert.equal(exists(route), true, `missing ${route}`);
});

test('shared layout and design tokens exist', () => {
  for (const file of [
    'src/components/BaseLayout.astro',
    'src/components/Header.astro',
    'src/components/B.astro',
    'src/styles/tokens.css',
    'src/styles/global.css',
    'src/i18n/ui.ts',
  ]) {
    assert.equal(exists(file), true, `missing ${file}`);
  }
});

test('automation config exists', () => {
  for (const file of ['.github/workflows/ci.yml', 'scripts/check-dashes.mjs', 'scripts/check-links.mjs']) {
    assert.equal(exists(file), true, `missing ${file}`);
  }
});
