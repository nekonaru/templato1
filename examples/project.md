# Example: project entry

This is an example only. Files in `examples/` are documentation and are not
imported by Astro. Copy the snippet into `src/data/projects.ts` and replace the
placeholder values with your own content.

```ts
import type { Project } from '~/types';
import scaffoldCover from '~/assets/placeholder-cover.jpg';

export const projects: Project[] = [
  {
    slug: 'example-project',
    title: 'Example Project',
    role: { id: 'Peran', en: 'Role' },
    year: '2026',
    category: 'web',
    summary: { id: 'Ringkasan proyek.', en: 'Project summary.' },
    outcome: { id: 'Hasil proyek.', en: 'Project outcome.' },
    cover: scaffoldCover,
    tags: ['astro'],
  },
];
```

Put the real cover image in `src/assets/` and update the import path. The
`link` field is optional.
