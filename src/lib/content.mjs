/**
 * @param {{ draft?: boolean, publishAt?: string }} item
 * @param {Date} [now]
 */
export function isPublished(item, now = new Date()) {
  if (!item || item.draft) return false;
  if (!item.publishAt) return true;
  const date = new Date(item.publishAt);
  if (Number.isNaN(date.getTime())) return true;
  return date <= now;
}

/**
 * @template {{ draft?: boolean, publishAt?: string }} T
 * @param {T[]} items
 * @param {Date} [now]
 * @returns {T[]}
 */
export function published(items, now = new Date()) {
  return (items || []).filter((item) => isPublished(item, now));
}

/**
 * @param {Array<{ tags?: string[] }>} items
 * @returns {Array<{ tag: string, count: number }>}
 */
export function collectTags(items) {
  const counts = new Map();
  for (const item of items || []) {
    for (const tag of item.tags || []) {
      const key = String(tag).trim().toLowerCase();
      if (!key) continue;
      counts.set(key, (counts.get(key) || 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/**
 * @template {{ slug?: string, id?: string, tags?: string[], category?: string }} T
 * @param {{ slug?: string, id?: string, tags?: string[], category?: string }} current
 * @param {T[]} items
 * @param {number} [limit]
 * @returns {T[]}
 */
export function related(current, items, limit = 3) {
  const tags = new Set(current?.tags || []);
  return (items || [])
    .filter((item) => {
      if (!item) return false;
      if (item.slug && item.slug === current?.slug) return false;
      if (item.id && item.id === current?.id) return false;
      return true;
    })
    .map((item) => {
      const shared = (item.tags || []).filter((tag) => tags.has(tag)).length;
      const sameCategory = item.category && item.category === current?.category ? 1 : 0;
      return { item, score: shared * 2 + sameCategory };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item);
}

/**
 * @template {{ slug: string, date: string }} T
 * @param {T[]} notes
 * @param {string} slug
 * @returns {{ previous: T | null, next: T | null }}
 */
export function readingNeighbors(notes, slug) {
  const list = [...(notes || [])].sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const index = list.findIndex((note) => note.slug === slug);
  if (index < 0) return { previous: null, next: null };
  return { previous: list[index - 1] || null, next: list[index + 1] || null };
}

/**
 * @param {string} base
 * @param {string} tag
 */
export function tagHref(base, tag) {
  return `${base}tags/${encodeURIComponent(String(tag).toLowerCase())}/`;
}
