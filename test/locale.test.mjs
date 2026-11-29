import assert from 'node:assert/strict';
import test from 'node:test';
import { applyLabels, bindOnce, currentLang, pick } from '../src/lib/locale.mjs';

test('pick returns the requested language', () => {
  assert.equal(pick('id', 'Beranda', 'Home'), 'Beranda');
  assert.equal(pick('en', 'Beranda', 'Home'), 'Home');
});

test('currentLang reads the document language', () => {
  globalThis.document = { documentElement: { dataset: { lang: 'en' } } };
  assert.equal(currentLang(), 'en');
  globalThis.document = { documentElement: { dataset: { lang: 'id' } } };
  assert.equal(currentLang(), 'id');
  delete globalThis.document;
});

function fakeElement(dataset, attributes = {}) {
  return {
    dataset,
    attributes,
    setAttribute(name, value) { this.attributes[name] = value; },
    getAttribute(name) { return this.attributes[name] ?? null; },
    hasAttribute(name) { return name in this.attributes; },
  };
}

test('applyLabels syncs lang, labels, placeholders, and button text', () => {
  const button = fakeElement({ labelId: 'Cari', labelEn: 'Search' }, { 'aria-label': 'Cari', title: 'Cari' });
  const input = fakeElement(
    { labelId: 'Cari', labelEn: 'Search', placeholderId: 'Cari', placeholderEn: 'Search' },
    { 'aria-label': 'Cari', 'data-placeholder-en': 'Search' },
  );
  const langLabel = fakeElement({}, {});
  langLabel.textContent = 'ID';
  let dispatched = null;
  globalThis.document = {
    documentElement: { dataset: { lang: 'en' }, setAttribute() {} },
    querySelectorAll: () => [button, input],
    querySelector: () => langLabel,
    dispatchEvent: (event) => { dispatched = event.detail; },
  };
  applyLabels();
  assert.equal(button.attributes['aria-label'], 'Search');
  assert.equal(button.attributes.title, 'Search');
  assert.equal(input.attributes.placeholder, 'Search');
  assert.equal(langLabel.textContent, 'EN');
  assert.equal(langLabel.attributes['aria-label'], 'Language: EN');
  assert.equal(langLabel.attributes.title, 'Language: EN');
  assert.deepEqual(dispatched, { lang: 'en' });
  delete globalThis.document;
});

test('bindOnce attaches a handler only once', () => {
  let calls = 0;
  const element = fakeElement({}, {});
  element.addEventListener = () => { calls += 1; };
  bindOnce(element, 'click', () => {}, 'testBound');
  bindOnce(element, 'click', () => {}, 'testBound');
  assert.equal(calls, 1);
});
