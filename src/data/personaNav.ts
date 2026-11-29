import type { UiKey } from '~/i18n/ui';
import { personas, PERSONA_IDS } from '~/personas/config.mjs';

export interface NavEntry { key: UiKey; href: string }

export type PersonaId = 'professional' | 'creative' | 'studio';

export const personaNav = Object.fromEntries(
  PERSONA_IDS.map((id) => [
    id,
    personas[id].nav.map((entry) => ({ key: entry.key as UiKey, href: entry.href })),
  ]),
) as Record<PersonaId, NavEntry[]>;

export const personaLabel = Object.fromEntries(
  PERSONA_IDS.map((id) => [id, personas[id].label]),
) as Record<PersonaId, { id: string; en: string }>;
