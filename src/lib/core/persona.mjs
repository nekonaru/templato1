export const PERSONAS = ['professional', 'creative', 'studio'];

export function currentPersona() {
  const value = globalThis.document?.documentElement?.dataset?.persona;
  return PERSONAS.includes(value) ? value : 'professional';
}

export function personaPrefix(persona = currentPersona()) {
  return persona === 'professional' ? '' : `${persona}/`;
}

export function scopeHref(href, persona = currentPersona(), base = '/templato1/') {
  if (typeof href !== 'string') return href;
  if (!href.startsWith(base)) return href;
  if (href.startsWith('data:') || href.startsWith('mailto:') || href.startsWith('tel:')) return href;
  const rest = href.slice(base.length);
  const prefix = personaPrefix(persona);
  if (!prefix || rest.startsWith(prefix)) return href;
  if (rest.startsWith('_') || /\.[a-z]+$/i.test(rest)) return href;
  return `${base}${prefix}${rest}`;
}
