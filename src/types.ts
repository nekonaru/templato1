import type { ImageMetadata } from 'astro';

export type Persona = 'professional' | 'creative' | 'studio';
export type Theme = 'light' | 'dark';
export type Locale = 'id' | 'en';

export interface Profile {
  name: string;
  nickname: string;
  creativeAlias: string;
  role: Record<Locale, string>;
  tagline: Record<Locale, string>;
  summary: Record<Locale, string>;
  birthPlace: string;
  birthDate: string;
  location: string;
  hobbies: Record<Locale, string[]>;
  interests: Record<Locale, string[]>;
  email: string;
  phone: string;
  availability: Record<Locale, string>;
  hours: Record<Locale, string>;
  socials: Array<{ label: string; href: string; icon: string; mark: string }>;
  cvUrl: string;
  portraitProfessional: ImageMetadata;
  portraitCreative: ImageMetadata;
}

export interface Project {
  slug: string;
  title: string;
  role: Record<Locale, string>;
  year: string;
  category: 'work' | 'web' | 'creative' | 'research';
  summary: Record<Locale, string>;
  outcome: Record<Locale, string>;
  cover: ImageMetadata;
  tags: string[];
  link?: string;
  draft?: boolean;
  publishAt?: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  subtitle: Record<Locale, string>;
  category: 'alam' | 'kota' | 'potret';
  album?: 'astro' | 'street' | 'nature' | 'portrait';
  camera?: string;
  date?: string;
  location?: string;
  lat?: number;
  lng?: number;
  tags?: string[];
  draft?: boolean;
  caption: Record<Locale, string>;
  alt: Record<Locale, string>;
  src: ImageMetadata;
}

export interface NoteSection {
  heading: string;
  paragraphs: string[];
  items?: string[];
}

export interface Note {
  slug: string;
  title: string;
  description: string;
  date: string;
  minutes: number;
  sections: NoteSection[];
  markdown?: string;
  tags?: string[];
  series?: string;
  draft?: boolean;
  publishAt?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  place: string;
  detail: Record<Locale, string>;
  chips?: string[];
}

export interface CreativeWork {
  slug: string;
  title: string;
  category: 'tulisan' | 'digital' | 'musik';
  description: Record<Locale, string>;
  href: string;
  external: boolean;
  cover: ImageMetadata;
  tags?: string[];
  draft?: boolean;
}

export interface Pillar {
  icon: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  quote: string;
  action: Record<Locale, string>;
  href: string;
}

export interface Arena {
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  href: string;
  image: ImageMetadata;
}

export interface SkillGroup {
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  icon: string;
  skills: Array<{ name: string; level: number }>;
  tags: string[];
}
