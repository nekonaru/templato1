import { createStorage } from './core/storage.mjs';

function read() {
  const value = createStorage().get('views', {});
  return value && typeof value === 'object' ? value : {};
}

export function trackView(path) {
  if (!path || typeof path !== 'string') return;
  const views = read();
  const today = new Date().toISOString().slice(0, 10);
  views[today] = views[today] || {};
  views[today][path] = (views[today][path] || 0) + 1;
  createStorage().set('views', views);
}

/**
 * @param {number} [days] 0 means all recorded days
 */
export function stats(days = 0) {
  const views = read();
  const cutoff = days > 0 ? new Date(Date.now() - days * 86400000).toISOString().slice(0, 10) : '';
  const entries = Object.entries(views).filter(([date]) => !cutoff || date >= cutoff);
  const total = entries.reduce((sum, [, day]) => sum + Object.values(day).reduce((a, b) => a + b, 0), 0);
  const pages = {};
  entries.forEach(([, day]) => {
    Object.entries(day).forEach(([path, count]) => {
      pages[path] = (pages[path] || 0) + count;
    });
  });
  return { total, days: entries.length, pages };
}
