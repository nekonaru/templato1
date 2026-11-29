# Examples / Contoh

## English

Files in this folder are documentation snippets. Astro does not import them. Copy a snippet into the target file listed below, then replace the placeholder values with your own content. Every snippet keeps the same shape as the live collection so validation still passes.

You can also add an entry without copying by hand. Run `npm run scaffold <type> <slug>` for the non-interactive form, or `node scripts/scaffold-interactive.mjs` to answer prompts for type and slug. Both write a placeholder entry to the same target file.

| File | Collection | Target file |
|------|------------|-------------|
| `project.md` | Project | `src/data/projects.ts` |
| `note.md` | Note | `src/data/notes.ts` |
| `photo.md` | Gallery image | `src/data/gallery.ts` |
| `service.md` | Service | `src/content/services.json` |
| `episode.md` | Episode | `src/content/episodes.json` |
| `video.md` | Video | `src/content/videos.json` |
| `lab-note.md` | Lab note | `src/content/labNotes.json` |
| `case-study.md` | Case study | `src/content/caseStudies.json` |
| `now.md` | Now (single entry with id `now`) | `src/content/now.json` |
| `now-archive.md` | Now archive | `src/content/nowArchive.json` |
| `series.md` | Series | `src/content/series.json` |
| `testimonial.md` | Testimonial | `src/content/testimonials.json` |
| `update.md` | Update | `src/content/updates.json` |

Use a lowercase slug with single hyphens, for example `my-new-project`. JSON collections need a unique `id` in every entry. Data collections need a unique `slug` or `id`.

`now.md` is a template for the one existing entry in `now.json`. Replace its fields instead of adding a second entry.

## Bahasa Indonesia

File di folder ini hanya contoh dokumentasi. Astro tidak mengimpornya. Salin cuplikan ke file tujuan yang tercantum di bawah, lalu ganti nilai contoh dengan konten Anda sendiri. Setiap cuplikan mengikuti bentuk koleksi yang dipakai situs agar validasi tetap lolos.

Anda juga bisa menambah entri tanpa menyalin manual. Jalankan `npm run scaffold <type> <slug>` untuk cara non-interaktif, atau `node scripts/scaffold-interactive.mjs` untuk menjawab pertanyaan jenis dan slug. Keduanya menulis entri contoh ke file tujuan yang sama.

| File | Koleksi | File tujuan |
|------|---------|-------------|
| `project.md` | Proyek | `src/data/projects.ts` |
| `note.md` | Catatan | `src/data/notes.ts` |
| `photo.md` | Foto galeri | `src/data/gallery.ts` |
| `service.md` | Layanan | `src/content/services.json` |
| `episode.md` | Episode | `src/content/episodes.json` |
| `video.md` | Video | `src/content/videos.json` |
| `lab-note.md` | Catatan lab | `src/content/labNotes.json` |
| `case-study.md` | Studi kasus | `src/content/caseStudies.json` |
| `now.md` | Now (satu entri dengan id `now`) | `src/content/now.json` |
| `now-archive.md` | Arsip now | `src/content/nowArchive.json` |
| `series.md` | Seri | `src/content/series.json` |
| `testimonial.md` | Testimoni | `src/content/testimonials.json` |
| `update.md` | Pembaruan | `src/content/updates.json` |

Gunakan slug huruf kecil dengan tanda hubung tunggal, misalnya `proyek-baru`. Setiap entri JSON perlu `id` yang unik. Koleksi data perlu `slug` atau `id` yang unik.

`now.md` adalah template untuk satu entri yang sudah ada di `now.json`. Ganti kolomnya, jangan menambah entri kedua.
