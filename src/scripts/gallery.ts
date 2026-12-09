import { gallery } from '~/data/gallery';
import { bindDocument, bindOnce, currentLang, pick } from '../lib/locale.mjs';
import { albumOf } from '~/data/albums';
import { createStorage } from '../lib/core/storage.mjs';

const dialog = document.getElementById('lightbox') as HTMLDialogElement | null;
const image = document.getElementById('lightbox-image') as HTMLImageElement | null;
const caption = document.getElementById('lightbox-caption');
const counter = document.getElementById('lightbox-counter');
let current = 0;
let visible = gallery.map((_, index) => index);

function render(): void {
  if (!image || !dialog || !dialog.open) return;
  const item = gallery[current];
  if (!item) return;
  const lang = currentLang();
  const position = visible.indexOf(current);
  const trigger = document.querySelector<HTMLElement>(`[data-gallery-index="${current}"]`);
  image.src = trigger?.dataset.full || item.src.src;
  image.sizes = '90vw';
  image.alt = pick(lang, item.alt.id, item.alt.en);
  if (caption) caption.textContent = `${item.title}. ${pick(lang, item.caption.id, item.caption.en)}`;
  const exif = document.getElementById('lightbox-exif');
  if (exif) {
    const width = trigger?.dataset.width || item.src.width;
    const height = trigger?.dataset.height || item.src.height;
    const format = (trigger?.dataset.format || item.src.format).toUpperCase();
    const extra = [item.camera, item.date, item.location].filter(Boolean).join(' / ');
    exif.textContent = extra ? `${width} × ${height} / ${format} / ${extra}` : `${width} × ${height} / ${format}`;
  }
  if (counter) counter.textContent = `${position + 1} / ${visible.length}`;
}

function open(index: number): void {
  if (!dialog || dialog.open) return;
  current = index;
  dialog.showModal();
  render();
}

function step(direction: number): void {
  if (!visible.length) return;
  const position = visible.indexOf(current);
  const next = (position + direction + visible.length) % visible.length;
  current = visible[next];
  render();
}

function syncAlt(): void {
  const lang = currentLang();
  document.querySelectorAll<HTMLImageElement>('[data-alt-en]').forEach((img) => {
    const id = img.dataset.altId || img.getAttribute('alt') || '';
    img.alt = pick(lang, id, img.dataset.altEn || id);
  });
  render();
}

function init(): void {
  if (!dialog) return;

  document.querySelectorAll<HTMLButtonElement>('[data-gallery-index]').forEach((button) => {
    bindOnce(button, 'click', () => open(Number(button.dataset.galleryIndex)), 'lightboxBound');
  });

  const grid = document.getElementById('gallery-grid');
  const layoutButtons = document.querySelectorAll<HTMLButtonElement>('[data-gallery-layout]');
  const applyLayout = (layout: string) => {
    if (grid) grid.dataset.layout = layout;
    layoutButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.galleryLayout === layout)));
  };
  if (layoutButtons.length) {
    const storage = createStorage();
    applyLayout(String(storage.get('galleryLayout') || 'grid'));
    layoutButtons.forEach((button) => {
      bindOnce(button, 'click', () => {
        const layout = button.dataset.galleryLayout || 'grid';
        applyLayout(layout);
        storage.set('galleryLayout', layout);
      }, 'galleryLayoutBound');
    });
  }

  bindOnce(document.getElementById('lightbox-fullscreen'), 'click', () => {
    const stage = document.getElementById('lightbox-stage');
    if (!document.fullscreenElement) stage?.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }, 'lightboxFullscreenBound');

  bindOnce(document.getElementById('lightbox-download'), 'click', () => {
    if (!image?.src) return;
    const link = document.createElement('a');
    link.href = image.src;
    link.download = `photo-${current + 1}`;
    link.click();
  }, 'lightboxDownloadBound');

  bindOnce(document.getElementById('lightbox-share'), 'click', () => {
    const url = window.location.href;
    if (navigator.share) navigator.share({ title: document.title, url }).catch(() => {});
    else navigator.clipboard?.writeText(url).catch(() => {});
  }, 'lightboxShareBound');

  bindOnce(document.getElementById('lightbox-close'), 'click', () => dialog.close(), 'lightboxCloseBound');
  bindOnce(document.getElementById('lightbox-prev'), 'click', () => step(-1), 'lightboxPrevBound');
  bindOnce(document.getElementById('lightbox-next'), 'click', () => step(1), 'lightboxNextBound');
  bindOnce(dialog, 'click', (event: Event) => {
    if (event.target === dialog) dialog.close();
  }, 'lightboxBackdropBound');

  bindDocument('keydown', (event: Event) => {
    if (!dialog.open) return;
    const keyEvent = event as KeyboardEvent;
    if (keyEvent.key === 'ArrowLeft') step(-1);
    if (keyEvent.key === 'ArrowRight') step(1);
    if (keyEvent.key === 'Escape') dialog.close();
    if (keyEvent.key === '+' || keyEvent.key === '=') document.getElementById('lightbox-image')?.classList.toggle('is-zoomed');
    if (keyEvent.key === '0') document.getElementById('lightbox-image')?.classList.remove('is-zoomed');
  }, 'lightboxKeyBound');

  let touchX = 0;
  bindOnce(dialog, 'wheel', (event: Event) => {
    const wheel = event as WheelEvent;
    if (!image) return;
    wheel.preventDefault();
    image.classList.toggle('is-zoomed', wheel.deltaY < 0);
  }, 'lightboxWheelBound');

  bindOnce(dialog, 'touchstart', (event: Event) => {
    touchX = (event as TouchEvent).changedTouches[0].screenX;
  }, 'lightboxTouchStartBound');
  bindOnce(dialog, 'touchend', (event: Event) => {
    const delta = (event as TouchEvent).changedTouches[0].screenX - touchX;
    if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
  }, 'lightboxTouchEndBound');

  document.querySelectorAll<HTMLButtonElement>('[data-gallery-filter]').forEach((button) => {
    bindOnce(button, 'click', () => {
      const filter = button.dataset.galleryFilter || 'all';
      document.querySelectorAll<HTMLButtonElement>('[data-gallery-filter]').forEach((other) => {
        other.setAttribute('aria-pressed', String(other === button));
      });
      const matches = (src: string, category: string, album?: 'astro' | 'street' | 'nature' | 'portrait') => {
        if (filter === 'all') return true;
        if (filter.startsWith('album-')) return albumOf(src, album) === filter.slice(6);
        return category === filter;
      };
      visible = gallery
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => matches(item.src.src, item.category, item.album))
        .map(({ index }) => index);
      const shown = new Set(visible);
      document.querySelectorAll<HTMLElement>('.gallery-item').forEach((node, index) => {
        node.hidden = !shown.has(index);
      });
      const empty = document.getElementById('gallery-empty');
      if (empty) empty.hidden = visible.length !== 0;
    }, 'galleryFilterBound');
  });

  syncAlt();
}

document.addEventListener('astro:page-load', init);
document.addEventListener('porto:langchange', syncAlt);
init();
