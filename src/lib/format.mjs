import { currentLang } from './locale.mjs';

export function formatDate(value, options = {}) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const lang = currentLang() === 'en' ? 'en-US' : 'id-ID';
  return new Intl.DateTimeFormat(lang, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  }).format(date);
}

export function formatNumber(value, options = {}) {
  const lang = currentLang() === 'en' ? 'en-US' : 'id-ID';
  return new Intl.NumberFormat(lang, options).format(value);
}

export function formatBytes(value) {
  if (!Number.isFinite(value) || value <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const index = Math.min(Math.floor(Math.log(value) / Math.log(1024)), units.length - 1);
  return `${formatNumber(value / 1024 ** index, { maximumFractionDigits: 1 })} ${units[index]}`;
}
