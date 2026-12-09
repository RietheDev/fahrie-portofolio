/**
 * ============================================================================
 * DATA PORTOFOLIO FAHRIE (RietheDev)
 * ============================================================================
 * Panduan kustomisasi cepat:
 * 1. Ubah `email` di bawah ini dengan alamat email aktif Anda.
 * 2. Sesuaikan `roles` untuk daftar peran yang tampil pada animasi hero.
 * 3. Tambah atau sunting daftar karya di `projects`:
 *    - `category`: pilih salah satu dari "web", "ui", atau "tools".
 *    - `motif`: pilih pola SVG bawaan ("grid", "waves", "code", "layers", "terminal", "spark").
 *    - `demoUrl`: isi URL pratinjau/demo atau `null` jika tidak ada.
 * 4. Perbarui keahlian di `skills` (nilai `level` antara 0-100).
 * 5. Perbarui riwayat peran & perjalanan belajar di `experience`.
 *
 * File ini dimuat sebagai classic script (tanpa import/export) agar berjalan
 * lancar baik di GitHub Pages maupun saat dibuka langsung via file://.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // Placeholder email — ganti dengan email pribadi Fahrie sebelum dipublikasikan
  email: 'fahrie@riethedev.dev',

  // Informasi profil ringkas
  profile: {
    name: 'Fahrie',
    handle: 'RietheDev',
    githubUrl: 'https://github.com/RietheDev',
    location: 'Indonesia',
  },

  // Daftar peran untuk teks animasi pada bagian Hero (#typing-role)
  roles: [
    'Full-Stack Web Developer',
    'Frontend Craftsperson',
    'UI/UX Enthusiast',
    'JavaScript Engineer',
  ],

  // Daftar proyek unggulan (2 proyek per kategori: "web", "ui", "tools")
  projects: [
    {
      id: 'loka-workspace',
      title: 'Loka Workspace',
      category: 'web',
      categoryLabel: 'Aplikasi Web',
      year: '2025',
      shortDesc:
        'Aplikasi manajemen proyek kolaboratif dengan papan kanban interaktif, filter cepat, dan dukungan kerja offline.',
      fullDesc:
        'Loka Workspace dirancang untuk tim produk kecil yang membutuhkan alur kerja ringkas tanpa kompleksitas berlebih. Mendukung sinkronisasi tugas lintas perangkat, pintasan keyboard menyeluruh, serta penyimpanan lokal agar tetap responsif bahkan saat koneksi tidak stabil.',
      highlights: [
        'Arsitektur state modular dengan performa render stabil di bawah 16ms untuk ratusan kartu tugas.',
        'Dukungan drag-and-drop yang aksesibel penuh menggunakan pointer maupun navigasi keyboard.',
        'Penyimpanan offline-first berbasis IndexedDB lengkap dengan pemulihan perubahan otomatis.',
      ],
      tags: ['JavaScript', 'HTML5', 'CSS Grid', 'IndexedDB'],
      accent: 'linear-gradient(135deg, #102129 0%, #1a3d47 55%, #2a6a73 100%)',
      motif: 'grid',
      repoUrl: 'https://github.com/RietheDev',
      demoUrl: '#projects',
    },
    {
      id: 'karsa-storefront',
      title: 'Karsa Storefront',
      category: 'web',
      categoryLabel: 'Aplikasi Web',
      year: '2024',
      shortDesc:
        'Etalase e-commerce ringan berperforma tinggi dengan pencarian instan, keranjang persisten, dan skor Lighthouse 98+.',
      fullDesc:
        'Karsa Storefront dibangun untuk brand lokal yang mengutamakan kecepatan muat di jaringan seluler. Menggabungkan markup semantik yang ramah SEO, penyaringan katalog multi-kriteria, dan alur checkout ringkas yang memangkas hambatan transaksi.',
      highlights: [
        'First Contentful Paint di bawah 0,9 detik pada simulasi jaringan seluler 4G lambat.',
        'Keranjang belanja persisten dengan validasi ketersediaan dan estimasi ongkir dinamis.',
        'Struktur HTML semantik dan metadata terstruktur untuk visibilitas pencarian organik.',
      ],
      tags: ['TypeScript', 'Node.js', 'REST API', 'Responsive UI'],
      accent: 'linear-gradient(135deg, #241811 0%, #4d301d 55%, #8a562c 100%)',
      motif: 'waves',
      repoUrl: 'https://github.com/RietheDev',
      demoUrl: '#projects',
    },
    {
      id: 'aksara-design-system',
      title: 'Aksara Design System',
      category: 'ui',
      categoryLabel: 'Desain UI',
      year: '2025',
      shortDesc:
        'Sistem desain dan pustaka komponen antarmuka berbasis CSS tokens untuk konsistensi tema terang-gelap dan WCAG AA.',
      fullDesc:
        'Aksara Design System menyatukan panduan tipografi, skala spasi, dan lebih dari 30 pola komponen UI siap pakai tanpa ketergantungan framework. Setiap komponen diuji rasio kontras warna, indikator fokus keyboard, dan kompatibilitas pembaca layar.',
      highlights: [
        'Arsitektur design tokens berlapis (primitive & semantic) untuk transisi mulus tema gelap dan terang.',
        'Dokumentasi komponen interaktif mencakup seluruh state: default, hover, fokus, error, dan nonaktif.',
        'Memenuhi standar kontras WCAG 2.1 AA serta pola ARIA untuk dialog, tab, dan menu navigasi.',
      ],
      tags: ['Design Tokens', 'CSS Variables', 'A11y / ARIA', 'Figma'],
      accent: 'linear-gradient(135deg, #161d2b 0%, #253652 55%, #3c5880 100%)',
      motif: 'layers',
      repoUrl: 'https://github.com/RietheDev',
      demoUrl: '#projects',
    },
    {
      id: 'nusa-editorial-kit',
      title: 'Nusa Editorial Dashboard',
      category: 'ui',
      categoryLabel: 'Desain UI',
      year: '2024',
      shortDesc:
        'Antarmuka analitik dan ruang publikasi konten dengan hierarki tipografi editorial serta visualisasi SVG ringan.',
      fullDesc:
        'Nusa Editorial Dashboard menata ulang dashboard metrik yang padat menjadi ruang baca data yang tenang dan mudah dipindai. Mengutamakan sistem grid responsif, mikro-interaksi terukur, dan komponen grafik SVG kustom tanpa pustaka berat.',
      highlights: [
        'Sistem grid 12 kolom yang beradaptasi bersih mulai dari layar lebar hingga ponsel 360px.',
        'Visualisasi data berbasis SVG murni dengan dukungan penuh prefers-reduced-motion.',
        'Penataan hierarki metrik kunci yang mempercepat pemantauan performa harian tim redaksi.',
      ],
      tags: ['UI Architecture', 'SVG', 'CSS Layout', 'Micro-interactions'],
      accent: 'linear-gradient(135deg, #14241e 0%, #1f4538 55%, #2e6e59 100%)',
      motif: 'spark',
      repoUrl: 'https://github.com/RietheDev',
      demoUrl: null,
    },
    {
      id: 'kilat-static-cli',
      title: 'Kilat Static CLI',
      category: 'tools',
      categoryLabel: 'Developer Tools',
      year: '2025',
      shortDesc:
        'Utilitas baris perintah Node.js untuk scaffolding situs statis, pengecekan jalur aset, dan pratinjau lokal instan.',
      fullDesc:
        'Kilat Static CLI mempercepat inisialisasi proyek web statis siap GitHub Pages dalam hitungan detik. Dilengkapi server pratinjau lokal, validator tautan relatif otomatis, serta templat workflow deployment tanpa konfigurasi berlapis.',
      highlights: [
        'Menghasilkan struktur proyek lengkap dengan konfigurasi GitHub Actions hanya dalam satu perintah.',
        'Pemeriksa jalur aset relatif otomatis untuk mencegah broken link pada subpath GitHub Pages.',
        'Inti zero-dependency berbasis modul bawaan Node.js sehingga instalasi sangat ringan.',
      ],
      tags: ['Node.js', 'CLI', 'GitHub Actions', 'Automation'],
      accent: 'linear-gradient(135deg, #1b1824 0%, #312a45 55%, #4f436e 100%)',
      motif: 'terminal',
      repoUrl: 'https://github.com/RietheDev',
      demoUrl: null,
    },
    {
      id: 'tinjau-web-vitals',
      title: 'Tinjau Web Vitals',
      category: 'tools',
      categoryLabel: 'Developer Tools',
      year: '2023',
      shortDesc:
        'Skrip inspeksi performa frontend ringan untuk memantau LCP, CLS, dan INP secara langsung saat pengembangan.',
      fullDesc:
        'Tinjau Web Vitals menghadirkan panel diagnostik non-intrusif di lingkungan pengembangan agar tim frontend dapat mendeteksi pergeseran layout maupun aset lambat lebih dini sebelum perubahan dirilis ke produksi.',
      highlights: [
        'Memanfaatkan PerformanceObserver API bawaan browser untuk pembacaan metrik real-time.',
        'Ukuran skrip di bawah 3 KB gzipped sehingga tidak membebani halaman yang sedang diaudit.',
        'Dapat diaktifkan seketika via query parameter tanpa mengubah kode aplikasi utama.',
      ],
      tags: ['Vanilla JS', 'Web Performance', 'Browser API', 'DevTools'],
      accent: 'linear-gradient(135deg, #211c15 0%, #3d3324 55%, #6b593d 100%)',
      motif: 'code',
      repoUrl: 'https://github.com/RietheDev',
      demoUrl: null,
    },
  ],

  // Daftar keahlian yang dikelompokkan dalam 3 kategori utama (#skills-grid)
  skills: [
    {
      title: 'Frontend & UI',
      items: [
        { name: 'HTML5 & Semantic Markup', level: 95 },
        { name: 'CSS3, Grid, Flexbox & Responsive UI', level: 92 },
        { name: 'JavaScript (ES6+) & DOM API', level: 90 },
        { name: 'TypeScript & Component Architecture', level: 84 },
        { name: 'Aksesibilitas (A11y) & Performa Web', level: 86 },
      ],
    },
    {
      title: 'Backend & Arsitektur',
      items: [
        { name: 'Node.js & RESTful API Design', level: 85 },
        { name: 'PostgreSQL & Pemodelan Basis Data', level: 80 },
        { name: 'Autentikasi & Keamanan Aplikasi Web', level: 78 },
        { name: 'Arsitektur Jamstack & Static Delivery', level: 88 },
      ],
    },
    {
      title: 'Tools & Workflow',
      items: [
        { name: 'Git, GitHub & Code Review', level: 92 },
        { name: 'GitHub Actions & CI/CD Pages', level: 86 },
        { name: 'Figma & Design-to-Code Handoff', level: 84 },
        { name: 'Linux CLI, Testing & Debugging', level: 82 },
        { name: 'Lighthouse & Web Vitals Audit', level: 85 },
      ],
    },
  ],

  // Linimasa pengalaman & perjalanan pengembangan (#experience-timeline)
  experience: [
    {
      date: '2024 — Sekarang',
      role: 'Full-Stack Web Developer',
      org: 'Independen & Kolaborasi Klien (RietheDev)',
      desc: 'Merancang dan membangun situs web, antarmuka produk digital, serta aplikasi web kustom yang cepat, aksesibel, dan mudah dipelihara dari tahap perancangan hingga rilis produksi.',
    },
    {
      date: '2023 — 2024',
      role: 'Frontend Developer',
      org: 'Studio Digital & Proyek Tim',
      desc: 'Mengembangkan pustaka komponen UI modular, meningkatkan skor Core Web Vitals halaman utama, serta berkolaborasi erat dengan desainer untuk menjaga presisi visual di seluruh ukuran layar.',
    },
    {
      date: '2022 — 2023',
      role: 'Web Developer & UI Explorer',
      org: 'Proyek Open Source & Komunitas',
      desc: 'Membangun utilitas berbasis JavaScript murni, mendokumentasikan pola desain antarmuka aksesibel, dan berkontribusi pada penyempurnaan pengalaman pengguna di proyek komunitas.',
    },
    {
      date: '2021 — 2022',
      role: 'Fondasi Rekayasa Web',
      org: 'Eksplorasi Mandiri & Studi',
      desc: 'Mendalami standar HTML semantik, arsitektur CSS modern, struktur data JavaScript, serta praktik alur kerja Git sebagai fondasi pengembangan web yang terukur.',
    },
  ],
};
