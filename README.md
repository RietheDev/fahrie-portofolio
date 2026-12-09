# Fahrie Portfolio (`RietheDev`)

Website portofolio pribadi Fahrie yang dibangun menggunakan **HTML**, **CSS**, dan **Vanilla JavaScript** murni tanpa framework atau proses build. Ringan, responsif (desktop & mobile), mendukung tema gelap/terang, serta siap dipublikasikan langsung melalui **GitHub Pages**.

- **URL GitHub Pages:** https://riethedev.github.io/fahrie-portofolio/
- **Repositori:** https://github.com/RietheDev/fahrie-portofolio

## Struktur Folder

```text
fahrie-portofolio/
├── index.html                          # Struktur halaman utama & modal detail proyek
├── css/
│   └── styles.css                      # Desain responsif, tema dark/light, & animasi
├── js/
│   ├── data.js                         # Pusat data profil, email, proyek, skill, & pengalaman
│   └── main.js                         # Interaktivitas UI (filter, modal, tema, form kontak)
├── assets/                             # Ikon & aset statis lokal (favicon SVG, dll.)
├── .github/
│   └── workflows/
│       └── deploy-pages.yml            # Workflow GitHub Actions untuk deploy ke GitHub Pages
└── README.md                           # Dokumentasi proyek
```

## Cara Kustomisasi Konten (`js/data.js`)

Sebagian besar konten dinamis dikelola terpusat di dalam objek `window.PORTFOLIO_DATA` pada file `js/data.js`:

1. **Email & Peran (`email`, `roles`)**
   - Ubah `email` ke alamat email aktif Fahrie (perbarui juga atribut `data-email` pada tombol salin email di `index.html` bila ingin sinkron sebelum skrip dijalankan).
   - Edit daftar `roles` untuk mengatur teks peran yang berganti di bagian hero.
2. **Daftar Proyek (`projects`)**
   - Tambah, edit, atau hapus item proyek. Gunakan kategori `"web"`, `"ui"`, atau `"tools"` agar terhubung dengan tombol filter.
   - Setiap proyek mendukung `title`, `category`, `categoryLabel`, `year`, `shortDesc`, `fullDesc`, `highlights`, `tags`, `accent`, `motif`, `repoUrl`, dan `demoUrl`.
3. **Keahlian (`skills`)**
   - Sesuaikan grup keahlian dan tingkat penguasaan (`level`: angka `0`–`100`) untuk menampilkan progress bar keahlian.
4. **Pengalaman (`experience`)**
   - Perbarui entri lini masa (`date`, `role`, `org`, `desc`) sesuai riwayat pengalaman atau proyek terbaru.

Untuk mengubah bio singkat, statistik, atau tautan profil statis lainnya, sunting bagian terkait langsung di `index.html`.

## Pratinjau Lokal

Jalankan server HTTP lokal dari root folder repositori:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.

## Deployment ke GitHub Pages

Repositori ini menyertakan workflow `.github/workflows/deploy-pages.yml` yang otomatis men-deploy situs statis setiap kali ada `push` ke branch `main` (atau dijalankan manual via tab **Actions** → **Run workflow**).

> **Catatan:** Pastikan sumber GitHub Pages di **Settings → Pages** diatur ke **GitHub Actions**. Jika akun menggunakan paket GitHub Free, repositori perlu berstatus **Public** agar GitHub Pages dapat diaktifkan.
