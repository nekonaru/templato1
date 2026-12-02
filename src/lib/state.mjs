import { applyLabels } from './locale.mjs';
import { createStorage } from './core/storage.mjs';
import { currentPersona } from './core/persona.mjs';

export function state() {
  const root = globalThis.document?.documentElement;
  return {
    theme: root?.dataset.theme === 'dark' ? 'dark' : 'light',
    persona: currentPersona(),
    lang: root?.dataset.lang === 'en' ? 'en' : 'id',
    season: root?.dataset.season || 'auto',
    fontScale: root?.dataset.fontScale || 'normal',
    motion: root?.dataset.motion || 'full',
    focus: root?.dataset.focus === 'true',
    sound: root?.dataset.sound === 'true',
    density: root?.dataset.density || 'normal',
    contrast: root?.dataset.contrast || 'normal',
    data: root?.dataset.data || 'full',
  };
}

function persist(name, value) {
  createStorage().set(name, value);
}

function apply(attribute, value) {
  const root = globalThis.document?.documentElement;
  if (!root) return;
  root.dataset[attribute] = value;
}

const THEMES = ['light', 'dark', 'sepia', 'midnight', 'contrast'];
const THEME_COLORS = {
  light: '#f2efe9',
  dark: '#131210',
  sepia: '#f4ecd8',
  midnight: '#0b1020',
  contrast: '#ffffff',
};

export function setTheme(theme) {
  const value = THEMES.includes(theme) ? theme : 'light';
  apply('theme', value);
  persist('theme', value);
  globalThis.document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[value]);
  globalThis.document.dispatchEvent(new CustomEvent('porto:themechange', { detail: { theme: value } }));
}

const LANG_KEY = 'porto7:lang';

export function setLang(lang) {
  const value = lang === 'en' ? 'en' : 'id';
  apply('lang', value);
  try {
    globalThis.localStorage?.setItem(LANG_KEY, JSON.stringify(value));
  } catch {
    /* storage is optional */
  }
  applyLabels();
}

export function setPersona(persona) {
  apply('persona', persona);
  globalThis.document.dispatchEvent(new CustomEvent('porto:personachange', { detail: { persona } }));
}

export function setSeason(season) {
  const value = ['auto', 'morning', 'day', 'sunset', 'night'].includes(season) ? season : 'auto';
  apply('season', value);
  persist('season', value);
}

export function setFontScale(scale) {
  const value = ['small', 'normal', 'large'].includes(scale) ? scale : 'normal';
  apply('fontScale', value);
  persist('fontScale', value);
}

export function setMotion(motion) {
  const value = motion === 'reduced' ? 'reduced' : 'full';
  apply('motion', value);
  persist('motion', value);
}

export function setFocus(focus) {
  const value = focus ? 'true' : 'false';
  apply('focus', value);
  persist('focus', value);
}

export function setSound(sound) {
  const value = sound ? 'true' : 'false';
  apply('sound', value);
  persist('sound', value);
}

export function setDensity(value) {
  const normalized = ['compact', 'normal', 'spacious'].includes(value) ? value : 'normal';
  apply('density', normalized);
  persist('density', normalized);
}

export function setContrast(value) {
  const normalized = value === 'high' ? 'high' : 'normal';
  apply('contrast', normalized);
  persist('contrast', normalized);
}

export function setDataMode(value) {
  const normalized = value === 'saver' ? 'saver' : 'full';
  apply('data', normalized);
  persist('data', normalized);
}

export function currentSeason() {
  if (state().season !== 'auto') return state().season;
  const hour = new Date().getHours();
  if (hour < 6) return 'night';
  if (hour < 11) return 'morning';
  if (hour < 17) return 'day';
  if (hour < 20) return 'sunset';
  return 'night';
}
