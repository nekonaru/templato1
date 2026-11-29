import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { currentSeason, setFocus, setFontScale, setMotion, setPersona, setSeason, setSound } from '../src/lib/state.mjs';
import { stats, trackView } from '../src/lib/analytics.mjs';

class MemoryStorage {
  constructor() { this.data = new Map(); }
  getItem(key) { return this.data.has(key) ? this.data.get(key) : null; }
  setItem(key, value) { this.data.set(key, String(value)); }
  removeItem(key) { this.data.delete(key); }
  clear() { this.data.clear(); }
}
globalThis.localStorage = new MemoryStorage();

const root = path.resolve(import.meta.dirname, '..');
const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('v4 pages and content collections exist', () => {
  for (const file of [
    'src/content.config.ts',
    'src/content/caseStudies.json',
    'src/content/labNotes.json',
    'src/content/services.json',
    'src/content/testimonials.json',
    'src/content/now.json',
    'src/pages/now.astro',
    'src/pages/services.astro',
    'src/pages/stories.astro',
    'src/pages/wall.astro',
    'src/pages/share.astro',
    'src/pages/qr.astro',
    'src/pages/embed.astro',
    'src/pages/analytics.astro',
    'src/pages/lab-notes.astro',
    'src/components/Preferences.astro',
    'src/components/CanvasField.astro',
  ]) {
    assert.equal(exists(file), true, `missing ${file}`);
  }
});

test('studio persona and preferences are wired', () => {
  const types = read('src/types.ts');
  assert.match(types, /studio/);
  assert.match(read('src/styles/persona-tokens.css'), /data-persona='studio'/);
  const tokens = read('src/styles/tokens.css');
  assert.match(tokens, /data-season='morning'/);
  assert.match(tokens, /data-focus='true'/);
  const state = read('src/lib/state.mjs');
  assert.match(state, /setFontScale/);
  assert.match(state, /setMotion/);
});

test('PWA share target is configured', () => {
  const manifest = JSON.parse(read('public/manifest.webmanifest'));
  assert.equal(manifest.share_target.action, '/templato1/share/');
  assert.equal(manifest.share_target.params.url, 'url');
});

test('motion system is declared', () => {
  const css = read('src/styles/global.css');
  assert.match(css, /@view-transition/);
  assert.match(css, /animation-timeline: view\(\)/);
  assert.match(css, /view-transition-old\(hero-title\)/);
});

test('preference setters apply document attributes', () => {
  globalThis.document = {
    documentElement: {
      dataset: {
        theme: 'light', persona: 'professional', lang: 'id', season: 'auto',
        fontScale: 'normal', motion: 'full', focus: 'false', sound: 'false',
      },
    },
    querySelector: () => null,
    dispatchEvent: () => {},
  };

  setSeason('night');
  setFontScale('large');
  setMotion('reduced');
  setFocus(true);
  setSound(true);
  setPersona('studio');

  assert.equal(document.documentElement.dataset.season, 'night');
  assert.equal(document.documentElement.dataset.fontScale, 'large');
  assert.equal(document.documentElement.dataset.motion, 'reduced');
  assert.equal(document.documentElement.dataset.focus, 'true');
  assert.equal(document.documentElement.dataset.sound, 'true');
  assert.equal(document.documentElement.dataset.persona, 'studio');
  assert.equal(currentSeason(), 'night');
  delete globalThis.document;
});

test('local analytics tracks and aggregates views', () => {
  localStorage.clear();
  trackView('/templato1/');
  trackView('/templato1/');
  trackView('/templato1/gallery/');
  const result = stats();
  assert.equal(result.total, 3);
  assert.equal(result.days, 1);
  assert.equal(result.pages['/templato1/'], 2);
});
