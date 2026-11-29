import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('v2 files exist', () => {
  for (const file of [
    'src/components/EmptyState.astro',
    'src/personas/config.mjs',
    'src/styles/persona-tokens.css',
    'scripts/make-persona-config.mjs',
    'scripts/scaffold.mjs',
    'scripts/validate-content.mjs',
    'examples/project.md',
  ]) {
    assert.equal(exists(file), true, `missing ${file}`);
  }
});

test('persona config is the single source of truth', () => {
  const config = read('src/personas/config.mjs');
  for (const id of ['professional', 'creative', 'studio']) {
    assert.match(config, new RegExp(`${id}:`));
  }
  assert.match(read('src/data/personaNav.ts'), /personas\[id\]\.nav/);
  assert.match(read('src/components/PersonaSwitch.astro'), /personaSwitchOptions/);
  assert.match(read('src/components/Header.astro'), /personas\[persona\]\.brand/);
});

test('empty states cover content pages', () => {
  for (const file of [
    'src/pages/projects/index.astro',
    'src/pages/notes/index.astro',
    'src/components/GalleryGrid.astro',
    'src/pages/karya.astro',
    'src/pages/episodes.astro',
    'src/pages/videos.astro',
    'src/pages/services.astro',
    'src/pages/updates.astro',
    'src/pages/workspace.astro',
  ]) {
    assert.match(read(file), /EmptyState|workspace-status/, `${file} has no empty state`);
  }
});

test('command palette has keyboard navigation and per persona history', () => {
  const source = read('src/components/CommandPalette.astro');
  assert.match(source, /ArrowDown/);
  assert.match(source, /ArrowUp/);
  assert.match(source, /recentSearches/);
  assert.match(source, /createStorage/);
});

test('workspace exports, imports, and resets scoped data', () => {
  const source = read('src/pages/workspace.astro');
  assert.match(source, /workspace-export/);
  assert.match(source, /workspace-file/);
  assert.match(source, /workspace-reset/);
  assert.match(source, /porto7:\$\{persona\}:/);
});

test('analytics is stored per persona', () => {
  const source = read('src/lib/analytics.mjs');
  assert.match(source, /createStorage/);
  assert.doesNotMatch(source, /porto4:views/);
});

test('search and catalog generators use typed data', () => {
  for (const file of ['scripts/make-search-index.mjs', 'scripts/make-catalog.mjs']) {
    const source = read(file);
    assert.match(source, /await import\('\.\.\/src\/data\/projects\.ts'\)/);
  }
});

test('authoring scripts are wired', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.scripts.scaffold, 'node scripts/scaffold.mjs');
  assert.equal(pkg.scripts['validate:content'], 'node scripts/validate-content.mjs');
});
