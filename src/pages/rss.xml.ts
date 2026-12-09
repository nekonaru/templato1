import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { notes as allNotes } from '~/data/notes';
import { published } from '~/lib/content.mjs';

const notes = published(allNotes);

export function GET(context: APIContext) {
  return rss({
    title: 'Notes by Your Name',
    description: 'Articles and notes on photography, process, and learning.',
    site: context.site!,
    items: notes.map((note) => ({
      title: note.title,
      description: note.description,
      pubDate: new Date(note.date),
      link: `${import.meta.env.BASE_URL}notes/${note.slug}/`,
    })),
  });
}
