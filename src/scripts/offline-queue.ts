import { currentPersona } from '../lib/core/persona.mjs';
import { createStorage } from '../lib/core/storage.mjs';

const QUEUE_KEY = 'offlineQueue';

export function initOfflineQueue(): void {
  if (document.documentElement.dataset.offlineQueue === 'bound') return;
  document.documentElement.dataset.offlineQueue = 'bound';

  const storage = createStorage();
  const queued = ((storage.get(QUEUE_KEY) as Array<{ url: string; body: string }> | null) || []);

  async function flush(): Promise<void> {
    if (!navigator.onLine || !queued.length) return;
    while (queued.length) {
      const item = queued[0];
      try {
        await fetch(item.url, { method: 'POST', body: item.body, headers: { 'Content-Type': 'application/json' } });
        queued.shift();
      } catch {
        break;
      }
    }
    storage.set(QUEUE_KEY, queued);
  }

  document.querySelectorAll<HTMLFormElement>('form[data-contact-form]').forEach((form) => {
    if (form.dataset.offlineBound === 'true') return;
    form.dataset.offlineBound = 'true';
    form.addEventListener('submit', (event) => {
      if (navigator.onLine) return;
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      queued.push({ url: form.dataset.endpoint || '/', body: JSON.stringify({ ...data, persona: currentPersona() }) });
      storage.set(QUEUE_KEY, queued);
      form.reset();
    });
  });

  window.addEventListener('online', () => { void flush(); });
  void flush();
}
