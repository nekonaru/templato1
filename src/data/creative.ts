import type { Arena, CreativeWork, Pillar } from '~/types';
import cover from '~/assets/placeholder-cover.jpg';

export const creativeArenas: Arena[] = [];
export const creativeWorks: CreativeWork[] = [];
export const pillars: Pillar[] = [];

export const featuredSeries = {
  image: cover,
  label: { id: 'Seri', en: 'Series' },
  title: { id: 'Judul seri', en: 'Series title' },
  description: { id: 'Deskripsi seri.', en: 'Series description.' },
  href: `${import.meta.env.BASE_URL}gallery/`,
};
