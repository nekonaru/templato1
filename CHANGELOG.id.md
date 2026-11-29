## v3.0.0

Fitur yang sudah ada diperdalam dan starter mendapat gerbang kualitas sendiri.

### Fitur baru

- **Dictionary i18n terpusat.** String antarmuka baru disimpan di `src/i18n/ui.ts` dan dirender lewat komponen `T` bertipe.
- **Scoping tautan saat build.** Proses pasca build memberi awalan persona pada tautan internal dan melewati tombol ganti persona.
- **Return path.** Dialog persona menawarkan tautan kembali ke persona dan halaman sebelumnya.
- **Filter pencarian.** Hasil bisa difilter per jenis dengan ringkasan per jenis.
- **Inspeksi storage.** Workspace menampilkan setiap kunci, nilai, dan ukuran terlingkup.
- **Format Intl.** Tanggal dan angka mengikuti bahasa aktif.
- **Primitive bersama.** Button, Card, Chip, SectionHeader, Stat, DataTable, dan Dialog tersedia sebagai komponen.
- **Authoring v2.** `content:status`, `content:preview`, dan `scaffold:interactive` bergabung dengan skrip lama.
- **Audit aksesibilitas.** `npm run audit:a11y` memeriksa urutan judul, label, dan alt teks pada HTML hasil build.

### Peningkatan

- **Metadata galeri.** Foto bisa menyatakan kamera, tanggal, dan lokasi yang tampil di lightbox.
- **Zoom lightbox.** Wheel mouse dan tombol plus atau minus mengubah zoom.
- **Input sitemap sadar persona.** Tautan ter-scoping menjaga URL hasil build tetap di persona aktif.

### Perbaikan bug

- **Label langkah.** Tombol langkah formulir kini punya nama aksesibel.

## v2.0.2

### Perbaikan bug

- **Urutan judul footer.** Judul kolom footer kini memakai `h2`, bukan `h3`, sehingga halaman tanpa judul tingkat menengah lolos audit aksesibilitas.

## v2.0.1

Lengkapi terjemahan English dan cantumkan penulis template.

### Fitur baru

- **Label opsi dinamis.** Opsi pilihan kini berganti bahasa bersama antarmuka lainnya.

### Peningkatan

- **Kredit penulis.** README dan metadata proyek kini mencantumkan Nicolas Dwi Dharma sebagai penulis.
- **Tabel fitur baru.** Kedua README menggambarkan template tiga persona, bukan konten contoh lama.

### Perbaikan bug

- **Navigasi campur bahasa.** Label bio, beranda creative, halaman sukses, dan koleksi kini sepenuhnya berganti ke English.
- **Label favorit lama.** Tombol koleksi dan favorit kini ikut berubah saat bahasa diganti.

## v2.0.0

Fitur yang sudah ada dirapikan dan starter lebih mudah diisi, diperiksa, dan di-deploy.

### Fitur baru

- **Empty state.** Setiap daftar konten kini menjelaskan apa yang harus ditambah dan file mana yang diedit, dengan tampilan berbeda per persona.
- **Konfigurasi persona.** `src/personas/config.mjs` menjadi satu sumber label, navigasi, nama brand, dan token visual. Token CSS dibuat dari file itu.
- **Command palette keyboard.** Panah, Enter, dan Escape berfungsi di command palette, dengan riwayat pencarian per persona.
- **Alat data workspace.** Ekspor dan impor JSON terlingkup, serta reset data lokal dengan konfirmasi.
- **Skrip authoring.** `npm run scaffold` membuat entri bertipe dan `npm run validate:content` mengecek slug serta referensi gambar.
- **Grafik lokal.** Halaman analytics menampilkan diagram batang sederhana dari data browser saja.
- **Metadata album.** Foto galeri bisa menyatakan album secara eksplisit, bukan bergantung pada nama file.
- **Badge persona.** Header menampilkan persona yang sedang aktif.

### Peningkatan

- **Generator terstruktur.** Indeks pencarian dan katalog dibuat dari impor data bertipe, bukan parser teks.
- **Analytics per persona.** Jumlah kunjungan disimpan hanya di persona aktif.
- **Penampil galeri.** Lightbox mendukung Escape dan tombol zoom.
- **Halaman English hasil generate.** Seluruh markup baru tersalin ke rute English dan persona.

### Perbaikan bug

- **Overflow header.** Badge persona disembunyikan di layar sempit sehingga tidak ada halaman yang bergeser ke samping.

## v1.0.0

Rilis template publik pertama dengan semua konten pribadi dihapus.

### Fitur baru

- **Tiga persona terisolasi.** Rute profesional, kreatif, dan studio masing-masing punya penyimpanan, tautan, navigasi, dan identitas visual sendiri.
- **Halaman dwibahasa.** Setiap rute tersedia dalam Bahasa Indonesia dan English.
- **File konten bertipe.** Data disimpan di `src/data/` dan koleksi JSON di `src/content/`, siap diisi.
- **Koleksi lokal.** Favorit, daftar baca, buku tamu, dan preferensi terlingkup per persona.
- **Build statis.** Gambar dioptimalkan saat build dan situs deploy sebagai file biasa.

### Peningkatan

- **Placeholder netral.** Field identitas, sampul, dan potret memakai aset contoh generik.
- **Skrip generator.** Halaman English dan persona, katalog, indeks pencarian, serta gambar sosial dibuat dari data sumber.

## v0.1.0

Pratinjau privat.
