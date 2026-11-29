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

export function stats() {
  const views = read();
  const total = Object.values(views).reduce((sum, day) => sum + Object.values(day).reduce((a, b) => a + b, 0), 0);
  const pages = {};
  Object.values(views).forEach((day) => {
    Object.entries(day).forEach(([path, count]) => {
      pages[path] = (pages[path] || 0) + count;
    });
  });
  return { total, days: Object.keys(views).length, pages };
}
