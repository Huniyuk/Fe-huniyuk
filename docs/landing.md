# Landing Page

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Halaman utama publik (`/`) berisi hero + form pencarian, kategori kos, rekomendasi kos dengan filter, keunggulan, langkah sewa, testimoni, FAQ, dan CTA. `LandingHeader` & `landingNavLinks` juga dipakai halaman detail kos untuk tamu.
- **Role Pengguna:** Tamu & semua role (halaman publik).
- **Folder:** `src/features/landing/`.

## 2. Alur Pengguna (User Flow)
1. Pengguna membuka `/`.
2. Pengguna bisa mengisi form pencarian (lokasi, tipe kos, rentang harga). Untuk saat ini submit belum melakukan pencarian.
3. Di section **Rekomendasi Kos**, pengguna memilih filter (Semua / Dekat Kampus / Eksklusif / Promo Diskon). Daftar kartu tersaring langsung di sisi klien.
4. Pengguna menekan **Lihat Detail** pada kartu dan dibawa ke `/kos/:kosId` (lihat [katalog-kos.md](katalog-kos.md)).
5. Tombol masuk/daftar di header membawa ke `/masuk` atau `/daftar`.

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| – | – | Belum ada endpoint yang dipakai | Semua konten dari `data/*.data.ts` |

Endpoint backend yang **sudah tersedia tetapi belum dipakai** halaman ini:

| Method | Endpoint | Kegunaan yang direncanakan |
| :--- | :--- | :--- |
| `GET` | `/api/lihat_semua` | Daftar kos untuk section Rekomendasi Kos |
| `GET` | `/api/search/filter` | Form pencarian hero. Query: `harga_min`, `harga_max`, `alamat`, `nama_kategori` |

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `LandingView.tsx`, `LandingHeader.tsx`, `HeroSection.tsx`, `HeroSearch.tsx`, `CategorySection.tsx`, `ListingSection.tsx`, `ListingCard.tsx`, `AdvantageSection.tsx`, `StepsSection.tsx`, `TestimonialSection.tsx`, `FaqSection.tsx`, `CtaSection.tsx`, `LandingFooter.tsx`.
- **Data:** `data/landing.data.ts` (nav, metrik hero, kategori, keunggulan, langkah sewa), `data/listings.data.ts` (listing contoh + filter), `data/social-proof.data.ts` (testimoni & FAQ).
- **Penanganan State:**
  - Empty: "Belum ada kos untuk filter ini." bila filter tidak menghasilkan kartu.
  - Loading/error belum ada karena belum ada request API.
- **Catatan:**
  - Listing memakai id contoh (mis. `tebet`), bukan UUID backend, sehingga halaman detail menampilkan "Kos tidak ditemukan". Perlu disambungkan ke `GET /api/lihat_semua` agar id cocok.
  - Submit form pencarian hero belum terhubung (`e.preventDefault()`).
