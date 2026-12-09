import { currentLang, pick } from '../lib/locale.mjs';
import { showToast } from '../lib/toast.mjs';
import { favorites, guestbook, importState, readingList, recents } from '../lib/user.mjs';
import { migrateLegacyState } from '../lib/core/storage.mjs';
import { catalog } from '~/data/catalog';
import { trackView } from '../lib/analytics.mjs';

function applyUserLabels(): void {
  const lang = currentLang();
  document.querySelectorAll<HTMLElement>('[data-user-label]').forEach((node) => {
    const key = node.dataset.userLabel || '';
    const values: Record<string, { id: string; en: string }> = {
      favorite: { id: 'Simpan', en: 'Save' },
      saved: { id: 'Tersimpan', en: 'Saved' },
      read: { id: 'Baca nanti', en: 'Read later' },
      reading: { id: 'Dalam daftar baca', en: 'In reading list' },
      share: { id: 'Bagikan', en: 'Share' },
      copied: { id: 'Tautan tersalin', en: 'Link copied' },
      empty: { id: 'Belum ada koleksi. Simpan proyek, foto, atau artikel favoritmu.', en: 'No collection yet. Save a project, photo, or article.' },
    };
    const value = values[key];
    if (value) node.textContent = pick(lang, value.id, value.en);
  });
  document.querySelectorAll<HTMLButtonElement>('[data-favorite]').forEach((button) => {
    const active = favorites.has(button.dataset.favorite || '');
    button.setAttribute('aria-label', active ? pick(lang, 'Tersimpan', 'Saved') : pick(lang, 'Simpan', 'Save'));
  });
}

function initFavorites(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-favorite]').forEach((button) => {
    if (button.dataset.favoriteBound === 'bound') return;
    button.dataset.favoriteBound = 'bound';
    const id = button.dataset.favorite || '';
    const sync = () => {
      const active = favorites.has(id);
      button.setAttribute('aria-pressed', String(active));
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-label', active
        ? pick(currentLang(), 'Tersimpan', 'Saved')
        : pick(currentLang(), 'Simpan', 'Save'));
      const text = button.querySelector<HTMLElement>('[data-user-label]');
      if (text) text.dataset.userLabel = active ? 'saved' : 'favorite';
    };
    sync();
    button.addEventListener('click', () => {
      const added = favorites.toggle(id);
      sync();
      applyUserLabels();
      showToast(added ? pick(currentLang(), 'Disimpan ke koleksi', 'Saved to collection') : pick(currentLang(), 'Dihapus dari koleksi', 'Removed from collection'));
    });
  });
}

function initReading(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-reading]').forEach((button) => {
    if (button.dataset.readingBound === 'bound') return;
    button.dataset.readingBound = 'bound';
    const id = button.dataset.reading || '';
    const sync = () => {
      const active = readingList.has(id);
      button.setAttribute('aria-pressed', String(active));
      button.classList.toggle('is-active', active);
      const text = button.querySelector<HTMLElement>('[data-user-label]');
      if (text) text.dataset.userLabel = active ? 'reading' : 'read';
    };
    sync();
    button.addEventListener('click', () => {
      const added = readingList.toggle(id);
      sync();
      applyUserLabels();
      showToast(added ? pick(currentLang(), 'Masuk daftar baca', 'Added to reading list') : pick(currentLang(), 'Keluar daftar baca', 'Removed from reading list'));
    });
  });
}

function initShare(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-share]').forEach((button) => {
    if (button.dataset.shareBound === 'bound') return;
    button.dataset.shareBound = 'bound';
    button.addEventListener('click', async () => {
      const href = window.location.href;
      try {
        if (navigator.share) await navigator.share({ title: document.title, url: href });
        else {
          await navigator.clipboard.writeText(href);
          showToast(pick(currentLang(), 'Tautan tersalin', 'Link copied'));
        }
      } catch {
        showToast(pick(currentLang(), 'Tautan tersalin', 'Link copied'));
      }
    });
  });
}

function initArticleProgress(): void {
  const article = document.querySelector<HTMLElement>('[data-article]');
  const bar = document.querySelector<HTMLElement>('.reading-progress');
  if (!article || !bar) return;
  const update = () => {
    const start = article.offsetTop;
    const end = start + article.offsetHeight - window.innerHeight;
    const ratio = end > start ? Math.min(1, Math.max(0, (window.scrollY - start) / (end - start))) : 1;
    bar.style.setProperty('--progress', String(ratio));
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initRecents(): void {
  const id = document.body.dataset.recentId || document.querySelector<HTMLElement>('[data-recent-id]')?.dataset.recentId;
  if (id) recents.add(id);
}

function renderList(target: HTMLElement, ids: string[]): void {
  target.replaceChildren();
  if (!ids.length) {
    const empty = document.createElement('p');
    empty.className = 'text-muted';
    empty.dataset.userLabel = 'empty';
    target.append(empty);
    applyUserLabels();
    return;
  }
  ids.forEach((id) => {
    const item = catalog.find((entry) => entry.id === id);
    if (!item) return;
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = item.href;
    link.textContent = item.title;
    const kind = document.createElement('span');
    kind.className = 'mono';
    kind.textContent = item.kind;
    li.append(link, kind);
    target.append(li);
  });
}

function initCollection(): void {
  const root = document.getElementById('collection-root');
  if (!root || root.dataset.collectionBound === 'bound') return;
  root.dataset.collectionBound = 'bound';

  const sections: Array<{ selector: string; ids: string[] }> = [
    { selector: '[data-collection="favorites"]', ids: favorites.all() },
    { selector: '[data-collection="reading"]', ids: readingList.all() },
    { selector: '[data-collection="recents"]', ids: recents.all() },
  ];
  sections.forEach((section) => {
    const target = root.querySelector<HTMLElement>(section.selector);
    if (target) renderList(target, section.ids);
  });

  const data = document.getElementById('collection-data');
  if (data) {
    data.textContent = JSON.stringify({ favorites: favorites.all(), reading: readingList.all(), recents: recents.all() });
  }

  const importButton = document.getElementById('collection-import');
  if (importButton) {
    importButton.addEventListener('click', () => {
      const input = document.getElementById('collection-file') as HTMLInputElement | null;
      const file = input?.files?.[0];
      if (!file) return;
      file.text().then((text) => {
        try {
          const value = JSON.parse(text);
          if (!importState(value)) throw new Error('version');
          location.reload();
        } catch {
          showToast(pick(currentLang(), 'Berkas tidak valid', 'Invalid file'));
        }
      }).catch(() => showToast(pick(currentLang(), 'Berkas tidak valid', 'Invalid file')));
    });
  }
}

function initGuestbook(): void {
  const form = document.getElementById('guestbook-form') as HTMLFormElement | null;
  const list = document.getElementById('guestbook-list');
  if (!form || !list) return;

  const render = () => {
    list.replaceChildren();
    (guestbook.all() as Array<{ name?: string; message?: string; at?: string; hidden?: boolean }>)
      .map((entry, index: number) => ({ entry, index }))
      .filter(({ entry }) => !entry.hidden)
      .forEach(({ entry, index }) => {
      const item = document.createElement('li');
      const text = document.createElement('p');
      text.textContent = String(entry.message || '');
      const meta = document.createElement('span');
      meta.className = 'mono';
      meta.textContent = `${entry.name || 'Anonim'} / ${new Date(String(entry.at)).toLocaleDateString()}`;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'text-button';
      remove.textContent = pick(currentLang(), 'Hapus', 'Remove');
      remove.addEventListener('click', () => {
        guestbook.remove(index);
        render();
      });
      item.append(text, meta, remove);
      list.append(item);
    });
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').slice(0, 60);
    const message = String(data.get('message') || '').slice(0, 500);
    if (!message.trim()) return;
    guestbook.add({ name, message });
    form.reset();
    render();
    showToast(pick(currentLang(), 'Pesan tersimpan di browser ini', 'Message saved in this browser'));
  });

  const clear = document.getElementById('guestbook-clear');
  if (clear) clear.addEventListener('click', () => { guestbook.clear(); render(); });
  render();
}

function initHelp(): void {
  const dialog = document.getElementById('shortcut-help') as HTMLDialogElement | null;
  if (!dialog) return;
  document.addEventListener('keydown', (event) => {
    if (event.key === '?' && !dialog.open) {
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
      dialog.showModal();
    }
  });
  document.getElementById('help-close')?.addEventListener('click', () => dialog.close());
}

export function initUser(): void {
  migrateLegacyState();
  trackView(window.location.pathname);
  applyUserLabels();
  document.addEventListener('astro:page-load', applyUserLabels);
  document.addEventListener('porto:langchange', applyUserLabels);
  initFavorites();
  initReading();
  initShare();
  initArticleProgress();
  initRecents();
  initCollection();
  initGuestbook();
  initHelp();
}
