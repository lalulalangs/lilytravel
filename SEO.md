# Panduan Pengembangan SEO — Lily Global Travel

Proyek ini disiapkan dengan fondasi Technical SEO multi-bahasa (`id` / `id-ID` dan `en` / `en-US`) di Next.js App Router.

## 1. Environment Variables (`.env.local` / Hosting)

Sebelum deploy ke produksi, isi variabel berikut:

- `NEXT_PUBLIC_SITE_URL`: URL kanonik produksi tanpa trailing slash (contoh: `https://lilyglobaltravel.com`). Memengaruhi `metadataBase`, `canonical`, `hreflang`, `robots.txt`, `sitemap.xml`, dan JSON-LD.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: Token verifikasi Google Search Console (opsional, tidak dirender jika kosong).
- `NEXT_PUBLIC_BING_SITE_VERIFICATION`: Token verifikasi Bing Webmaster Tools (opsional, tidak dirender jika kosong).

## 2. Menambah Halaman Baru yang Ramah SEO

1. Buat halaman di bawah `src/app/[locale]/<nama-rute>/page.tsx`.
2. Export `generateMetadata` menggunakan helper `buildPageMetadata` dari `src/lib/seo/metadata.ts`:
   - `locale`, `pathname` (mis. `"/packages"`), `title`, `description`, dan `keywords`.
   - Helper otomatis menghasilkan `canonical`, `alternates.languages` (`id-ID`, `en-US`, `x-default`), Open Graph, dan Twitter Card.
3. Daftarkan rute statis baru di array `staticRoutes` pada `src/lib/seo/config.ts` agar otomatis masuk ke `/sitemap.xml` untuk kedua bahasa.
4. Untuk halaman detail/hierarki, tambahkan `<JsonLd data={buildBreadcrumbJsonLd([...])} />` menggunakan helper di `src/lib/seo/json-ld.ts` dan komponen `src/components/seo/JsonLd.tsx`.

## 3. Checklist Pra-Rilis SEO

- [ ] Set `NEXT_PUBLIC_SITE_URL` ke domain produksi final.
- [ ] Lengkapi `contact` dan `social` di `src/lib/seo/config.ts` agar JSON-LD `TravelAgency` mencantumkan kontak & profil resmi.
- [ ] Pastikan setiap halaman hanya memiliki satu `<h1>` dan struktur heading berurutan (`h1` -> `h2` -> `h3`).
- [ ] Verifikasi `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, dan `/id/opengraph-image` dapat diakses dengan HTTP 200.
- [ ] Daftarkan `https://<domain>/sitemap.xml` di Google Search Console dan Bing Webmaster Tools setelah rilis.

## 4. Roadmap Pengembangan SEO Lanjutan

### A. Google Business Profile (Prioritas Lokal Tertinggi)
- Klaim & verifikasi profil bisnis di `Wedoro Belahan No. 1, Waru, Sidoarjo, Jawa Timur` (Kategori utama: *Car Rental Agency*; sekunder: *Travel Agency*, *Airport Shuttle Service*).
- Pastikan **NAP (Name, Address, Phone)** 100% konsisten dengan website: `Lily Global Travel`, `Wedoro Belahan No. 1, Waru, Sidoarjo, Jawa Timur`, `0822-4579-8889`.
- Tambahkan area layanan: Sidoarjo, Waru, Surabaya, Bandara Internasional Juanda, dan Bromo.

### B. Rencana Halaman Landing (Keyword Cluster)
Saat siap menambah halaman konten, gunakan pola rute lokal berikut dan daftarkan di `staticRoutes` (`src/lib/seo/config.ts`):
- `/id/rental-mobil-sidoarjo` — Target: sewa mobil harian/mingguan/bulanan, sopir & lepas kunci.
- `/id/antar-jemput-bandara-juanda` — Target: antar-jemput Bandara Juanda T1/T2 (Sidoarjo & Surabaya).
- `/id/paket-tour-bromo` — Target: paket Tour Bromo keluarga & rombongan.
- `/id/sewa-mobil-korporasi` — Target: kebutuhan meeting & business trip.

### C. Aset Visual
- Ganti placeholder `Lorem ipsum` pada kartu layanan dengan foto asli armada & destinasi (WebP/AVIF) beserta atribut `alt` deskriptif.
