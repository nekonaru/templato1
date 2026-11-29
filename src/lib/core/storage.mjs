import { currentPersona, PERSONAS } from './persona.mjs';

const LEGACY = {
  theme: 'porto:theme',
  lang: 'porto:lang',
  fontScale: 'porto:fontScale',
  motion: 'porto:motion',
  focus: 'porto:focus',
  sound: 'porto:sound',
  season: 'porto:season',
  favorites: 'porto3:favorites',
  reading: 'porto3:reading',
  recents: 'porto3:recents',
  guestbook: 'porto3:guestbook',
  consent: 'porto3:analytics',
};

export function createStorage(persona = currentPersona()) {
  const scope = PERSONAS.includes(persona) ? persona : 'professional';
  const key = (name) => `porto7:${scope}:${name}`;

  function get(name, fallback = null) {
    try {
      const raw = globalThis.localStorage?.getItem(key(name));
      return raw === null || raw === undefined ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function set(name, value) {
    try {
      globalThis.localStorage?.setItem(key(name), JSON.stringify(value));
    } catch {
      /* storage is optional */
    }
  }

  function remove(name) {
    try {
      globalThis.localStorage?.removeItem(key(name));
    } catch {
      /* storage is optional */
    }
  }

  function clear() {
    try {
      Object.keys(globalThis.localStorage || {}).forEach((name) => {
        if (name.startsWith(`porto7:${scope}:`)) globalThis.localStorage.removeItem(name);
      });
    } catch {
      /* storage is optional */
    }
  }

  return { key, get, set, remove, clear, scope };
}

export function migrateLegacyState() {
  const flag = 'porto7:migrated';
  try {
    if (globalThis.localStorage?.getItem(flag)) return;
    const professional = createStorage('professional');
    Object.entries(LEGACY).forEach(([name, legacyKey]) => {
      const raw = globalThis.localStorage?.getItem(legacyKey);
      if (raw === null) return;
      let value = raw;
      try {
        value = JSON.parse(raw);
      } catch {
        /* legacy values were often plain strings */
      }
      professional.set(name, value);
    });
    globalThis.localStorage?.setItem(flag, '1');
  } catch {
    /* migration is best effort */
  }
}
