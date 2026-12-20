import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('v4 files exist', () => {
  for (const file of [
    'scripts/i18n-check.mjs',
    'src/components/InstallPrompt.astro',
    'src/components/ShareCard.astro',
  ]) {
    assert.equal(exists(file), true, `missing ${file}`);
  }
});

test('language comes from the URL and persists', () => {
  const layout = read('src/components/BaseLayout.astro');
  assert.match(layout, /data-url-lang/);
  assert.doesNotMatch(layout, /data-locale=/);
  assert.match(layout, /urlLang === 'en'/);
  const main = read('src/scripts/main.ts');
  assert.match(main, /window\.location\.assign\(path\.replace\(base, `\$\{base\}en\/`\)/);
  assert.match(read('src/lib/locale.mjs'), /lang === 'en' \? `\$\{base\}en\/\$\{rest\}/);
});

test('i18n checks are wired into verify', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.match(pkg.scripts.verify, /i18n:parity/);
  assert.equal(pkg.scripts['i18n:coverage'], 'node scripts/i18n-check.mjs');
});

test('theme presets are available', () => {
  const state = read('src/lib/state.mjs');
  for (const theme of ['sepia', 'midnight', 'contrast']) {
    assert.match(state, new RegExp(theme));
  }
  assert.match(read('src/styles/tokens.css'), /data-theme='midnight'/);
  assert.match(read('src/components/Preferences.astro'), /key: 'theme'/);
});

test('command palette has actions', () => {
  const source = read('src/components/CommandPalette.astro');
  for (const action of ['#theme-light', '#lang-en', '#persona-studio', '#copy-link', '#export']) {
    assert.ok(source.includes(action), `missing ${action}`);
  }
  assert.match(source, /function runAction/);
});

test('workspace has scratchpad and checklist', () => {
  const source = read('src/pages/workspace.astro');
  assert.match(source, /workspace-note/);
  assert.match(source, /checklist/);
});

test('analytics can export CSV', () => {
  assert.match(read('src/pages/analytics.astro'), /analytics-\$\{days/);
});

test('PWA install and share card are wired', () => {
  const layout = read('src/components/BaseLayout.astro');
  assert.match(layout, /InstallPrompt/);
  assert.match(layout, /ShareCard/);
  assert.match(read('src/components/ShareCard.astro'), /toDataURL/);
});

test('JSON-LD has knowsAbout', () => {
  assert.match(read('src/components/BaseLayout.astro'), /knowsAbout/);
});
