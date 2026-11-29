# Example: photo entry

This is an example only. Files in `examples/` are documentation and are not
imported by Astro. Copy the snippet into `src/data/gallery.ts` and replace the
placeholder values with your own content.

```ts
import type { GalleryImage } from '~/types';
import scaffoldPhoto from '~/assets/placeholder-cover.jpg';

export const gallery: GalleryImage[] = [
  {
    id: 'example-photo',
    title: 'Example Photo',
    subtitle: { id: 'Subjudul', en: 'Subtitle' },
    category: 'alam',
    caption: { id: 'Keterangan.', en: 'Caption.' },
    alt: { id: 'Deskripsi gambar.', en: 'Image description.' },
    src: scaffoldPhoto,
  },
];
```

Valid categories are `alam`, `kota`, and `potret`. Put the real image in
`src/assets/` and update the import path.
