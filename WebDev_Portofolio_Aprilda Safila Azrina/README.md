# Portfolio 2026 — Aprilda Safila Azrina

Website portofolio bertema Y2K (langit biru, aksen hijau limau, pink pastel) yang menampilkan profil, resume, daftar proyek, dan dokumentasi organisasi. Dibuat untuk Website Development Assignment (Soal 2: Studi Kasus I).

Tata letak terinspirasi dari portofolio Kero Kotaro (Behance).

## Teknologi

- HTML5 semantik
- CSS native (design tokens, layout, komponen)
- Vanilla JavaScript (tanpa framework, tanpa backend)
- Google Fonts: Bagel Fat One, Fraunces, Silkscreen, Plus Jakarta Sans

## Fitur

- Navbar melayang (fixed) dengan penanda menu aktif dan menu hamburger di layar kecil
- Table of Contents interaktif yang melompat ke proyek terkait
- Filter kategori proyek dan modal detail proyek
- Animasi scroll reveal (menghormati `prefers-reduced-motion`)
- Responsif untuk desktop, tablet, dan mobile
- Aksesibilitas: skip link, landmark, heading berurutan, fokus keyboard terlihat

## Cara menjalankan

Tidak perlu instalasi. Pilih salah satu:

1. Buka `index.html` langsung di browser, atau
2. Jalankan server lokal agar lebih stabil:

```bash
npx serve .
# atau
python -m http.server 8000
```

Lalu buka alamat yang ditampilkan di terminal.

## Struktur proyek

```
index.html            Kerangka halaman (HTML semantik)
css/
  tokens.css          Warna, tipografi, radius, motion
  layout.css          Container dan band latar
  components.css      Komponen tiap section, navbar, modal
js/
  data.js             Seluruh konten portofolio (edit di sini)
  render.js           Fungsi render per section dari data
  main.js             Interaksi: navbar, filter, modal, scroll reveal
assets/images/        Foto profil, gambar proyek, dokumentasi
```

## Mengubah konten

Semua teks, proyek, dan tautan ada di `js/data.js`. Untuk menambah proyek, tambahkan objek baru pada array `projects` dan satu entri pada `tableOfContents.nodes`.
