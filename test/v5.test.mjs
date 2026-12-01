import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('v5 files exist', () => {
  for (const file of [
    'src/lib/markdown.mjs',
    'src/components/Markdown.astro',
    'src/components/CompareSlider.astro',
    'src/components/TodoList.astro',
    'src/components/HabitTracker.astro',
    'src/components/QuickLinks.astro',
    'src/components/SnippetLibrary.astro',
    'src/components/FocusTimer.astro',
    'src/components/NoteTemplates.astro',
    'src/components/Breadcrumbs.astro',
    'src/components/CodeCopy.astro',
    'src/components/PageShare.astro',
    'src/components/ContextQR.astro',
    'src/components/EmbedGenerator.astro',
    'src/components/Hreflang.astro',
    'scripts/lighthouse-ci.mjs',
    'scripts/check-external-links.mjs',
    'scripts/perf-budget.mjs',
    'scripts/check-images.mjs',
    'scripts/i18n-live.mjs',
    'examples/note-markdown.md',
  ]) {
    assert.equal(exists(file), true, `missing ${file}`);
  }
});

test('markdown renderer builds heading ids and code blocks', async () => {
  const { renderMarkdown, parseFrontmatter } = await import('../src/lib/markdown.mjs');
  const source = '---\ntitle: Sample\n---\n\n# Hello World\n\n- one\n\n```js\nconst a = 1;\n```';
  const parsed = parseFrontmatter(source);
  assert.equal(parsed.data.title, 'Sample');
  const result = renderMarkdown(parsed.body);
  assert.match(result.html, /<h1 id="hello-world">/);
  assert.match(result.html, /<ul><li>one<\/li><\/ul>/);
  assert.match(result.html, /<pre><code>/);
  assert.equal(result.headings[0].id, 'hello-world');
});

test('personalization settings are stored per persona', () => {
  assert.match(read('src/scripts/main.ts'), /createStorage\(\)\.set\('accent'/);
  assert.match(read('src/scripts/main.ts'), /createStorage\(\)\.set\('fontPair'/);
  assert.match(read('src/components/BaseLayout.astro'), /root\.dataset\.readingMode/);
  assert.match(read('src/styles/tokens.css'), /data-font-pair='editorial'/);
  assert.match(read('src/styles/global.css'), /data-reading-mode='true'/);
});

test('offline queue is wired', () => {
  assert.match(read('src/scripts/main.ts'), /initOfflineQueue/);
  assert.match(read('src/scripts/offline-queue.ts'), /offlineQueue/);
  assert.match(read('public/sw.js'), /porto-v5/);
});

test('sharing components are in the layout', () => {
  const layout = read('src/components/BaseLayout.astro');
  for (const name of ['Hreflang', 'Breadcrumbs', 'CodeCopy', 'PageShare', 'ContextQR', 'EmbedGenerator']) {
    assert.ok(layout.includes(name), `missing ${name}`);
  }
});

test('workspace productivity components are integrated', () => {
  const source = read('src/pages/workspace.astro');
  for (const name of ['TodoList', 'HabitTracker', 'QuickLinks', 'SnippetLibrary', 'FocusTimer', 'NoteTemplates']) {
    assert.ok(source.includes(name), `missing ${name}`);
  }
});

test('dev tooling scripts are wired', () => {
  const pkg = JSON.parse(read('package.json'));
  for (const [key, value] of Object.entries({
    'audit:lighthouse': 'node scripts/lighthouse-ci.mjs',
    'audit:links-external': 'node scripts/check-external-links.mjs',
    'audit:perf': 'node scripts/perf-budget.mjs',
    'audit:images': 'node scripts/check-images.mjs',
    'audit:i18n-live': 'node scripts/i18n-live.mjs',
  })) {
    assert.equal(pkg.scripts[key], value);
  }
});

test('build regenerates derived files', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.match(pkg.scripts.prebuild, /make-search-index/);
  assert.match(pkg.scripts.prebuild, /make-persona-pages/);
  assert.match(pkg.scripts.prebuild, /make-en-pages/);
});

test('content generators tolerate alias imports', async () => {
  const { loadArray } = await import('../scripts/lib/arrays.mjs');
  const items = await loadArray('projects.ts', 'projects');
  assert.ok(Array.isArray(items));
});

test('reading buttons exist on detail pages', () => {
  assert.ok(exists('src/components/ReadingButton.astro'));
  assert.match(read('src/pages/notes/[slug].astro'), /ReadingButton/);
  assert.match(read('src/pages/projects/[slug].astro'), /ReadingButton/);
});

test('print and reduced data styles exist', () => {
  const css = read('src/styles/global.css');
  assert.match(css, /@media print/);
  assert.match(css, /data-data='saver'/);
});
