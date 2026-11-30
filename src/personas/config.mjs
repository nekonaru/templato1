export const PERSONA_IDS = ['professional', 'creative', 'studio'];

const base = import.meta.env?.BASE_URL || '/templato1/';

export const personas = {
  professional: {
    id: 'professional',
    label: { id: 'Profesional', en: 'Professional' },
    brand: 'Porto',
    note: 'CV, skills, projects',
    home: `${base}`,
    defaultTheme: 'light',
    nav: [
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
    light: {
      '--font-display': "'Archivo Variable', sans-serif",
      '--radius': '2px',
      '--space-9': '7rem',
    },
    dark: {},
  },
  creative: {
    id: 'creative',
    label: { id: 'Kreatif', en: 'Creative' },
    brand: 'Creator',
    note: 'Gallery, works, audio, manifesto',
    home: `${base}creative/`,
    defaultTheme: 'dark',
    nav: [
      { key: 'home', href: `${base}creative/` },
      { key: 'karya', href: `${base}creative/karya/` },
      { key: 'gallery', href: `${base}creative/gallery/` },
      { key: 'episodes', href: `${base}creative/episodes/` },
      { key: 'videos', href: `${base}creative/videos/` },
      { key: 'manifesto', href: `${base}creative/manifesto/` },
      { key: 'notes', href: `${base}creative/notes/` },
      { key: 'workspace', href: `${base}creative/workspace/` },
      { key: 'personas', href: `${base}creative/personas/` },
    ],
    light: {
      '--font-display': "'Instrument Serif', Georgia, serif",
      '--radius': '0px',
      '--accent': '#ff6b35',
      '--accent-soft': '#ffe0d2',
      '--paper': '#f6efe8',
      '--surface': '#fffaf4',
      '--ink': '#241713',
      '--muted': '#7a5a4b',
      '--line': '#e2cfc3',
    },
    dark: {
      '--font-display': "'Instrument Serif', Georgia, serif",
      '--radius': '0px',
      '--accent': '#ff8a5c',
      '--accent-soft': '#3a1c16',
      '--paper': '#14100f',
      '--surface': '#1c1715',
      '--ink': '#f6efe8',
      '--muted': '#c7a99b',
      '--line': '#3a2b25',
    },
  },
  studio: {
    id: 'studio',
    label: { id: 'Studio', en: 'Studio' },
    brand: 'Studio',
    note: 'Services, metrics, work log',
    home: `${base}studio/`,
    defaultTheme: 'light',
    nav: [
      { key: 'home', href: `${base}studio/` },
      { key: 'services', href: `${base}studio/services/` },
      { key: 'projects', href: `${base}studio/projects/` },
      { key: 'updates', href: `${base}studio/updates/` },
      { key: 'analytics', href: `${base}studio/analytics/` },
      { key: 'contact', href: `${base}studio/contact/` },
      { key: 'workspace', href: `${base}studio/workspace/` },
      { key: 'personas', href: `${base}studio/personas/` },
    ],
    light: {
      '--font-display': "'Archivo Variable', sans-serif",
      '--radius': '0px',
      '--accent': '#111111',
      '--accent-soft': '#eeeeee',
      '--paper': '#ffffff',
      '--surface': '#ffffff',
      '--ink': '#111111',
      '--muted': '#666666',
      '--line': '#111111',
    },
    dark: {
      '--font-display': "'Archivo Variable', sans-serif",
      '--radius': '0px',
      '--accent': '#ffffff',
      '--accent-soft': '#222222',
      '--paper': '#000000',
      '--surface': '#000000',
      '--ink': '#ffffff',
      '--muted': '#aaaaaa',
      '--line': '#ffffff',
    },
  },
};

export function personaFromPath(pathname = '') {
  if (pathname.includes('/creative/')) return 'creative';
  if (pathname.includes('/studio/')) return 'studio';
  return 'professional';
}

export function personaSwitchOptions() {
  return PERSONA_IDS.map((id) => {
    const persona = personas[id];
    return { id, label: persona.label.en, note: persona.note, href: persona.home };
  });
}
