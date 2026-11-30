export function currentLang() {
  return globalThis.document?.documentElement?.dataset?.lang === 'en' ? 'en' : 'id';
}

export function pick(lang, id, en) {
  return lang === 'en' ? en : id;
}

export function localizeLinks() {
  const doc = globalThis.document;
  if (!doc?.location) return;
  const base = doc.querySelector('meta[name="site-base"]')?.content || '/templato1/';
  const lang = currentLang();
  doc.querySelectorAll('a[href^="/"]').forEach((anchor) => {
    if (anchor.hasAttribute('data-allow-persona')) return;
    const href = anchor.getAttribute('href') || '';
    if (!href.startsWith(base)) return;
    const rest = href.startsWith(`${base}en/`) ? href.slice(base.length + 3) : href.slice(base.length);
    if (!rest || rest.startsWith('_') || /\.[a-z]+$/i.test(rest)) return;
    const next = lang === 'en' ? `${base}en/${rest}` : `${base}${rest}`;
    if (next !== href) anchor.setAttribute('href', next);
  });
}

export function applyLabels() {
  const doc = globalThis.document;
  if (!doc) return 'id';
  const lang = currentLang();
  doc.documentElement.setAttribute('lang', lang);
  localizeLinks();

  doc.querySelectorAll('[data-label-en]').forEach((element) => {
    const id = element.dataset.labelId || element.getAttribute('aria-label') || '';
    const value = pick(lang, id, element.dataset.labelEn || '');
    if (element.hasAttribute('aria-label')) element.setAttribute('aria-label', value);
    if (element.hasAttribute('title')) element.setAttribute('title', value);
    if (element.hasAttribute('data-placeholder-en')) {
      element.setAttribute('placeholder', pick(lang, element.dataset.placeholderId || '', element.dataset.placeholderEn || ''));
    }
  });

  doc.querySelectorAll('[data-text-en]').forEach((element) => {
    element.textContent = pick(lang, element.dataset.textId || '', element.dataset.textEn || '');
  });

  const langText = lang.toUpperCase();
  const langSpan = doc.querySelector('#lang-toggle span');
  if (langSpan) langSpan.textContent = langText;
  const langButton = doc.querySelector('#lang-toggle');
  if (langButton) {
    const label = `Language: ${langText}`;
    langButton.setAttribute('aria-label', label);
    langButton.setAttribute('title', label);
  }

  doc.dispatchEvent(new CustomEvent('porto:langchange', { detail: { lang } }));
  return lang;
}

export function bindOnce(element, event, handler, key) {
  if (!element || element.dataset[key] === 'bound') return;
  element.dataset[key] = 'bound';
  element.addEventListener(event, handler);
}

export function bindDocument(event, handler, key) {
  const doc = globalThis.document;
  if (!doc) return;
  if (doc.documentElement.dataset[key] === 'bound') return;
  doc.documentElement.dataset[key] = 'bound';
  doc.addEventListener(event, handler);
}
