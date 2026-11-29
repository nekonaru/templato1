import type { Profile } from '~/types';
import { portraits, cvFile } from './media';

export const profile: Profile = {
  name: 'Your Name',
  nickname: 'You',
  creativeAlias: 'Creator',
  role: { id: 'Peran Anda', en: 'Your role' },
  tagline: { id: 'Tagline Anda.', en: 'Your tagline.' },
  summary: {
    id: 'Tulis ringkasan singkat tentang Anda di sini.',
    en: 'Write a short summary about yourself here.',
  },
  birthPlace: 'Your City',
  birthDate: '',
  location: 'Your City, Your Region',
  hobbies: { id: [], en: [] },
  interests: { id: [], en: [] },
  email: 'hello@example.com',
  phone: '+00 000 0000 0000',
  availability: {
    id: 'Tersedia untuk kolaborasi',
    en: 'Available for collaboration',
  },
  hours: { id: '', en: '' },
  socials: [],
  cvUrl: `${import.meta.env.BASE_URL}${cvFile}`,
  portraitProfessional: portraits.portraitProfessional,
  portraitCreative: portraits.portraitCreative,
};
