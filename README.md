# Portofolio Agil Baratama

Website portofolio pribadi untuk memperkenalkan diri, menampilkan keahlian, riwayat pendidikan, pengalaman, sertifikat, dan karya proyek. Dibuat sebagai tugas akhir jurusan **Pengembangan Perangkat Lunak dan Gim (PPLG)** SMKN 2 Banjarmasin.

- **Website:** https://agilbaratama-portofolio.vercel.app
- **Repository:** https://github.com/tamaaa25/Portofolio
- **CV:** [assets/CV - Agil Baratama.pdf](assets/CV%20-%20Agil%20Baratama.pdf)

## Tujuan

Portofolio ini dibuat agar pengunjung (guru, pembimbing PKL, atau calon klien) dapat dengan cepat melihat:

1. siapa pemiliknya dan bidang yang diminati,
2. keahlian teknis dan nonteknis beserta buktinya,
3. proyek yang pernah dikerjakan beserta teknologi dan prosesnya,
4. pengalaman, sertifikat, dan cara menghubungi.

## Fitur

| Fitur | Keterangan |
|---|---|
| Beranda | Nama, foto profil, bidang minat, dan tombol menuju portofolio/kontak |
| Tentang | Biodata singkat, pendidikan, ringkasan hard skill & soft skill, tautan CV |
| Portofolio | Tab **Proyek / Sertifikat / Penghargaan** dengan filter dan kartu karya |
| Detail proyek | Halaman terpisah berisi deskripsi, teknologi, dan tautan demo |
| Galeri skill | 9 kartu keahlian (HTML, CSS, JavaScript, UI/UX, Git, manajemen proyek, problem solving, team work, adaptability) |
| Pengalaman | Riwayat PKL, organisasi, kepanitiaan, dan lomba |
| Sertifikat | Dokumen sertifikat yang bisa dilihat langsung |
| Kontak | Formulir/tautan email, GitHub, Instagram |
| Komentar | Kolom komentar pengunjung (Supabase, fallback localStorage) |
| Admin | Panel untuk mengelola proyek, sertifikat, pengalaman, dan galeri |
| Mode gelap/terang | Preferensi tema tersimpan di browser |
| Bahasa ID/EN | Seluruh konten dapat diganti bahasa |
| Unduh CV | Tombol membuka CV PDF |
| Responsif | Diuji pada desktop dan smartphone |

## Teknologi

- **HTML5** — struktur halaman (`index.html`)
- **CSS3 + Tailwind utility classes** — tampilan, animasi, dark mode (`style.css`)
- **JavaScript (ES2020+)** — logika aplikasi, routing hash, interaksi (`script.js`)
- **React 18** — komponen antarmuka (di-bundle di dalam `script.js`)
- **Vite** — build tool (terlihat dari komentar modul `// ../simple-src/...`)
- **Supabase** — database komentar dan tabel konten (opsional)
- **AOS** — animasi saat scroll
- **Git & GitHub** — version control dan publikasi source code

## Struktur Folder

```
agilbaratama-portofolio/
├── index.html            # Shell HTML: meta SEO, #root, pemanggilan script
├── style.css             # Seluruh styling, variabel warna, animasi
├── config.js             # Data portofolio + konfigurasi Supabase (edit di sini)
├── script.js             # Aplikasi React hasil build (routing, komponen, logika)
├── SUPABASE_SETUP.sql    # Skrip SQL untuk membuat tabel komentar
├── README.md             # Dokumentasi ini
└── assets/
    ├── CV - Agil Baratama.pdf
    ├── Photo.webp        # Foto profil
    └── uploads/          # Gambar proyek, sertifikat, dan kartu skill (gal-1..9)
```

## Cara Menjalankan

Karena aplikasi memakai routing berbasis hash dan fetch relatif, jalankan lewat server lokal (bukan double-click `index.html`):

```bash
# dari folder proyek
python3 -m http.server 8080
# lalu buka http://localhost:8080
```

Atau gunakan ekstensi Live Server di VS Code.

## Alur Data dan Peta Kode

1. `index.html` memuat `config.js` lalu `script.js` dan menyediakan `<div id="root">`.
2. `config.js` mengisi `window.PORTFOLIO_CONFIG` — berisi `projects`, `certificates`, `experiences`, `gallery_photos`, `comments`, dan kredensial Supabase.
3. `script.js` merender seluruh antarmuka React ke `#root` dan membaca data dari `window.PORTFOLIO_CONFIG`.
4. Jika Supabase dikonfigurasi, data komentar dan galeri diambil dari Supabase; jika tidak, dipakai data lokal dari `config.js`.

Titik penting di `script.js` (cari teks berikut):

| Yang dicari | Fungsi |
|---|---|
| `from("gallery_photos")` | Pengambilan data galeri dari Supabase |
| `function h8(` | Komponen carousel galeri/coverflow |
| `"id": "About"` | Bagian Tentang Saya, termasuk ringkasan skill |
| `"id": "Portofolio-Gallery"` | Bagian portofolio dengan tab Proyek/Sertifikat/Penghargaan |
| `R7 = $["memo"]` | Komponen logo/ikon pengalaman |
| `portfolio-lang-change` | Mekanisme pergantian bahasa ID/EN |

## Mengubah Data Portofolio

Semua konten statis ada di `config.js`, tanpa perlu menyentuh `script.js`:

```js
projects: [
  { id: 1, title: '...', description: '...', img: 'assets/uploads/...',
    tech_stack: ['HTML', 'CSS'], link: 'https://...', github: 'https://...' }
],
gallery_photos: [
  { id: 1, image_url: 'assets/uploads/gal-1.jpeg' }
]
```

## Supabase (opsional)

1. Buat project di https://supabase.com/dashboard.
2. Jalankan isi `SUPABASE_SETUP.sql` di SQL Editor.
3. Isi `supabaseUrl` dan `supabaseKey` (publishable/anon key) di `config.js`.

> Jangan pernah memakai **service_role key** di frontend. Hanya anon/publishable key yang boleh ada di repo publik.

## Catatan Teknis

- `script.js` adalah **production build** dari proyek Vite. Source asli (komponen `.jsx`) dikelola terpisah; file build di-minify sehingga nama variabel tampak acak (`_0x...`). Ini normal untuk hasil build, bukan kode yang ditulis manual.
- `style.css` berisi styling yang sudah dirapikan dan diberi komentar per bagian.
- Semua gambar berada di `assets/uploads/` dan sudah dikompres agar halaman tetap ringan.
- Tidak ada data pribadi sensitif (NIK, alamat lengkap, kata sandi, token) yang ditampilkan di halaman.

## Kredit

- React, Vite, dan Supabase — library open source dengan lisensi masing-masing.
- Ikon dan ilustrasi berasal dari pustaka ikon open source serta aset pribadi.
- Template/layout dikembangkan ulang untuk kebutuhan portofolio ini.

## Lisensi

Kode boleh dipelajari untuk keperluan belajar. Konten pribadi (foto, CV, sertifikat, dan data diri) tidak boleh dipakai ulang tanpa izin.
