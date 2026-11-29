import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');

test('language visibility rules are in the global stylesheet', () => {
  const css = read('src/styles/global.css');
  assert.match(css, /html\[data-lang='id'\] \[data-lang='en'\]/);
  assert.match(css, /html\[data-lang='en'\] \[data-lang='id'\]/);
  assert.doesNotMatch(read('src/components/B.astro'), /display: none/);
});

test('persisted language updates the document lang attribute', () => {
  const layout = read('src/components/BaseLayout.astro');
  assert.match(layout, /root\.lang = root\.dataset\.lang/);
  assert.match(layout, /root\.lang = root\.dataset\.lang/);
});

test('OG image and RSS links respect the base path', () => {
  assert.match(read('src/components/BaseLayout.astro'), /og-\$\{persona\}\.jpg/);
  assert.match(read('src/pages/rss.xml.ts'), /BASE_URL\}notes\//);
});

test('back to top has a bilingual accessible name', () => {
  const source = read('src/components/BackToTop.astro');
  assert.match(source, /aria-labelledby="back-to-top-label"/);
  assert.match(source, /data-lang="id"/);
  assert.match(source, /data-lang="en"/);
});

test('link checker reads base from env and scans metadata and feeds', () => {
  const source = read('scripts/check-links.mjs');
  assert.match(source, /process\.env\.SITE_BASE/);
  assert.match(source, /content\)="/);
  assert.match(source, /<link>/);
});
