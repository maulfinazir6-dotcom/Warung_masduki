# Prototype Website Landing Page: Warung Masduki (Oleh-Oleh Khas Pekalongan)

Prototype landing page satu halaman untuk tugas kuliah **Web Programming** (UIN K.H. Abdurrahman Wahid Pekalongan) dengan tema **Digital Promotion Oleh-Oleh Khas Pekalongan**. Dibangun menggunakan HTML, CSS, dan JavaScript murni tanpa framework, tanpa build step, dan tanpa backend. Pemesanan diarahkan langsung ke WhatsApp (`wa.me`).

## Struktur File

```text
.
├── index.html          # Struktur konten landing page satu halaman
├── style.css           # Tata letak responsif, palet warna merek, dan aksesibilitas
├── script.js           # Navigasi hamburger, accordion FAQ, lightbox galeri, validasi form WA
├── README.md           # Dokumentasi proyek dan skenario Black Box Testing
└── images/             # Aset foto asli produk, logo, dan etalase toko
    ├── logo.jpg
    ├── megono-hero.jpg
    ├── megono-kaleng.jpg
    ├── bumbu-cup-trio.jpg
    ├── bumbu-garang-asem-cup.jpg
    ├── sachet-garang-asem.jpg
    ├── sachet-soto-tauto.jpg
    ├── uyah-tempe.jpg
    ├── teh-masduki.jpg
    ├── etalase-produk.jpg
    └── galeri-1.jpg s.d. galeri-5.jpg
```

## Daftar Bagian dan Fitur Tugas

| No | Bagian | ID | Status | Fitur & Peran Promosi |
|---|---|---|---|---|
| 1 | Header & Navigasi | - | Wajib | Logo merek, menu navigasi antarbagian, menu hamburger responsif (otomatis menutup saat menu dipilih), tombol CTA WhatsApp. |
| 2 | Beranda (Hero) | `beranda` | Wajib | Pesan utama Megono Kaleng sebagai oleh-oleh praktis khas Pekalongan, tombol CTA WhatsApp dan tombol ke katalog produk. |
| 3 | Tentang & Cerita | `tentang` | Wajib | Sejarah Warung Masduki sejak 1950-an sampai generasi ketiga, lini masa ringkas, serta kisah uji coba dan pengalengan megono. |
| 4 | Produk Oleh-Oleh | `produk` | Wajib | Sorotan utama Megono Kaleng (160 g, Rp35.000), Bumbu Garang Asem (cup & sachet), Bumbu Soto Tauto (cup & sachet), Sambel Pecel (cup), Uyah Tempe (200 g), dan Teh Masduki (50 g). |
| 5 | Keunggulan & Tanya Jawab | `keunggulan` | Wajib + Tambahan | 5 keunggulan utama beserta catatan sumber informasi, ditambah accordion Tanya Jawab Singkat (alasan promosi: menjawab pertanyaan umum pembeli sebelum memesan). |
| 6 | Paket Usulan & Cara Pesan | `paket` | Promosi Tambahan | 3 usulan paket dari harga satuan (tanpa diskon) dan 3 langkah cara pesan untuk mempermudah pembeli memilih kombinasi oleh-oleh. |
| 7 | Galeri | `galeri` | Wajib | Grid foto etalase toko (`galeri-1.jpg`–`galeri-5.jpg`) dengan `alt` text lengkap dan lightbox pratinjau agar detail kemasan dan piagam kebijakan halal terbaca jelas. |
| 8 | Kontak & Formulir | `kontak` | Wajib | Informasi dua cabang toko (Cabang Utama Jl. Jenderal Sudirman Kebulen & Cabang Alun-Alun beserta jam buka dan tautan Google Maps), tautan WhatsApp & Instagram, serta formulir pesan tervalidasi yang membuka `wa.me`. |
| 9 | Footer | - | Wajib | Identitas merek, tautan cepat antarbagian, dan keterangan hak cipta prototype tugas kuliah. |

## Cara Membuka Secara Lokal

1. Pastikan folder `images/` berada satu direktori dengan `index.html`, `style.css`, dan `script.js`.
2. Klik dua kali file `index.html` untuk membukanya langsung di browser (Chrome, Edge, atau Firefox), **atau** jalankan server lokal sederhana (misalnya ekstensi Live Server di VS Code atau `python -m http.server 8000` lalu buka `http://localhost:8000`).

## Cara Publikasi Statis

Karena seluruh tautan aset menggunakan path relatif, situs ini bisa langsung dipublikasikan tanpa proses build:

- **Netlify Drop:** Buka [app.netlify.com/drop](https://app.netlify.com/drop), lalu seret folder proyek (berisi `index.html`, `style.css`, `script.js`, dan folder `images/`) ke area unggah.
- **GitHub Pages:** Unggah seluruh file ke repositori GitHub, masuk ke **Settings → Pages**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.

## Skenario Uji Manual (Black Box Testing)

| No | Skenario Uji | Langkah Pengujian | Hasil yang Diharapkan |
|---|---|---|---|
| 1 | Navigasi tiap menu menuju bagiannya | Klik menu `Beranda`, `Tentang`, `Produk`, `Keunggulan`, `Paket`, `Galeri`, dan `Kontak` di header secara bergantian. | Halaman menggulir halus ke masing-masing bagian sesuai `id` (`#beranda`, `#tentang`, `#produk`, `#keunggulan`, `#paket`, `#galeri`, `#kontak`) tanpa terpotong header sticky. |
| 2 | Menu hamburger buka & tutup di 360 px | Atur lebar viewport browser ke `360 px`, klik tombol hamburger untuk membuka menu, klik ulang atau klik salah satu menu (misal `Produk`). | Menu navigasi tampil saat hamburger diklik, ikon berubah menjadi silang, dan menu menutup otomatis setelah tautan menu dipilih. |
| 3 | Tombol WhatsApp membuka `wa.me` | Klik tombol **Pesan WhatsApp** di header, **Pesan lewat WhatsApp** di hero, atau tombol pesan pada salah satu kartu produk (misal **Tanya Megono Kaleng**). | Tab baru terbuka menuju `https://wa.me/6285727443661` dengan parameter `?text=...` sesuai konteks tombol yang diklik. |
| 4 | Formulir kosong/tidak valid menampilkan kesalahan | Pada bagian `#kontak`, klik **Kirim lewat WhatsApp** saat kolom kosong; ulangi dengan Nama `"Ab"` dan Pesan `"Halo"`. | Pengiriman ditahan, muncul pesan kesalahan `"Nama minimal 3 huruf."` di bawah kolom Nama dan `"Pesan minimal 10 karakter."` di bawah kolom Pesan, serta fokus diarahkan ke kolom bermasalah. |
| 5 | Formulir valid membuka WhatsApp dengan teks terisi | Isi Nama `"Budi Santoso"` dan Pesan `"Mau pesan 2 megono kaleng dan 1 Teh Masduki"`, lalu klik **Kirim lewat WhatsApp**. | Pesan kesalahan hilang, status konfirmasi tampil, dan browser membuka `https://wa.me/6285727443661?text=...` yang memuat nama dan isi pesan tersebut. |
| 6 | Responsif di 360, 768, dan 1280 px tanpa scroll horizontal | Buka DevTools Responsive Mode dan cek seluruh halaman dari atas hingga footer pada lebar `360 px`, `768 px`, dan `1280 px`. | Tata letak menyesuaikan kolom secara rapi, teks terbaca jelas, tidak ada gambar terpotong aneh, dan tidak muncul scrollbar horizontal (`document.documentElement.scrollWidth <= window.innerWidth`). |
| 7 | Galeri dan `alt` text tampil | Gulir ke bagian `#galeri`, periksa 5 foto etalase (`galeri-1.jpg`–`galeri-5.jpg`), inspect atribut `alt` pada setiap `<img>`, dan klik salah satu foto. | Kelima foto tampil dengan atribut `alt` deskriptif; mengklik foto membuka lightbox pratinjau dan bisa dinavigasi atau ditutup dengan tombol/Escape. |
| 8 | Tidak ada fitur transaksi & semua tautan berfungsi | Periksa seluruh halaman dan klik semua tautan (navigasi internal, tombol WA, tautan Google Maps kedua cabang, link Instagram `@warungmasduki`, footer). | Tidak ditemukan keranjang belanja, checkout, pembayaran, maupun login; semua tautan internal dan eksternal mengarah ke tujuan yang valid tanpa broken link. |
