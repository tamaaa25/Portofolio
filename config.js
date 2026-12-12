/**
 * ============================================================================
 * KONFIGURASI PORTOFOLIO & SUPABASE - AGIL BARATAMA
 * ============================================================================
 * File ini berisi pengaturan Supabase (untuk fitur komentar) dan data
 * portofolio (project, sertifikat, pengalaman, galeri) agar mudah diedit
 * tanpa harus menyentuh file script.js.
 */

window.PORTFOLIO_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. KONFIGURASI SUPABASE (KOMENTAR)
  // --------------------------------------------------------------------------
  // Cara mendapatkan URL & API Key:
  // 1. Buka dashboard project Supabase kamu (https://supabase.com/dashboard)
  // 2. Masuk ke menu: Project Settings -> API
  // 3. Salin "Project URL" ke supabaseUrl
  // 4. Salin "anon / public" key (atau "Publishable key") ke supabaseKey
  // 5. Jalankan SQL di file SUPABASE_SETUP.sql pada menu SQL Editor di Supabase
  //
  // Catatan: Selama masih berisi nilai placeholder di bawah ini, komentar akan
  // berjalan dalam mode lokal (tersimpan di localStorage browser saja).
  supabaseUrl: 'https://mrfvkmoetuocbjwqvewv.supabase.co',
  supabaseKey: 'sb_publishable_BwquQVgN3orvzmY_CPIt7w_veudTQ4T',

  // File CV yang dibuka saat tombol Download/View CV diklik
  cvFile: 'assets/CV - Agil Baratama.pdf'
};

// ----------------------------------------------------------------------------
// 2. DATA PORTOFOLIO (PROJECTS, SERTIFIKAT, PENGALAMAN, GALERI)
// ----------------------------------------------------------------------------
window.__CLONE_DATA__ = {
  projects: [
    {
      id: 1,
      title: 'Goat Production',
      description: 'Goat Production adalah website agensi pembuatan game edukasi yang saya kelola sendiri dan sudah di-hosting secara publik. Halaman ini menampilkan game karya saya yang dapat dimainkan langsung di dalam browser dengan mode fullscreen, katalog paket layanan (Free Trial, Basic, Standard, Premium), serta kalkulator estimasi harga paket.\n\nProyek ini melatih saya membangun produk digital yang tidak hanya berfungsi sebagai portofolio, tetapi juga siap menawarkan jasa kepada calon klien.',
      description_en: 'Goat Production is an educational game agency website that I manage myself and have hosted publicly. The page features my games playable directly in the browser with a fullscreen mode, a service package catalog (Free Trial, Basic, Standard, Premium), and a package price estimator.\n\nThis project trained me to build a digital product that works not only as a portfolio, but also as a ready-to-offer service for potential clients.',
      img: 'assets/uploads/Web Agensi.webp',
      tech_stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
      features: ['Game dapat dimainkan langsung di browser', 'Mode fullscreen', 'Katalog paket layanan', 'Kalkulator estimasi harga'],
      link: 'https://tamaaa25.github.io/Goat-Production/',
      github: 'https://github.com/tamaaa25/Goat-Production',
      is_published: true,
      order_index: 0,
      created_at: '2026-01-01T00:00:00+00:00'
    },
    {
      id: 2,
      title: 'Berburu Bola Naga',
      description: 'Berburu Bola Naga adalah game edukasi berbasis Scratch yang dirancang untuk membantu anak usia PAUD mengenal angka 1–7 melalui permainan interaktif dan menyenangkan.\n\nGame ini memiliki empat chapter pembelajaran dengan mekanisme yang berbeda, serta satu Special Chapter sebagai tantangan tambahan.\n\nPada chapter pertama, pemain menyusun angka 1–7 ke papan tulis seperti puzzle. Chapter kedua mengajak pemain memilih balon dengan angka yang sesuai dengan soal. Pada chapter ketiga, pemain mencocokkan angka dengan jumlah bintang, sedangkan chapter keempat mengajak pemain berburu bola naga berdasarkan jumlah bintang di dalamnya.\n\nSelain mode pembelajaran, terdapat Special Chapter yang dapat dibuka setelah menyelesaikan Chapter 4 dengan memasukkan kode akses yang tersedia. Dalam mode ini, pemain harus menghindari angka ganjil atau genap sesuai instruksi selama satu menit, kemudian menghadapi Frieza dalam tiga wujud berbeda.',
      description_en: 'Berburu Bola Naga (Dragon Ball Hunt) is a Scratch-based educational game designed to help early childhood (PAUD) children learn the numbers 1–7 through interactive and fun play.\n\nThe game features four learning chapters with different mechanics, plus a Special Chapter as an extra challenge.\n\nIn the first chapter, players arrange the numbers 1–7 on a whiteboard like a puzzle. The second chapter has players pick balloons with numbers that match the question. In the third chapter, players match numbers to the number of stars, while the fourth chapter has players hunt dragon balls based on the number of stars inside them.\n\nBeyond the learning mode, there is a Special Chapter that can be unlocked after completing Chapter 4 by entering the available access code. In this mode, players must avoid odd or even numbers according to the instructions for one minute, then face Frieza in three different forms.',
      img: 'assets/uploads/Berburu Bola Naga.webp',
      tech_stack: ['Scratch', 'Canva', 'Gemini', 'Claude', 'Chat GPT'],
      features: [],
      link: 'https://scratch.mit.edu/projects/1375821049',
      github: '',
      is_published: true,
      order_index: 1,
      created_at: '2026-01-01T00:00:00+00:00'
    },
    {
      id: 3,
      title: 'Ngawi Fighter',
      description: 'Ngawi Fighter adalah game fighting bertema pencak silat yang mengadaptasi sistem pertarungan, perolehan poin, dan aturan dari pertandingan pencak silat. Game ini dibuat sebagai proyek eksperimen dan hiburan menggunakan bantuan Claude AI dalam proses pengembangannya.\n\nGame ini menghadirkan tiga karakter unik, yaitu Rusdi Firngawi, Amba Tu Kang, dan Fuad Spartan. Tersedia dua mode permainan, yaitu Tournament Mode untuk mengikuti rangkaian pertandingan dan Free Play untuk bermain secara bebas.\n\nSelain itu, pemain dapat memilih tiga tingkat kesulitan yang disesuaikan dengan kategori usia dalam pencak silat, yaitu Dini (Easy), Remaja (Medium), dan Dewasa (Hard). Setiap tingkat kesulitan menawarkan tantangan pertarungan yang berbeda.',
      description_en: 'Ngawi Fighter is a pencak silat-themed fighting game that adapts the combat system, scoring, and rules of pencak silat matches. The game was created as an experimental and entertainment project with the help of Claude AI during its development.\n\nThe game features three unique characters: Rusdi Firngawi, Amba Tu Kang, and Fuad Spartan. There are two game modes: Tournament Mode to play through a series of matches and Free Play to play freely.\n\nPlayers can also choose from three difficulty levels based on the age categories in pencak silat: Dini (Easy), Remaja (Medium), and Dewasa (Hard). Each difficulty level offers a different fighting challenge.',
      img: 'assets/uploads/Ngawi Fighter.webp',
      tech_stack: ['Scratch', 'Claude', 'Chat GPT', 'Canva'],
      features: [],
      link: 'https://scratch.mit.edu/projects/1397618176',
      github: '',
      is_published: true,
      order_index: 2,
      created_at: '2026-01-01T00:00:00+00:00'
    }
  ],

  certificates: [
    {
      id: 1,
      title: 'Belajar Dasar Manajemen Proyek',
      img: 'assets/uploads/Belajar Dasar Manajemen Proyek.webp',
      category: 'keahlian',
      created_at: '2026-01-01T00:00:00+00:00'
    }
  ],

  experiences: [
    // Format data pengalaman (sesuai yang dibaca aplikasi):
    // { id, company, role, year, logo, subtitle, tag }
    // - company : nama perusahaan / organisasi
    // - role    : posisi / peran
    // - year    : periode, contoh '2026 - Sekarang'
    // - logo    : path gambar logo (opsional)
    // - subtitle & tag : keterangan tambahan (opsional)
    {
      id: 1,
      company: 'Goat Production',
      role: 'Founder & Game Developer',
      year: '2026 - Sekarang',
      logo: 'assets/uploads/exp-apgw.jpg',
      subtitle: 'Agensi pembuatan game edukasi dan web interaktif',
      tag: 'Wirausaha Digital'
    }
  ],

  // KRUSIAL: field `title` pada tiap foto galeri dipakai aplikasi sebagai
  // teks alt gambar DAN teks sr-only (screen-reader-only) di dalam kartu.
  // Foto-foto ini adalah KARTU SKILL (bukan foto dekoratif), jadi title
  // wajib diisi transkripsi teks kartunya agar skill terbaca oleh screen
  // reader, mesin pencari, dan AI (Gemini/ChatGPT/Claude) yang menilai
  // portofolio — tanpa menimpa tampilan foto di carousel. Jangan dikosongkan.
  gallery_photos: [
    { id: 9, image_url: 'assets/uploads/gal-9.jpeg', title: 'Soft Skill — Adaptability: Terbuka terhadap perubahan; mampu menghadapi situasi baru; mempelajari hal-hal yang berbeda; menyesuaikan diri dengan lingkungan.', created_at: '2026-10-12T13:39:21.169534+00:00' },
    { id: 8, image_url: 'assets/uploads/gal-8.jpeg', title: 'Soft Skill — Team Work: Berkolaborasi dalam sebuah tim; menghargai pendapat orang lain; berbagi tugas dan tanggung jawab; mencapai tujuan bersama.', created_at: '2026-10-12T13:39:13.845212+00:00' },
    { id: 7, image_url: 'assets/uploads/gal-7.jpeg', title: 'Soft Skill — Problem Solving: Mengidentifikasi suatu permasalahan; menganalisis penyebab masalah; mencari solusi yang tepat; mengevaluasi hasil penyelesaian.', created_at: '2026-09-22T02:55:05.246345+00:00' },
    { id: 6, image_url: 'assets/uploads/gal-6.jpeg', title: 'Hard Skill — Dasar Manajemen Proyek: Memahami tahapan sebuah proyek; menyusun rencana dan tujuan; mengatur waktu dan prioritas; memantau progres pekerjaan.', created_at: '2026-09-22T02:54:44.978109+00:00' },
    { id: 5, image_url: 'assets/uploads/gal-5.jpeg', title: 'Hard Skill — Git & GitHub: Mengelola versi kode program; memahami dasar Git dan GitHub; menyimpan proyek secara daring; mengelola perubahan kode.', created_at: '2026-09-22T02:53:57.149102+00:00' },
    { id: 4, image_url: 'assets/uploads/gal-4.jpeg', title: 'Hard Skill — UI/UX Design: Memahami kebutuhan pengguna; merancang antarmuka yang intuitif; menyusun layout dan komponen; memperhatikan pengalaman pengguna.', created_at: '2026-09-22T02:53:44.828173+00:00' },
    { id: 3, image_url: 'assets/uploads/gal-3.jpeg', title: 'Hard Skill — JavaScript: Mempelajari dasar pemrograman; menggunakan variabel dan fungsi; mengelola interaksi halaman web; membuat website lebih dinamis.', created_at: '2026-09-22T02:53:34.096229+00:00' },
    { id: 2, image_url: 'assets/uploads/gal-2.jpeg', title: 'Hard Skill — CSS (Cascading Style Sheets): Mengatur tampilan halaman web; menggunakan Flexbox dan Grid; mengatur warna, ukuran, dan layout; membuat desain responsif.', created_at: '2026-09-22T02:53:23.896349+00:00' },
    { id: 1, image_url: 'assets/uploads/gal-1.jpeg', title: 'Hard Skill — HTML (HyperText Markup Language): Menyusun struktur halaman web; menggunakan berbagai elemen HTML; membuat form dan navigasi; membangun fondasi website.', created_at: '2026-09-22T02:53:10.246696+00:00' }
  ],

  comments: [],
  pinned_comments: []
};
