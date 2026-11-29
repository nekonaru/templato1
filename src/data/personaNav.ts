import type { UiKey } from '~/i18n/ui';

const base = import.meta.env.BASE_URL;

export interface NavEntry { key: UiKey; href: string }

export const personaNav: Record<'professional' | 'creative' | 'studio', NavEntry[]> = {
  professional: [
    { key: 'home', href: `${base}` },
    { key: 'about', href: `${base}about/` },
    { key: 'education', href: `${base}education/` },
    { key: 'skills', href: `${base}skills/` },
    { key: 'projects', href: `${base}projects/` },
    { key: 'cv', href: `${base}cv/` },
    { key: 'contact', href: `${base}contact/` },
    { key: 'workspace', href: `${base}workspace/` },
    { key: 'personas', href: `${base}personas/` },
  ],
  creative: [
    { key: 'home', href: `${base}creative/` },
    { key: 'karya', href: `${base}creative/karya/` },
    { key: 'gallery', href: `${base}creative/gallery/` },
    { key: 'episodes', href: `${base}creative/episodes/` },
    { key: 'videos', href: `${base}creative/videos/` },
    { key: 'manifesto', href: `${base}manifesto/` },
    { key: 'notes', href: `${base}notes/` },
    { key: 'workspace', href: `${base}workspace/` },
    { key: 'personas', href: `${base}personas/` },
  ],
  studio: [
    { key: 'home', href: `${base}studio/` },
    { key: 'services', href: `${base}studio/services/` },
    { key: 'projects', href: `${base}studio/projects/` },
    { key: 'updates', href: `${base}studio/updates/` },
    { key: 'analytics', href: `${base}analytics/` },
    { key: 'contact', href: `${base}contact/` },
    { key: 'workspace', href: `${base}workspace/` },
    { key: 'personas', href: `${base}personas/` },
  ],
};

export const personaLabel = {
  professional: { id: 'Profesional', en: 'Professional' },
  creative: { id: 'Kreatif', en: 'Creative' },
  studio: { id: 'Studio', en: 'Studio' },
};
