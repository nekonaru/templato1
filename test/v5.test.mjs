import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { searchIndex } from '../src/data/searchIndex.ts';

const root = path.resolve(import.meta.dirname, '..');
const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('v5 pages and collections exist', () => {
  for (const file of [
    'src/data/searchIndex.ts',
    'src/content/episodes.json',
    'src/content/videos.json',
    'src/content/series.json',
    'src/content/updates.json',
    'src/content/nowArchive.json',
    'src/pages/search.astro',
    'src/pages/episodes.astro',
    'src/pages/videos.astro',
    'src/pages/series.astro',
    'src/pages/updates.astro',
    'src/pages/bio.astro',
    'src/components/SpeechButton.astro',
    'scripts/e2e-check.py',
  ]) {
    assert.equal(exists(file), true, `missing ${file}`);
  }
});

test('universal search index starts empty in the template', () => {
  assert.deepEqual(searchIndex, []);
});

test('serverless endpoints are present', () => {
  for (const name of ['contact', 'comments', 'newsletter', 'health']) {
    assert.equal(exists(`netlify/functions/${name}.mjs`), true, `missing ${name}`);
  }
  assert.match(read('netlify.toml'), /directory = "netlify\/functions"/);
});

test('preferences v5 tokens are declared', () => {
  const tokens = read('src/styles/tokens.css');
  assert.match(tokens, /data-density='compact'/);
  assert.match(tokens, /data-contrast='high'/);
  assert.match(tokens, /data-data='saver'/);
});
