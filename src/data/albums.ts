export type Album = 'astro' | 'street' | 'nature' | 'portrait';

export function albumOf(_src: string, explicit?: Album): Album {
  return explicit || 'street';
}

export const albums: Array<{ key: Album | 'all'; id: string; en: string }> = [
  { key: 'all', id: 'Semua', en: 'All' },
  { key: 'astro', id: 'Astro', en: 'Astro' },
  { key: 'street', id: 'Jalanan', en: 'Street' },
  { key: 'nature', id: 'Alam', en: 'Nature' },
  { key: 'portrait', id: 'Potret', en: 'Portrait' },
];
