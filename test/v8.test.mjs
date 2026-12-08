import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('navigation prefetch is enabled', () => {
  assert.match(read('astro.config.mjs'), /prefetchAll: true/);
  assert.match(read('astro.config.mjs'), /defaultStrategy: 'hover'/);
});

test('hero title view transition is wired', () => {
  assert.match(read('src/styles/global.css'), /view-transition-name: hero-title/);
  for (const page of ['src/pages/index.astro', 'src/pages/creative/index.astro', 'src/pages/studio/index.astro']) {
    assert.match(read(page), /hero-title/, `${page} has no hero-title`);
  }
});

test('component lab exercises the shared primitives', () => {
  const lab = read('src/pages/lab.astro');
  for (const name of ['Button', 'Card', 'Chip', 'SectionHeader', 'Stat', 'DataTable', 'Dialog', 'EmptyState', 'CompareSlider', 'Markdown']) {
    assert.match(lab, new RegExp(`import ${name} from`), `lab does not use ${name}`);
  }
});

test('button primitive forwards extra attributes', () => {
  const source = read('src/components/Button.astro');
  assert.match(source, /\.\.\.rest/);
  assert.match(source, /commandfor\?: string/);
});

test('notes can render markdown sections', () => {
  assert.match(read('src/types.ts'), /markdown\?: string/);
  assert.match(read('src/pages/notes/[slug].astro'), /<Markdown content=\{note\.markdown\} \/>/);
});

test('lab no longer needs heading exemptions', () => {
  assert.doesNotMatch(read('scripts/audit-a11y.mjs'), /lab\\\/index/);
  assert.doesNotMatch(read('scripts/lighthouse-ci.mjs'), /lab\\\/index/);
  assert.doesNotMatch(read('scripts/design-lint.mjs'), /EXEMPT_H1/);
});
