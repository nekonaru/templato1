import { createStorage } from './core/storage.mjs';

function list(name) {
  const value = createStorage().get(name, []);
  return Array.isArray(value) ? value : [];
}

function toggle(name, id) {
  const storage = createStorage();
  const current = list(name);
  const index = current.indexOf(id);
  if (index >= 0) current.splice(index, 1);
  else current.push(id);
  storage.set(name, current);
  return index < 0;
}

export const favorites = {
  all: () => list('favorites'),
  has: (id) => list('favorites').includes(id),
  toggle: (id) => toggle('favorites', id),
};

export const readingList = {
  all: () => list('reading'),
  has: (id) => list('reading').includes(id),
  toggle: (id) => toggle('reading', id),
};

export const recents = {
  all: () => list('recents'),
  add(id) {
    const storage = createStorage();
    const current = list('recents').filter((item) => item !== id);
    current.unshift(id);
    storage.set('recents', current.slice(0, 12));
  },
};

export const guestbook = {
  all: () => list('guestbook'),
  add(entry) {
    const storage = createStorage();
    const current = list('guestbook');
    const item = { ...entry, at: new Date().toISOString() };
    current.unshift(item);
    storage.set('guestbook', current.slice(0, 50));
    return item;
  },
  remove(index) {
    const storage = createStorage();
    const current = list('guestbook');
    current.splice(index, 1);
    storage.set('guestbook', current);
  },
  clear: () => createStorage().set('guestbook', []),
};

export function exportState() {
  const storage = createStorage();
  return {
    version: 7,
    persona: storage.scope,
    favorites: favorites.all(),
    reading: readingList.all(),
    recents: recents.all(),
  };
}

export function importState(value) {
  if (!value || value.version !== 7 || value.persona !== createStorage().scope) return false;
  const storage = createStorage();
  storage.set('favorites', Array.isArray(value.favorites) ? value.favorites : []);
  storage.set('reading', Array.isArray(value.reading) ? value.reading : []);
  storage.set('recents', Array.isArray(value.recents) ? value.recents : []);
  return true;
}
