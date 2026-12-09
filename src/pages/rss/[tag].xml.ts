import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { notes } from '~/data/notes';
import { collectTags, published } from '~/lib/content.mjs';

export function getStaticPaths() {
  return collectTags(published(notes))
    .filter((entry) => entry.count > 0)
    .map((entry) => ({ params: { tag: entry.tag } }));
}

export function GET(context: APIContext) {
  const tag = String(context.params.tag || '');
  const items = published(notes).filter((note) =>
    (note.tags || []).map((value) => value.toLowerCase()).includes(tag),
  );

  return rss({
    title: `#${tag} notes by Your Name`,
    description: `Notes tagged ${tag}.`,
    site: context.site!,
    items: items.map((note) => ({
      title: note.title,
      description: note.description,
      pubDate: new Date(note.date),
      link: `${import.meta.env.BASE_URL}notes/${note.slug}/`,
    })),
  });
}
