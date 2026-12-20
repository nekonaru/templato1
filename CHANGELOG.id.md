## v6.1.0

Penyempurnaan: keamanan dependency, canvas field yang bisa dipakai ulang, dan kontrol analytics.

### Fitur baru

- **Filter rentang analytics.** Pilih semua waktu, 30 hari, atau 7 hari, dengan nama CSV yang sesuai rentang.
- **Beberapa canvas field.** Kanvas animasi kini bisa muncul lebih dari sekali per halaman dan didemokan di lab komponen.

### Peningkatan

- **Audit meta di verify.** Judul unik dan tag SEO diperiksa di rantai verifikasi utama.
- **Dokumentasi audit.** README mencantumkan setiap perintah audit di samping pemeriksaan yang dijalankannya.
- **Override dependency.** `css-select` dan `css-what` dipin ke versi yang sudah diperbaiki, menghapus empat advisory moderat tanpa menurunkan Astro.
- **Cakupan lab.** Semua primitive bersama kini dipakai, termasuk canvas field.

### Perbaikan bug

- **Tabrakan id canvas field.** Id elemen tetap diganti atribut data yang dijaga, sehingga instance berulang tidak lagi bentrok.

## v6.0.0

Rilis fitur besar di konten, media, personalisasi, penemuan, dan pipeline build.

### Fitur baru

- **Sistem tag.** Halaman tag, chip tag di halaman detail, konten terkait, dan RSS per tag.
- **Draft dan jadwal.** Field `draft` dan `publishAt` menyembunyikan entri dari build produksi.
- **Navigasi seri.** Tautan sebelumnya dan berikutnya antar catatan.
- **Posisi baca.** Lanjutkan dari tempat terakhir di setiap catatan, per persona.
- **Ekstensi Markdown.** Tabel, callout, footnote, task list, id heading unik, dan highlighting kode ringan.
- **Layout galeri.** Kisi, masonry, dan rata, diingat per persona.
- **Peta foto.** Koordinat opsional digambar sebagai peta SVG sederhana.
- **Alat lightbox.** Fullscreen, unduh, dan bagikan.
- **Interval slideshow.** Pilih 2, 4, atau 6 detik.
- **Preset tema.** Sepia, midnight, dan kontras bergabung dengan terang dan gelap.
- **Pemilih pasangan font.** Lima kombinasi tersimpan per persona.
- **Reading mode.** Tampilan tanpa gangguan.
- **Mood journal.** Mood harian dan catatan dengan heatmap setahun serta streak.
- **Statistik fokus.** Sesi dan grafik 14 hari.
- **Editor shortcut.** Ubah tombol dengan deteksi konflik.
- **Editor tema.** Edit aksen, kertas, dan tinta langsung dengan ekspor CSS.
- **Prefix command palette.** `>` untuk aksi, `/` untuk halaman, `#` untuk konten.
- **Transfer workspace.** Salin data persona lain dengan konfirmasi.
- **Kuota storage dan pengingat backup.**
- **Moderasi buku tamu.** Sembunyikan atau tampilkan entri dari workspace.
- **Toast update service worker** dengan aksi muat ulang.
- **Antrean toast.** Pesan tampil berurutan dengan aksi opsional.
- **Shortcut manifest.** Workspace, galeri, dan pencarian dari ikon aplikasi.
- **Sitemap per persona** dan audit cakupan meta.

### Peningkatan

- **Build mandiri.** Pembagian sitemap berjalan otomatis setelah build.
- **Bahasa global.** Bahasa bertahan lintas persona, halaman, dan tab.
- **Ritme artikel.** Densitas kompak tidak lagi menekan teks artikel.
- **RSS dan structured data.** Feed menghormati draft, dan halaman detail memancarkan JSON-LD Article atau CreativeWork.

### Perbaikan bug

- **Filter konten terkait.** Item tanpa id tidak lagi terbuang.
- **Shortcut persona 1.** Rute profesional yang kosong tidak lagi dianggap falsy.

## v5.1.1

### Perbaikan bug

- **Kontras lab.** Label swatch kini di atas latar surface, sehingga tetap terbaca apa pun warna aksen yang aktif.
- **Nama tombol share.** Menghapus aria-label statis yang tidak cocok dengan teks tombol yang terlihat.

## v5.1.0

Integrasi lebih dalam antar komponen yang ada dan navigasi lebih cepat.

### Fitur baru

- **Navigasi instan.** Setiap tautan internal di-prefetch saat kursor diarahkan.
- **Lab komponen hidup.** Halaman lab kini memakai Button, Card, Chip, SectionHeader, Stat, DataTable, Dialog, EmptyState, CompareSlider, dan Markdown dengan contoh nyata.
- **Catatan Markdown.** Entri catatan menerima field `markdown` opsional yang dirender komponen Markdown.
- **Invoker commands native.** Dialog lab dibuka dengan `commandfor` dan `command`, dengan fallback untuk browser lama.

### Peningkatan

- **Morph judul hero.** Ketiga beranda berbagi view transition bernama, sehingga CSS hero-title yang sudah ada kini benar benar beranimasi antar persona.
- **Primitive Button.** Atribut native tambahan diteruskan, sehingga bisa dipakai untuk dialog, tautan bertarget, dan state disabled.
- **Analytics dwibahasa.** Label statistik berganti bahasa dan angka memakai format Intl.
- **Aturan audit jujur.** Pengecualian heading lab dihapus dari design lint, audit aksesibilitas, dan proxy Lighthouse.

### Perbaikan bug

- **Token mati.** Menghapus token glass yang tidak terpakai dari mode data saver.

## v5.0.6

Perbaikan isolasi state dan navigasi dari audit lintas persona.

### Perbaikan bug

- **Bahasa hilang saat ganti persona.** Preferensi bahasa tersimpan per persona, sehingga perpindahan persona mengembalikannya ke Indonesia. Sekarang bahasa adalah preferensi global dan tautan persona mempertahankan `/en/` di URL.
- **Shortcut 1 tidak berfungsi.** Rute kosong untuk persona profesional dianggap falsy, sehingga tombol `1` tidak pernah mengarah ke beranda.
- **Tes regresi.** Ditambahkan pemeriksaan storage bahasa global, shortcut persona, build mandiri, dan tombol baca nanti.

## v5.0.5

Audit dengan konten asli terisi, plus penguatan pipeline build.

### Fitur baru

- **Tombol baca nanti.** Halaman detail catatan dan proyek kini punya tombol "read later", sehingga daftar baca bisa diakses dari konten nyata.

### Peningkatan

- **Build mandiri.** `npm run build` kini membangkitkan token persona, katalog, indeks pencarian, dan salinan persona atau bahasa sebelum kompilasi. Konten baru otomatis terindeks.
- **Generator tangguh.** Loader data beralih ke parser sumber saat berkas data mengimpor gambar lewat alias, sehingga menambah foto proyek tidak lagi merusak build.

### Perbaikan bug

- **Pencarian setelah menambah konten.** Indeks dan katalog dibangun ulang tiap build, tidak bergantung pada berkas lama yang tersimpan.

## v5.0.4

Pembersihan akhir setelah audit interaksi penuh.

### Peningkatan

- **Audit fitur.** Ke-13 kelompok fitur interaktif lolos pada build produksi tanpa error console saat pemakaian normal.
- **Dekode gambar.** Foto galeri didekode secara asinkron agar scroll lebih halus.
- **Hasil generate lebih bersih.** Generator halaman English hanya memakai pemetaan judul yang masih ada.
- **Penamaan template.** Halaman offline, deskripsi updates, dan teks OG persona tidak lagi memakai brand lama.

### Perbaikan bug

- **Aturan placeholder gambar mati.** Gambar lazy kini menerima latar placeholder, bukan selector atribut data yang tidak dipakai.

## v5.0.3

### Perbaikan bug

- **Opsi kontak.** Opsi anggaran kini langsung diterjemahkan saat halaman dimuat, termasuk saat event `astro:page-load` sudah terlebih dahulu berjalan sebelum skrip dieksekusi.

## v5.0.2

Audit mendalam dan optimasi di JavaScript, CSS, konten, serta runtime.

### Perbaikan bug

- **Inisialisasi ganda.** `init()` kini dijaga agar listener, pelacakan kunjungan, dan suara tidak terpasang dua kali saat halaman pertama dibuka.
- **Antrean offline ganda.** Menghapus `porto4:queue` global; kegagalan form kini menulis ke `offlineQueue` terlingkup yang ditangani satu sistem.
- **Slideshow kosong.** Tombol disembunyikan dan render dijaga saat tidak ada foto.
- **Filter galeri kosong.** Navigasi lightbox tidak lagi membagi dengan nol saat filter menghasilkan nol foto.
- **Ketidakcocokan kunci consent.** Banner kini membaca kunci `consent` yang sama dengan hasil migrasi.
- **Tautan terlokalisasi.** Scoping tautan mempertahankan `/en/` saat memberi awalan persona, sehingga halaman persona English tidak rusak.
- **Navigasi persona.** Menu creative dan studio kini mengarah ke rutenya sendiri, bukan ke root.
- **Print CV.** Header halaman tetap tampil saat CV dicetak.
- **Lebar dialog.** Index dialog memakai `100%` bukan `100vw` agar tidak meluap akibat scrollbar.
- **Terjemahan opsi.** Opsi anggaran kontak kini berganti bahasa bersama antarmuka.

### Peningkatan

- **Font termuat.** Space Grotesk yang tidak tersedia diganti Archivo Variable yang sudah terpasang.
- **Token lengkap.** Menambahkan token `--radius-sm` dan `--font-serif`.
- **Gerakan berkurang.** Reveal berbasis scroll dan view transition dinonaktifkan saat reduced motion.
- **Print dan focus.** Page tools, banner consent, dan reading progress disembunyikan saat cetak dan focus mode.
- **Storage stabil.** Hanya membaca kunci yang dimaksud; semua data antrean form terlingkup per persona.
- **Audit runtime.** Menambahkan skrip audit lokal dan memastikan nol error console, nol request gagal, serta nol ID duplikat.

## v5.0.1

### Perbaikan bug

- **Atribut reading mode.** Diubah dari `data-reading` menjadi `data-reading-mode` agar tidak bertabrakan dengan selector tombol daftar baca dan menghapus ketidaksesuaian ARIA pada elemen root.

## v5.0.0

Rilis fitur besar: konten, media, personalisasi, utilitas workspace, berbagi, dan dukungan offline.

### Fitur baru

- **Konten Markdown.** Parsing frontmatter, heading dengan id, blok kode, daftar, dan komponen `Markdown` dengan opsi daftar isi.
- **Fondasi sistem tag.** Field tag bersama lintas jenis konten serta contoh catatan Markdown.
- **Compare slider.** Perbandingan gambar sebelum dan sesudah.
- **Pemilih aksen.** Warna aksen khusus per persona dengan tombol reset.
- **Pemilih pasangan font.** Empat kombinasi font tersimpan per persona.
- **Reading mode.** Tampilan tanpa gangguan dengan tombol di Preferences.
- **Utilitas workspace.** Todo list, habit tracker, quick links, snippet library, focus timer, dan template catatan.
- **Komponen berbagi.** Breadcrumbs dengan JSON-LD, tombol salin kode, page share, QR kontekstual, embed generator, dan tautan hreflang.
- **Antrean form offline.** Draf disimpan dan dikirim saat browser online kembali.
- **Dev tooling.** Proxy Lighthouse, pengecekan tautan eksternal, performance budget, pengecekan gambar, dan scan i18n langsung.

### Peningkatan

- **Versi service worker.** Cache dinaikkan ke `porto-v5`.
- **Print stylesheet.** Semua halaman siap dicetak.
- **Gaya data saver.** Saturasi gambar dikurangi saat mode hemat.
- **Lisensi MIT.** Berkas `LICENSE` dan dokumentasi baru menggantikan pemberitahuan semua hak dilindungi.
- **Akses editor.** Aksen, font, tema, dan bahasa bisa diubah dari Preferences dan command palette.

### Perbaikan bug

- **False positive audit gambar.** Nama file download polos tidak dianggap gambar hilang.
- **Budget proxy Lighthouse.** JavaScript inline diukur per halaman, bukan kumulatif.

## v4.0.0

Bahasa kini tetap dipilih lintas halaman, tab, dan reload, ditambah sejumlah fitur baru.

### Fitur baru

- **Rute bahasa.** Bahasa berasal dari `/en/` di URL, seperti persona. Tombol ganti berpindah ke halaman yang setara.
- **Preset tema.** Light, dark, sepia, midnight, dan high contrast tersedia di Preferences dan command palette.
- **Aksi command palette.** Ganti tema, bahasa, persona, salin tautan, dan export data tanpa meninggalkan keyboard.
- **Catatan cepat.** Workspace menyimpan catatan singkat per persona.
- **Daftar persiapan.** Workspace mencantumkan file yang masih perlu diisi.
- **Export CSV.** Data kunjungan lokal bisa diekspor.
- **Prompt install.** PWA ditawarkan saat browser mendukung.
- **Kartu bagikan.** Kartu bergaya persona dibuat di canvas dan bisa diunduh.
- **Pemeriksaan i18n.** `i18n:parity` memvalidasi kunci dictionary dan props komponen sebelum build.

### Peningkatan

- **Lokalisasi tautan dua arah.** Tautan internal mengikuti bahasa aktif di kedua arah.
- **Penyimpanan ukuran teks.** Ukuran teks kini tersimpan per persona, bukan global.
- **JSON-LD diperluas.** Data terstruktur menyertakan `knowsAbout`.

### Perbaikan bug

- **Bahasa kembali default.** `data-locale` statis tidak lagi menimpa pilihan bahasa yang tersimpan.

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
