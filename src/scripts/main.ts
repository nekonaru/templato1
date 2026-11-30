import { applyLabels, bindOnce, currentLang, pick } from '../lib/locale.mjs';
import { showToast } from '../lib/toast.mjs';
import { currentSeason, setContrast, setDataMode, setDensity, setFocus, setLang as applyLang, setMotion, setSeason, setSound, setTheme as applyTheme } from '../lib/state.mjs';
import { currentPersona, scopeHref } from '../lib/core/persona.mjs';
import { createStorage } from '../lib/core/storage.mjs';
import { initUser } from './user.ts';
import { initOfflineQueue } from './offline-queue.ts';

function bind<T extends HTMLElement>(
  element: T | null,
  event: string,
  handler: EventListener,
  key: string,
): void {
  bindOnce(element, event, handler, key);
}

type ThemeName = 'light' | 'dark' | 'sepia' | 'midnight' | 'contrast';

function setTheme(theme: ThemeName): void {
  applyTheme(theme);
}

function setLang(lang: 'id' | 'en'): void {
  applyLang(lang);
  const base = import.meta.env.BASE_URL;
  const path = window.location.pathname;
  const isEn = path.includes(`${base}en/`) || path === `${base}en`;
  const suffix = window.location.search + window.location.hash;
  if (lang === 'en' && !isEn) {
    window.location.assign(path.replace(base, `${base}en/`) + suffix);
  } else if (lang === 'id' && isEn) {
    window.location.assign(path.replace(`${base}en/`, base).replace(`${base}en`, base) + suffix);
  }
}

function initReveal(): void {
  const elements = document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)');
  if (!elements.length) return;
  if (!('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: '120px 0px 120px' },
  );
  elements.forEach((element) => observer.observe(element));
  window.setTimeout(() => {
    elements.forEach((element) => element.classList.add('is-visible'));
  }, 700);
}

function initScroll(): void {
  const progress = document.querySelector<HTMLElement>('.progress');
  const backToTop = document.getElementById('back-to-top') as HTMLButtonElement | null;
  let ticking = false;

  const update = () => {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0;
    if (progress) progress.style.setProperty('--progress', String(ratio));
    if (backToTop) backToTop.hidden = window.scrollY < 400;
    ticking = false;
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  bind(backToTop, 'click', () => window.scrollTo({ top: 0, behavior: 'smooth' }), 'backBound');
  update();
}

function initNav(): void {
  const toggle = document.getElementById('nav-toggle') as HTMLButtonElement | null;
  const menu = document.getElementById('mobile-nav') as HTMLDialogElement | null;
  if (!toggle || !menu) return;

  const close = () => {
    if (menu.open) menu.close();
    toggle.setAttribute('aria-expanded', 'false');
  };

  bind(
    toggle,
    'click',
    () => {
      if (menu.open) close();
      else {
        menu.showModal();
        toggle.setAttribute('aria-expanded', 'true');
      }
    },
    'navBound',
  );

  bind(document.getElementById('index-close'), 'click', close, 'indexCloseBound');
  menu.addEventListener('close', () => toggle.setAttribute('aria-expanded', 'false'));

  menu.querySelectorAll('a').forEach((link) => {
    bind(link as HTMLElement, 'click', close, 'navLinkBound');
  });
}

function initControls(): void {
  const themeToggle = document.getElementById('theme-toggle');
  const langToggle = document.getElementById('lang-toggle');

  bind(
    themeToggle,
    'click',
    () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'),
    'themeBound',
  );

  bind(
    langToggle,
    'click',
    () => setLang(currentLang() === 'en' ? 'id' : 'en'),
    'langBound',
  );
}

function initCopy(): void {
  document.querySelectorAll<HTMLElement>('[data-copy]').forEach((button) => {
    bind(
      button,
      'click',
      async () => {
        const value = button.dataset.copy || '';
        try {
          await navigator.clipboard.writeText(value);
          showToast(button.dataset.copyMessage || 'Copied');
        } catch {
          showToast(value);
        }
      },
      'copyBound',
    );
  });
}

function initRotate(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-rotate]').forEach((node) => {
    if (node.dataset.rotateBound === 'bound') return;
    node.dataset.rotateBound = 'bound';
    let idList: string[] = [];
    let enList: string[] = [];
    let creativeId: string[] = [];
    let creativeEn: string[] = [];
    try {
      idList = JSON.parse(node.dataset.rotateId || '[]') as string[];
      enList = JSON.parse(node.dataset.rotateEn || '[]') as string[];
      creativeId = JSON.parse(node.dataset.rotateCreativeId || '[]') as string[];
      creativeEn = JSON.parse(node.dataset.rotateCreativeEn || '[]') as string[];
    } catch {
      return;
    }
    if (!idList.length) return;
    let index = 0;
    const write = () => {
      const creative = document.documentElement.dataset.persona === 'creative';
      const ids = creative && creativeId.length ? creativeId : idList;
      const ens = creative && creativeEn.length ? creativeEn : enList;
      node.textContent = pick(currentLang(), ids[index % ids.length] ?? ids[0], ens[index % ens.length] ?? ids[index % ids.length] ?? ids[0]);
    };
    write();
    window.setInterval(() => {
      index = (index + 1) % idList.length;
      write();
    }, 2800);
    document.addEventListener('porto:langchange', write);
    document.addEventListener('porto:personachange', write);
  });
}

function initCounters(): void {
  const counters = document.querySelectorAll<HTMLElement>('[data-count]');
  if (!counters.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  counters.forEach((element) => {
    const target = Number(element.dataset.count || 0);
    if (reduce || !Number.isFinite(target)) {
      element.textContent = String(target);
      return;
    }
    const duration = 900;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      element.textContent = String(Math.round(target * progress));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function initForm(): void {
  document.querySelectorAll<HTMLFormElement>('[data-contact-form]').forEach((form) => {
    if (form.dataset.formBound === 'bound') return;
    form.dataset.formBound = 'bound';

    const button = form.querySelector<HTMLButtonElement>('[type="submit"]');
    const endpoint = form.dataset.endpoint;
    const newsletter = form.dataset.newsletter === 'true';

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const payload: Record<string, string> = {};
      data.forEach((value, key) => {
        payload[key] = String(value);
      });
      if (payload.company) return;

      const lang = currentLang();
      const sendLabel = newsletter ? pick(lang, 'Langganan', 'Subscribe') : pick(lang, 'Kirim', 'Send');

      if (endpoint) {
        if (button) {
          button.disabled = true;
          button.textContent = pick(lang, 'Mengirim', 'Sending');
        }
        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          if (!response.ok) throw new Error('Request failed');
          form.reset();
          if (newsletter) showToast(pick(lang, 'Terima kasih sudah berlangganan', 'Thanks for subscribing'));
          else window.location.assign(`${import.meta.env.BASE_URL}success/`);
        } catch {
          try {
            const queue = JSON.parse(localStorage.getItem('porto4:queue') || '[]') as Array<{ endpoint: string; payload: Record<string, string> }>;
            queue.push({ endpoint, payload });
            localStorage.setItem('porto4:queue', JSON.stringify(queue.slice(-10)));
          } catch {
            /* queue is optional */
          }
          showToast(pick(lang, 'Pesan disimpan dan akan dikirim saat online', 'Message queued and will send when online'));
          if (button) {
            button.disabled = false;
            button.textContent = sendLabel;
          }
        }
        return;
      }

      if (newsletter) {
        showToast(pick(lang, 'Endpoint langganan belum dikonfigurasi', 'Newsletter endpoint is not configured'));
        return;
      }

      const lines = Object.entries(payload)
        .filter(([key, value]) => value && key !== 'company')
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n');
      const href = `mailto:hello@example.com?subject=${encodeURIComponent(payload.subject || 'Portfolio message')}&body=${encodeURIComponent(lines)}`;
      window.location.href = href;
      showToast(pick(lang, form.dataset.noteMessage || '', form.dataset.noteMessageEn || 'Opening your email app'));
    });
  });
}

function playTick(): void {
  if (document.documentElement.dataset.sound !== 'true') return;
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = 660;
    gain.gain.value = 0.02;
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.05);
  } catch {
    /* sound is optional */
  }
}

function initPreferences(): void {
  setSeason(currentSeason());

  const activeFor = (key: string): string => {
    const root = document.documentElement;
    if (key === 'theme') return root.dataset.theme || 'light';
    if (key === 'lang') return root.dataset.lang || 'id';
    if (key === 'font') return root.dataset.fontScale || 'normal';
    return '';
  };
  document.querySelectorAll<HTMLButtonElement>('[data-preference]').forEach((button) => {
    const active = activeFor(button.dataset.preference || '');
    if (active) button.setAttribute('aria-pressed', String(button.dataset.value === active));
  });

  document.querySelectorAll<HTMLButtonElement>('[data-preference]').forEach((button) => {
    if (button.dataset.preferenceBound === 'bound') return;
    button.dataset.preferenceBound = 'bound';
    button.addEventListener('click', () => {
      const key = button.dataset.preference;
      const value = button.dataset.value || '';
      if (key === 'theme') setTheme(value as ThemeName);
      if (key === 'lang') setLang(value as 'id' | 'en');
      if (key === 'season') setSeason(value);
      if (key === 'font') applyFontScale(value);
      if (key === 'motion') setMotion(value);
      if (key === 'sound') setSound(value === 'true');
      if (key === 'density') setDensity(value);
      if (key === 'contrast') setContrast(value);
      if (key === 'data') setDataMode(value);
      if (key === 'fontPair') {
        document.documentElement.dataset.fontPair = value;
        createStorage().set('fontPair', value);
      }
      if (key === 'focus') setFocus(document.documentElement.dataset.focus !== 'true');
      button.closest('[data-preference-group]')?.querySelectorAll('[data-preference]').forEach((other) => {
        other.setAttribute('aria-pressed', String(other === button));
      });
    });
  });

  bind(document.getElementById('focus-toggle'), 'click', () => {
    setFocus(document.documentElement.dataset.focus !== 'true');
  }, 'focusToggleBound');

  bind(document.getElementById('reading-toggle'), 'click', () => {
    const next = document.documentElement.dataset.readingMode !== 'true';
    document.documentElement.dataset.readingMode = String(next);
    createStorage().set('reading', next);
  }, 'readingToggleBound');

  document.getElementById('accent-picker')?.addEventListener('input', (event) => {
    const value = (event.target as HTMLInputElement).value;
    document.documentElement.style.setProperty('--accent', value);
    createStorage().set('accent', value);
  });

  document.getElementById('accent-reset')?.addEventListener('click', () => {
    document.documentElement.style.removeProperty('--accent');
    createStorage().remove('accent');
  });

  document.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('button')) playTick();
  });
}

function applyFontScale(scale: string): void {
  const value = ['small', 'normal', 'large'].includes(scale) ? scale : 'normal';
  document.documentElement.dataset.fontScale = value;
  createStorage().set('fontScale', value);
}

function initChords(): void {
  if (document.documentElement.dataset.chordBound === 'bound') return;
  document.documentElement.dataset.chordBound = 'bound';
  let pending = false;
  let timer = 0;
  document.addEventListener('keydown', (event) => {
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
    const base = import.meta.env.BASE_URL;
    const personaRoutes: Record<string, string> = { '1': '', '2': 'creative/', '3': 'studio/' };
    if (personaRoutes[event.key]) {
      window.location.assign(`${base}${personaRoutes[event.key]}`);
      return;
    }
    if (event.key.toLowerCase() === 'g') {
      pending = true;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { pending = false; }, 900);
      return;
    }
    if (!pending) return;
    pending = false;
    const routes: Record<string, string> = {
      p: 'projects/', f: 'gallery/', n: 'notes/', s: 'services/', w: 'wall/', c: 'contact/',
    };
    const route = routes[event.key.toLowerCase()];
    if (route) window.location.assign(`${base}${route}`);
  });
}

function initQueue(): void {
  window.addEventListener('online', async () => {
    let queue: Array<{ endpoint: string; payload: Record<string, string> }> = [];
    try {
      queue = JSON.parse(localStorage.getItem('porto4:queue') || '[]');
    } catch {
      return;
    }
    if (!queue.length) return;
    const pending: typeof queue = [];
    for (const item of queue) {
      try {
        const response = await fetch(item.endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(item.payload),
        });
        if (!response.ok) pending.push(item);
      } catch {
        pending.push(item);
      }
    }
    localStorage.setItem('porto4:queue', JSON.stringify(pending));
    if (!pending.length) showToast('Queued messages sent');
  });
}

function initLinkGuard(): void {
  if (document.documentElement.dataset.linkGuard === 'bound') return;
  document.documentElement.dataset.linkGuard = 'bound';
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const anchor = (event.target as HTMLElement)?.closest('a');
    if (!anchor || anchor.hasAttribute('data-allow-persona') || anchor.hasAttribute('download')) return;
    const href = anchor.getAttribute('href') || '';
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    const base = import.meta.env.BASE_URL;
    const scoped = scopeHref(url.pathname + url.search + url.hash, currentPersona(), base);
    if (scoped !== url.pathname + url.search + url.hash) {
      event.preventDefault();
      window.location.assign(scoped);
    }
  });
}

function init(): void {
  applyLabels();
  initReveal();
  initScroll();
  initNav();
  initControls();
  initCopy();
  initRotate();
  initCounters();
  initForm();
  initQueue();
  initPreferences();
  initChords();
  initLinkGuard();
  initUser();
  initOfflineQueue();
}

document.addEventListener('astro:page-load', init);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
