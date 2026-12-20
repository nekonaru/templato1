<div align="center">
  <h1>Templato1: Starter Portofolio Multi Persona</h1>
  <p><b>Sajikan portofolio profesional dan kreatif dengan halaman dwibahasa,<br/>
  gambar yang dioptimalkan, dan navigasi ramah keyboard. Tidak perlu akun.</b></p>

  <a href="https://github.com/your-username/templato1/releases"><img src="https://img.shields.io/github/v/release/your-username/templato1?style=flat-square&color=blue" alt="Rilis" /></a>
  <a href="https://github.com/your-username/templato1/actions/workflows/ci.yml"><img src="https://github.com/your-username/templato1/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/Astro-7.4-7C3AED?style=flat-square&logo=astro&logoColor=white" alt="Astro" />
  <img src="https://img.shields.io/badge/Platform-Web-0052CC?style=flat-square" alt="Platform" />
  <img src="https://img.shields.io/badge/Lisensi-MIT-blue?style=flat-square" alt="Lisensi" />
  <img src="https://img.shields.io/badge/Status-Aktif-brightgreen?style=flat-square" alt="Status" />
</div>

<br />

[English](README.md) | **Bahasa Indonesia**

> [!NOTE]
> Ini adalah starter kosong. Tambahkan identitas, proyek, foto, dan catatan Anda sendiri sebelum dipublikasikan.

---

## Daftar Isi

- [Tentang](#tentang)
- [Fitur](#fitur)
- [Persyaratan](#persyaratan)
- [Instalasi](#instalasi)
- [Penggunaan](#penggunaan)
- [Bahasa Tampilan](#bahasa-tampilan)
- [Struktur Proyek](#struktur-proyek)
- [Pengembangan](#pengembangan)
- [Pengujian](#pengujian)
- [Keamanan](#keamanan)
- [Integrasi Berkelanjutan](#integrasi-berkelanjutan)
- [FAQ](#faq)
- [Penulis](#penulis)
- [Menambahkan Konten](#menambahkan-konten)
- [Lisensi](#lisensi)

---

## Tentang

**Templato1** adalah starter portofolio dwibahasa berbasis Astro. Tersedia tiga persona yang terisolasi dalam satu basis kode: beranda profesional, zine kreatif, dan konsol studio. Semua konten kosong dan setiap nilai identitas adalah placeholder.

Konten disimpan dalam file data bertipe dan koleksi JSON. Gambar dioptimalkan saat build, dan antarmuka mendukung Bahasa Indonesia serta English di setiap halaman.

> _"Tiga identitas, satu sistem, tanpa kode ganda."_

---

## Fitur

### Halaman

| Fitur | Deskripsi |
|-------|-----------|
| **Tiga beranda** | CV profesional, zine kreatif, dan konsol studio pada rute terpisah |
| **Halaman konten** | Tentang, pendidikan, keahlian, proyek, galeri, catatan, karya, manifesto, dan lainnya |
| **Empty state** | Setiap daftar menjelaskan apa yang harus ditambah dan file mana yang diedit |
| **Kontak** | Form dengan honeypot, fallback email, tombol salin, dan tautan sosial |
| **Ruang kerja** | Koleksi, preferensi, widget, ekspor, impor, transfer, dan reset per persona |
| **Tag** | Indeks tag global dan halaman per tag untuk proyek, catatan, karya, dan foto |
| **Catatan Markdown** | Tabel, callout, footnote, task list, dan highlighting kode ringan |

### Mesin konten

| Fitur | Deskripsi |
|-------|-----------|
| **Draft dan jadwal** | Entri dengan `draft: true` atau `publishAt` di masa depan tidak ikut build produksi |
| **Navigasi seri** | Tautan sebelumnya dan berikutnya antar catatan dalam satu seri |
| **Konten terkait** | Saran berdasarkan tag dan kategori yang sama |
| **Posisi baca** | Lanjutkan dari tempat terakhir di setiap catatan, per persona |
| **Scroll spy daftar isi** | Bagian aktif disorot saat menggulir |
| **Feed per tag** | RSS per tag selain feed catatan utama |

### Media

| Fitur | Deskripsi |
|-------|-----------|
| **Layout galeri** | Mode kisi, masonry, dan rata, diingat per persona |
| **Peta foto** | Latitude dan longitude opsional digambar pada peta SVG sederhana |
| **Alat lightbox** | Fullscreen, unduh, bagikan, zoom, dan navigasi keyboard |
| **Kontrol slideshow** | Putar, jeda, dan interval yang bisa dipilih |

### Antarmuka

| Fitur | Deskripsi |
|-------|-----------|
| **Persona terisolasi** | Tiap rute menyimpan state, tautan, navigasi, dan identitas visualnya sendiri |
| **Ganti persona** | Kontrol di header membuka dialog dengan tiga tujuan eksplisit |
| **Kontrol tema** | Preset terang, gelap, sepia, midnight, dan kontras, plus aksen dan pasangan font khusus |
| **UI dwibahasa** | Teks Indonesia dan English berganti tanpa memuat ulang halaman, dan pilihan bertahan saat navigasi dan buka tab |
| **Palette perintah** | Ctrl atau Cmd ditambah K membuka pencarian dengan panah, riwayat per persona, dan prefix `>`, `/`, `#` |
| **Personalisasi** | Reading mode, densitas, pemilih aksen, pasangan font, dan editor shortcut |
| **Gerakan berkurang** | Animasi kembali ke keadaan akhir saat sistem meminta lebih sedikit gerakan |

### Teknis

| Fitur | Deskripsi |
|-------|-----------|
| **Gambar saat build** | Output WebP dengan lazy loading dan dimensi tersimpan |
| **Token desain** | Satu config persona menghasilkan warna, spasi, skala tipografi, radius, dan gerakan |
| **Data bertipe** | Profil, proyek, galeri, catatan, linimasa, dan skill disimpan dalam modul bertipe |
| **Alat authoring** | Buat entri baru dan periksa slug serta referensi gambar |
| **SEO dan feed** | URL kanonik, tag Open Graph, skema Article dan Person, hreflang, sitemap per persona, robots, dan RSS |
| **Gerbang otomatis** | Pemeriksaan tipe, tes dengan cakupan, paritas i18n, build, scoping tautan, pemindaian tanda baca dan rahasia, pengecekan tautan, aksesibilitas, meta, dan performa |

---

## Persyaratan

| Dependensi | Versi Minimum | Catatan |
|------------|---------------|---------|
| **Node.js** | 24 | Diperlukan untuk build dan pratinjau lokal |
| **npm** | 11 | Terbundel bersama Node.js 24 |

> [!TIP]
> Kamu tidak perlu memasang Node lokal hanya untuk membaca situs. Buka versi yang sudah di-hosting.

### Belum pernah memakai terminal? Mulai di sini

<details>
<summary><b>Cara membuka terminal di Windows</b></summary>

1. Tekan tombol **Windows**, ketik `PowerShell`, lalu tekan **Enter**
2. Jendela biru akan terbuka. Di situlah kamu mengetik perintah
3. Setiap perintah `npm ...` atau `git ...` dalam panduan ini diketik di jendela itu, lalu diakhiri **Enter**

</details>

---

## Instalasi

### Opsi A: Buka situs yang sudah di-hosting

1. Buka `https://your-username.github.io/templato1/`
2. Pakai kontrol di header untuk mengganti persona, tema, dan bahasa

### Opsi B: Build dari sumber untuk pengembangan

#### 1. Ambil kode proyek

<details>
<summary><b>Saya sudah punya Git</b></summary>

```bash
git clone https://github.com/your-username/templato1.git
cd templato1
```

</details>

<details>
<summary><b>Saya tidak punya Git</b></summary>

1. Buka halaman repositori di GitHub
2. Klik tombol hijau **`Code`**, pilih **`Download ZIP`**
3. Ekstrak ZIP ke folder pilihanmu
4. Di terminal, masuk ke folder hasil ekstraksi

```bash
cd Downloads/templato1-main
```

</details>

#### 2. Pasang dependensi dan verifikasi

```bash
npm ci
npm run verify
```

> [!IMPORTANT]
> `npm run verify` harus selesai tanpa error dan semua tes lulus.

#### 3. Jalankan situs

```bash
npm run dev
```

Buka URL lokal yang ditampilkan Astro. Pakai `npm run build` dan `npm run preview` untuk memeriksa hasil produksi.

---

## Penggunaan

### Pertama kali

1. Buka halaman beranda dan pilih persona lewat tombol di header
2. Ganti tema atau bahasa lewat tombol di sebelahnya
3. Tekan Ctrl atau Cmd ditambah K untuk membuka palette perintah

> [!NOTE]
> Preferensi disimpan di browser. Tidak perlu akun.

### Penggunaan sehari-hari

- Filter **Proyek** menurut kategori dan buka halaman detail
- Filter **Galeri** dan jelajahi foto dengan tombol panah atau geseran
- Baca **Catatan** dan bagikan feed RSS
- Salin alamat email atau unduh CV dari header dan footer

---

## Bahasa Tampilan

Antarmuka tersedia dalam **Bahasa Indonesia** dan **English**.

1. Klik tombol **ID** di header
2. Label berubah menjadi **EN** dan semua teks dwibahasa berganti bahasa
3. Pilihan disimpan antarsesi

---

## Struktur Proyek

```
templato1/
├── .github/
│   └── workflows/
│       ├── ci.yml                 # tipe, tes, build, pemindaian
│       └── deploy.yml             # deployment GitHub Pages
├── public/                        # favicon, CV, gambar OG, robots
├── scripts/                       # skrip migrasi dan verifikasi
├── src/
│   ├── assets/                    # gambar sumber, dioptimalkan saat build
│   ├── components/                # layout, header, footer, kartu, dialog
│   ├── data/                      # profil, proyek, galeri, catatan, skill
│   ├── i18n/                      # kamus UI
│   ├── pages/                     # rute dan endpoint RSS
│   ├── scripts/                   # interaksi sisi klien
│   ├── styles/                    # token desain dan CSS global
│   └── types.ts                   # tipe konten bersama
├── test/                          # tes konten dan struktur
├── astro.config.mjs               # URL situs dan path dasar
├── README.md                      # dokumentasi utama (English)
└── README.id.md                   # dokumentasi (Bahasa Indonesia)
```

---

## Pengembangan

### Mengubah konten

1. Edit berkas yang sesuai di `src/data/`
2. Jalankan `npm run verify`
3. Commit perubahan dengan pesan `docs:` atau `feat:`

### Mengubah gaya visual

1. Edit `src/styles/tokens.css` untuk warna, spasi, tipografi, dan gerakan
2. Edit `src/styles/global.css` untuk gaya komponen bersama
3. Jalankan `npm run dev` dan periksa kedua tema serta kedua persona

> [!WARNING]
> Berkas `src/data/gallery.ts` dan `src/data/notes.ts` dibuat oleh `npm run migrate`. Ubah skrip migrasi atau situs sumber, jangan mengeditnya langsung.

---

## Pengujian

Verifikasi sebelum setiap push, semua perintah harus bersih:

```bash
npm run verify
npm run build && npm run links
```

| Pemeriksaan | Persyaratan |
|-------------|-------------|
| `npm run check` | Nol diagnostik TypeScript dan Astro |
| `npm test` | Semua tes lulus dengan cakupan minimal sesuai konfigurasi |
| `npm run build` | Output statis build tanpa error |
| `npm run lint:dash` | Tidak ada em dash atau en dash dalam berkas sumber |
| `npm run links` | Tidak ada tautan internal rusak pada hasil build |
| `npm run lint:secrets` | Tidak ada pola kredensial di repositori |
| `npm run audit:a11y` | Urutan judul, label, dan alt teks pada situs hasil build |
| `npm run audit:meta` | Judul unik plus canonical, OG, hreflang, dan lang di setiap halaman |
| `npm run i18n:parity` | Setiap kunci UI ada di kedua bahasa |
| `npm run audit:perf` | Ukuran JS dan berkas tetap dalam batas |
| `npm run audit:lighthouse` | Pemeriksaan proxy bergaya Lighthouse pada halaman utama |
| `npm run validate:content` | Tidak ada slug, id duplikat, atau referensi gambar hilang |

Aturan lint dijalankan lewat skrip di `package.json` dan hook pre-commit yang dipasang dengan `node scripts/install-hooks.mjs`.

---

## Keamanan

Situs ini tidak memiliki akun atau penyimpanan di sisi server. Input form divalidasi di browser, honeypot membuang kiriman otomatis, rahasia dipindai sebelum setiap commit, dependensi diaudit di CI, dan situs yang dipublikasikan disajikan lewat HTTPS.

> [!NOTE]
> Untuk melaporkan kerentanan, pakai jalur privat yang dijelaskan di [`SECURITY.md`](SECURITY.md).

---

## Integrasi Berkelanjutan

| Workflow | Tujuan |
|----------|--------|
| `ci.yml` | Tipe, tes, build, tanda baca, tautan, rahasia, dan dependensi |
| `deploy.yml` | Build dan publikasikan situs ke GitHub Pages dari `main` |

Aktifkan GitHub Pages di pengaturan repository dan pilih GitHub Actions sebagai sumber sebelum deploy pertama. `netlify.toml` disertakan sebagai target deployment alternatif.

---

## FAQ

<details>
<summary><b>Mengapa ada dua persona?</b></summary>

Situs lama memiliki dua portofolio terpisah. Sekarang keduanya memakai satu basis kode, dan tombol persona mengubah aksen serta potret tanpa situs kedua.

</details>

<details>
<summary><b>Apakah form kontak menyimpan pesan?</b></summary>

Tidak ada backend yang dikonfigurasi secara default. Form membuka email dengan isi yang sudah terisi. Setel `PUBLIC_FORM_ENDPOINT` ke layanan form tepercaya untuk mengirim pesan lewat HTTP.

</details>

<details>
<summary><b>Dari mana asal foto-foto itu?</b></summary>

Foto tersebut dimigrasikan dari portofolio lama dan disimpan di `src/assets/galeri`. Astro mengubahnya menjadi WebP saat build.

</details>

---

## Penulis

<div align="center">

| [![Nicolas Dwi Dharma](https://github.com/nekonaru.png?size=100)](https://github.com/nekonaru) |
|:---:|
| **Nicolas Dwi Dharma** |
| [github.com/nekonaru](https://github.com/nekonaru) |

</div>

---

## Menambahkan Konten

Pakai skrip penulisan untuk menambah entri tanpa mengedit sintaks array secara manual.

```bash
npm run scaffold -- project nama-proyek
npm run scaffold:interactive
npm run content:status
npm run content:preview
npm run validate:content
npm run audit:a11y
```

`npm run scaffold` menambahkan entri minimal ke berkas yang sesuai dan menolak slug atau id yang duplikat. Jenis yang didukung: `project`, `note`, `photo`, `service`, `episode`, `video`, `lab-note`, `case-study`.

| Jenis | Berkas |
|-------|--------|
| `project` | `src/data/projects.ts` |
| `note` | `src/data/notes.ts` |
| `photo` | `src/data/gallery.ts` |
| `service` | `src/content/services.json` |
| `episode` | `src/content/episodes.json` |
| `video` | `src/content/videos.json` |
| `lab-note` | `src/content/labNotes.json` |
| `case-study` | `src/content/caseStudies.json` |

Ganti nilai placeholder pada entri baru dengan konten Anda sendiri. Simpan gambar di `src/assets/` dan perbarui impor di berkas data. Contoh entri untuk setiap koleksi ada di `examples/`. Folder tersebut hanya dokumentasi dan tidak diimpor saat build.

Field opsional pada sebagian besar entri: `tags` (array string, menggerakkan halaman tag, konten terkait, dan feed tag), `draft: true` (disembunyikan dari build produksi), dan `publishAt` (tanggal ISO, disembunyikan sampai tanggal itu). Foto galeri juga menerima `album`, `camera`, `date`, `location`, `lat`, dan `lng`.

`npm run scaffold:interactive` menanyakan jenis dan slug. `npm run content:status` melaporkan koleksi yang masih kosong. `npm run content:preview` menulis pratinjau HTML mandiri ke `preview/` yang diabaikan git. `npm run validate:content` memeriksa slug dan id duplikat, referensi gambar di `src/assets/`, dan koleksi JSON di `src/content/`. `npm run audit:a11y` memeriksa urutan judul, label, dan alt teks pada situs hasil build. Jalankan semuanya sebelum setiap commit.

---

## Lisensi

MIT. Lihat [LICENSE](LICENSE).
