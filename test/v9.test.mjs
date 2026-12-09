import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { collectTags, isPublished, published, readingNeighbors, related, tagHref } from '../src/lib/content.mjs';
import { renderMarkdown } from '../src/lib/markdown.mjs';

const root = path.resolve(import.meta.dirname, '..');
const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('drafts and scheduled entries are hidden', () => {
  const now = new Date('2026-06-01');
  assert.equal(isPublished({}, now), true);
  assert.equal(isPublished({ draft: true }, now), false);
  assert.equal(isPublished({ publishAt: '2026-05-01' }, now), true);
  assert.equal(isPublished({ publishAt: '2026-07-01' }, now), false);
  assert.equal(published([{ slug: 'a' }, { slug: 'b', draft: true }], now).length, 1);
});

test('tags are collected and sorted', () => {
  const tags = collectTags([{ tags: ['web', 'design'] }, { tags: ['web'] }]);
  assert.deepEqual(tags, [{ tag: 'web', count: 2 }, { tag: 'design', count: 1 }]);
  assert.equal(tagHref('/templato1/', 'Web'), '/templato1/tags/web/');
});

test('related items prefer shared tags', () => {
  const current = { slug: 'a', tags: ['x'], category: 'web' };
  const items = [
    { slug: 'b', tags: ['x'] },
    { slug: 'c', tags: [] },
    { slug: 'd', tags: ['x', 'y'], category: 'web' },
  ];
  assert.deepEqual(related(current, items).map((item) => item.slug), ['d', 'b']);
});

test('reading neighbors follow date order', () => {
  const notes = [{ slug: 'b', date: '2026-02-01' }, { slug: 'a', date: '2026-01-01' }, { slug: 'c', date: '2026-03-01' }];
  assert.equal(readingNeighbors(notes, 'b').previous.slug, 'a');
  assert.equal(readingNeighbors(notes, 'b').next.slug, 'c');
  assert.equal(readingNeighbors(notes, 'zzz').next, null);
});

test('markdown renders tables, callouts, footnotes, tasks, and highlighting', () => {
  const source = [
    '| A | B |',
    '|---|---|',
    '| 1 | 2 |',
    '',
    '> [!NOTE]',
    '> Hello',
    '',
    'Text with a footnote[^1].',
    '',
    '[^1]: The note',
    '',
    '- [x] done',
    '- [ ] open',
    '',
    '```js',
    'const value = 1;',
    '```',
  ].join('\n');
  const { html } = renderMarkdown(source);
  assert.match(html, /<table>/);
  assert.match(html, /callout-note/);
  assert.match(html, /footnotes/);
  assert.match(html, /type="checkbox"/);
  assert.match(html, /hl-keyword/);
});

test('v6 feature files exist', () => {
  for (const file of [
    'src/pages/tags/index.astro',
    'src/pages/tags/[tag].astro',
    'src/pages/rss/[tag].xml.ts',
    'src/components/ReadingPosition.astro',
    'src/components/TocSpy.astro',
    'src/components/PhotoMap.astro',
    'src/components/MoodJournal.astro',
    'src/components/FocusStats.astro',
    'src/components/ShortcutEditor.astro',
    'src/components/ThemeEditor.astro',
    'scripts/split-sitemap.mjs',
    'scripts/audit-meta.mjs',
  ]) {
    assert.equal(exists(file), true, `missing ${file}`);
  }
});

test('v6 integrations are wired', () => {
  assert.match(read('src/pages/workspace.astro'), /MoodJournal/);
  assert.match(read('src/pages/workspace.astro'), /ThemeEditor/);
  assert.match(read('src/pages/workspace.astro'), /workspace-transfer/);
  assert.match(read('src/pages/workspace.astro'), /workspace-guestbook/);
  assert.match(read('src/components/CommandPalette.astro'), /scopeMatch/);
  assert.match(read('src/components/GalleryGrid.astro'), /data-gallery-layout/);
  assert.match(read('src/pages/gallery.astro'), /PhotoMap/);
  assert.match(read('src/components/Lightbox.astro'), /lightbox-fullscreen/);
  assert.match(read('src/components/Slideshow.astro'), /slide-interval/);
  assert.match(read('src/scripts/main.ts'), /initServiceWorkerUpdate/);
  assert.match(read('src/lib/toast.mjs'), /queue/);
  assert.match(read('public/manifest.webmanifest'), /shortcuts/);
});

test('build pipeline splits the sitemap', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.match(pkg.scripts.postbuild, /split-sitemap/);
  assert.match(pkg.scripts.verify, /i18n:parity/);
});
