import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('language is global so it survives persona switches', () => {
  const state = read('src/lib/state.mjs');
  assert.match(state, /LANG_KEY = 'porto7:lang'/);
  assert.match(state, /localStorage\?\.setItem\(LANG_KEY/);
  const layout = read('src/components/BaseLayout.astro');
  assert.match(layout, /localStorage\.getItem\('porto7:lang'\)/);
  assert.match(read('src/components/PersonaSwitch.astro'), /localized/);
});

test('persona shortcut 1 is not skipped by falsy empty route', () => {
  const source = read('src/scripts/main.ts');
  assert.match(source, /hasOwnProperty\.call\(personaRoutes, event\.key\)/);
  assert.doesNotMatch(source, /if \(personaRoutes\[event\.key\]\)/);
});

test('build is self contained and tolerant of real content', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.match(pkg.scripts.prebuild, /make-search-index/);
  assert.match(read('scripts/lib/arrays.mjs'), /textEntries/);
  assert.match(read('scripts/make-catalog.mjs'), /loadArray/);
  assert.match(read('scripts/make-search-index.mjs'), /loadArray/);
});

test('reading buttons are present on detail pages', () => {
  assert.ok(fs.existsSync(path.join(root, 'src/components/ReadingButton.astro')));
  assert.match(read('src/pages/notes/[slug].astro'), /ReadingButton/);
  assert.match(read('src/pages/projects/[slug].astro'), /ReadingButton/);
});
