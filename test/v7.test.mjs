import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { createStorage, migrateLegacyState } from '../src/lib/core/storage.mjs';
import { currentPersona, scopeHref } from '../src/lib/core/persona.mjs';

class MemoryStorage {
  constructor() {
    this.data = new Map();
  }
  getItem(key) {
    return this.data.has(key) ? this.data.get(key) : null;
  }
  setItem(key, value) {
    this.data.set(key, String(value));
  }
  removeItem(key) {
    this.data.delete(key);
  }
  clear() {
    this.data.clear();
  }
}
globalThis.localStorage = new MemoryStorage();

const root = path.resolve(import.meta.dirname, '..');
const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('v7 isolation modules exist', () => {
  for (const file of [
    'src/lib/core/persona.mjs',
    'src/lib/core/storage.mjs',
    'src/lib/user.mjs',
    'src/components/PersonaSwitch.astro',
    'src/pages/workspace.astro',
    'src/pages/personas.astro',
    'scripts/make-persona-og.mjs',
    'scripts/design-lint.mjs',
  ]) {
    assert.equal(exists(file), true, `missing ${file}`);
  }
});

test('storage is namespaced per persona', () => {
  localStorage.clear();
  const pro = createStorage('professional');
  const creative = createStorage('creative');
  const studio = createStorage('studio');

  pro.set('favorites', ['pro-a']);
  creative.set('favorites', ['creative-a']);

  assert.equal(pro.get('favorites')[0], 'pro-a');
  assert.equal(creative.get('favorites')[0], 'creative-a');
  assert.deepEqual(studio.get('favorites', []), []);
  assert.equal(pro.key('theme'), 'porto7:professional:theme');
  assert.equal(creative.key('theme'), 'porto7:creative:theme');
});

test('legacy state migrates once to the professional scope', () => {
  localStorage.clear();
  localStorage.setItem('porto:theme', 'dark');
  localStorage.setItem('porto3:favorites', '["legacy-1"]');

  migrateLegacyState();
  migrateLegacyState();

  assert.equal(createStorage('professional').get('theme'), 'dark');
  assert.equal(createStorage('professional').get('favorites')[0], 'legacy-1');
  assert.equal(createStorage('creative').get('theme', null), null);
  assert.equal(localStorage.getItem('porto7:migrated'), '1');
});

test('scopeHref prefixes internal links and keeps others intact', () => {
  const base = '/templato1/';
  assert.equal(scopeHref('/templato1/gallery/', 'creative', base), '/templato1/creative/gallery/');
  assert.equal(scopeHref('/templato1/creative/gallery/', 'creative', base), '/templato1/creative/gallery/');
  assert.equal(scopeHref('/templato1/gallery/', 'professional', base), '/templato1/gallery/');
  assert.equal(scopeHref('/templato1/og-professional.jpg', 'creative', base), '/templato1/og-professional.jpg');
  assert.equal(scopeHref('https://example.com/x', 'creative', base), 'https://example.com/x');
  assert.equal(scopeHref('#top', 'creative', base), '#top');
});

test('currentPersona falls back to professional without a document', () => {
  delete globalThis.document;
  assert.equal(currentPersona(), 'professional');
  globalThis.document = { documentElement: { dataset: { persona: 'studio' } } };
  assert.equal(currentPersona(), 'studio');
  delete globalThis.document;
});

test('link guard and persona switch are wired', () => {
  const main = read('src/scripts/main.ts');
  assert.match(main, /initLinkGuard/);
  assert.match(main, /scopeHref\(/);
  const layout = read('src/components/BaseLayout.astro');
  assert.match(layout, /PersonaSwitch/);
  const dialog = read('src/components/PersonaSwitch.astro');
  assert.match(dialog, /showModal/);
  assert.match(dialog, /data-allow-persona/);
});

test('workspace and comparison pages read scoped state', () => {
  const workspace = read('src/pages/workspace.astro');
  assert.match(workspace, /porto7:\$\{persona\}/);
  assert.match(workspace, /workspace-favorites/);
  const personas = read('src/pages/personas.astro');
  assert.match(personas, /data-allow-persona/);
});

test('design lint exempts only the offline fallback', () => {
  const lint = read('scripts/design-lint.mjs');
  assert.match(lint, /EXEMPT_SEO/);
  assert.match(lint, /offline\\\.html/);
});

test('persona OG generator covers all three personas', () => {
  const script = read('scripts/make-persona-og.mjs');
  for (const persona of ['professional', 'creative', 'studio']) {
    assert.match(script, new RegExp(persona));
  }
});
