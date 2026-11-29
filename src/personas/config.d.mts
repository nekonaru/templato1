export interface NavEntryConfig {
  key: string;
  href: string;
}

export interface PersonaConfig {
  id: string;
  label: { id: string; en: string };
  brand: string;
  note: string;
  home: string;
  defaultTheme: string;
  nav: NavEntryConfig[];
  light: Record<string, string>;
  dark: Record<string, string>;
}

export const PERSONA_IDS: string[];
export const personas: Record<string, PersonaConfig>;
export function personaFromPath(pathname?: string): string;
export function personaSwitchOptions(): Array<{ id: string; label: string; note: string; href: string }>;
