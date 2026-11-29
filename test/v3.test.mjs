import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('v3 files exist', () => {
  for (const file of [
    'src/components/T.astro',
    'src/lib/format.mjs',
    'scripts/scope-links.mjs',
    'scripts/audit-a11y.mjs',
    'scripts/content-status.mjs',
    'scripts/content-preview.mjs',
    'scripts/scaffold-interactive.mjs',
    'src/components/Button.astro',
    'src/components/Card.astro',
    'src/components/Chip.astro',
    'src/components/SectionHeader.astro',
    'src/components/Stat.astro',
    'src/components/DataTable.astro',
    'src/components/Dialog.astro',
  ]) {
    assert.equal(exists(file), true, `missing ${file}`);
  }
});

test('i18n dictionary has new keys in both languages', () => {
  const source = read('src/i18n/ui.ts');
  for (const key of ['imagination', 'withoutLimits', 'works', 'galleryShort', 'contactShort', 'returnTo']) {
    assert.ok(source.includes(`${key}:`), `missing key ${key}`);
  }
  assert.match(read('src/components/T.astro'), /ui\.id\[k\]/);
});

test('build time link scoping is wired', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.match(pkg.scripts.verify, /scope:links/);
  assert.match(read('scripts/scope-links.mjs'), /data-allow-persona/);
  assert.match(read('src/components/PersonaSwitch.astro'), /porto7:switch/);
});

test('search has kind filters and summary', () => {
  const source = read('src/pages/search.astro');
  assert.match(source, /search-filters/);
  assert.match(source, /activeKind/);
  assert.match(source, /search-summary/);
});

test('workspace has storage inspector', () => {
  const source = read('src/pages/workspace.astro');
  assert.match(source, /workspace-storage/);
  assert.match(source, /storage-table/);
  assert.match(source, /new Blob\(\[value\]\)/);
});

test('gallery has metadata and wheel zoom', () => {
  assert.match(read('src/types.ts'), /camera\?: string/);
  assert.match(read('src/scripts/gallery.ts'), /wheel/);
  assert.match(read('src/scripts/gallery.ts'), /item\.location/);
});

test('accessibility audit is wired', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.scripts['audit:a11y'], 'node scripts/audit-a11y.mjs');
  assert.match(read('scripts/audit-a11y.mjs'), /heading jumps/);
});

test('authoring v2 scripts are wired', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.scripts['content:status'], 'node scripts/content-status.mjs');
  assert.equal(pkg.scripts['content:preview'], 'node scripts/content-preview.mjs');
  assert.equal(pkg.scripts['scaffold:interactive'], 'node scripts/scaffold-interactive.mjs');
  assert.match(read('.gitignore'), /preview\//);
});

test('format helpers use Intl', () => {
  const source = read('src/lib/format.mjs');
  assert.match(source, /Intl\.DateTimeFormat/);
  assert.match(source, /Intl\.NumberFormat/);
});
