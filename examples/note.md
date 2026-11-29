# Example: note entry

This is an example only. Files in `examples/` are documentation and are not
imported by Astro. Copy the snippet into `src/data/notes.ts` and replace the
placeholder values with your own content.

```ts
import type { Note } from '~/types';

export const notes: Note[] = [
  {
    slug: 'example-note',
    title: 'Example Note',
    description: 'Short note description.',
    date: '2026-01-01',
    minutes: 3,
    sections: [
      {
        heading: 'Section',
        paragraphs: ['First paragraph.', 'Second paragraph.'],
        items: ['Optional bullet'],
      },
    ],
  },
];
```

The detail page route is `notes/<slug>/` for each persona.
