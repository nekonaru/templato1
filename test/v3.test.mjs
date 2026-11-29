import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { exportState, favorites, guestbook, importState, readingList, recents } from '../src/lib/user.mjs';

class MemoryStorage {
  constructor() { this.data = new Map(); }
  getItem(key) { return this.data.has(key) ? this.data.get(key) : null; }
  setItem(key, value) { this.data.set(key, String(value)); }
  removeItem(key) { this.data.delete(key); }
  clear() { this.data.clear(); }
}
globalThis.localStorage = new MemoryStorage();

const root = path.resolve(import.meta.dirname, '..');
const exists = (relative) => fs.existsSync(path.join(root, relative));

test('v3 pages and systems exist', () => {
  for (const file of [
    'src/pages/collection.astro',
    'src/pages/guestbook.astro',
    'src/pages/cv.astro',
    'src/pages/lab.astro',
    'src/components/FavoriteButton.astro',
    'src/components/ShareButton.astro',
    'src/components/ReadingProgress.astro',
    'src/components/SkillRadar.astro',
    'src/components/ShortcutHelp.astro',
    'src/data/albums.ts',
    'src/lib/state.mjs',
    'src/lib/user.mjs',
    'public/manifest.webmanifest',
    'public/sw.js',
    'public/offline.html',
    'public/llms.txt',
  ]) {
    assert.equal(exists(file), true, `missing ${file}`);
  }
});

test('user collection helpers default to empty', () => {
  assert.deepEqual(favorites.all(), []);
  assert.deepEqual(readingList.all(), []);
  assert.deepEqual(recents.all(), []);
  assert.deepEqual(guestbook.all(), []);
  assert.equal(exportState().version, 7);
});

test('collection toggles add and remove items', () => {
  assert.equal(favorites.toggle('photo-01'), true);
  assert.equal(favorites.has('photo-01'), true);
  assert.equal(favorites.toggle('photo-01'), false);
  assert.equal(favorites.has('photo-01'), false);

  assert.equal(readingList.toggle('note-01'), true);
  assert.equal(readingList.toggle('note-01'), false);

  recents.add('project-01');
  recents.add('project-01');
  assert.deepEqual(recents.all(), ['project-01']);
  for (let i = 0; i < 15; i += 1) recents.add(`photo-${i}`);
  assert.equal(recents.all().length, 12);
});

test('guestbook stores and removes entries', () => {
  guestbook.clear();
  guestbook.add({ name: 'Tester', message: 'Halo' });
  assert.equal(guestbook.all().length, 1);
  guestbook.remove(0);
  assert.equal(guestbook.all().length, 0);
});

test('state can be exported and imported', () => {
  localStorage.clear();
  favorites.toggle('photo-02');
  const snapshot = exportState();
  localStorage.clear();
  assert.equal(importState(snapshot), true);
  assert.deepEqual(favorites.all(), ['photo-02']);
  assert.equal(importState({ version: '1' }), false);
});

test('view transitions and service worker are wired', () => {
  const css = fs.readFileSync(path.join(root, 'src/styles/global.css'), 'utf8');
  assert.match(css, /@view-transition/);
  const layout = fs.readFileSync(path.join(root, 'src/components/BaseLayout.astro'), 'utf8');
  assert.match(layout, /manifest\.webmanifest/);
  assert.match(layout, /serviceWorker\.register/);
});
