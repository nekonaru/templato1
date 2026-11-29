import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { searchIndex } from '../src/data/searchIndex.ts';

const root = path.resolve(import.meta.dirname, '..');
const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('persona routes exist', () => {
  for (const file of [
    'src/pages/index.astro',
    'src/pages/creative/index.astro',
    'src/pages/studio/index.astro',
    'src/pages/creative/karya.astro',
    'src/pages/creative/gallery.astro',
    'src/pages/studio/services.astro',
    'src/pages/studio/projects/index.astro',
    'src/data/personaNav.ts',
    'scripts/make-persona-pages.mjs',
  ]) {
    assert.equal(exists(file), true, `missing ${file}`);
  }
});

test('persona navigation is distinct', () => {
  const nav = read('src/data/personaNav.ts');
  assert.match(nav, /professional:/);
  assert.match(nav, /creative:/);
  assert.match(nav, /studio:/);
  const header = read('src/components/Header.astro');
  assert.match(header, /personaNav\[persona\]/);
});

test('persona design tokens are distinct', () => {
  const tokens = read('src/styles/tokens.css');
  assert.match(tokens, /\[data-persona='creative'\]/);
  assert.match(tokens, /\[data-persona='studio'\]/);
  assert.match(tokens, /Instrument Serif/);
});

test('search index starts empty in the template', () => {
  assert.deepEqual(searchIndex, []);
});

test('persona shortcuts are documented', () => {
  const help = read('src/components/ShortcutHelp.astro');
  assert.match(help, /1 \/ 2 \/ 3/);
  const main = read('src/scripts/main.ts');
  assert.match(main, /personaRoutes/);
});
