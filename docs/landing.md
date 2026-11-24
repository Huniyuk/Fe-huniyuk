# Landing Page & Katalog Kos

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Halaman utama publik (`/`) berisi hero + form pencarian, kategori kos, katalog kos terverifikasi, keunggulan, langkah sewa, ulasan penghuni, FAQ, dan CTA. Data kos, kategori, area populer, metrik hero, dan ulasan diambil dari API. `LandingHeader` & `landingNavLinks` juga dipakai halaman detail kos untuk tamu.
- **Role Pengguna:** Tamu & semua role (halaman publik).
- **Folder:** `src/features/landing/` (tampilan) dan `src/features/katalog/` (API, mapper, hooks katalog publik).

## 2. Alur Pengguna (User Flow)
1. Pengguna membuka `/`. Katalog memuat `GET /lihat_semua` dan hanya menampilkan kos berstatus `terverifikasi`.
2. Pengguna mencari lewat form hero (lokasi, tipe kos, rentang harga), mengklik chip **Populer**, kartu kategori, atau tab kategori di katalog. Semua filter disimpan di URL (`/?lokasi=…&tipe=…&harga=…`), sehingga hasil pencarian bisa dibagikan, lalu halaman bergulir ke katalog.
3. Filter aktif tampil sebagai chip yang bisa dihapus satu per satu. **Muat N Kos Lainnya** menampilkan 6 kartu berikutnya.
4. Pengguna menekan **Lihat Detail** dan dibawa ke `/kos/:kosId` (lihat [katalog-kos.md](katalog-kos.md)).

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/lihat_semua` | Semua kos (tanpa filter) | `data: KostResource[]`: `id`, `nama_kost`, `harga`, `alamat`, `status_verifikasi`, `foto_kost`, `kategori.nama_kategori`, `fasilitas.nama_fasilitas[]` |
| `GET` | `/api/search/filter` | Kos terfilter | Query yang dipakai: `nama_kategori`, `harga_min`, `harga_max` |
| `GET` | `/api/lihat_semua_ulasan` | Ulasan penghuni | `data[]`: `ulasan_id`, `nama_kost`, `nama_user`, `rating`, `komentar` |

Data turunan (dihitung di FE dari `/lihat_semua`): jumlah kos & harga terendah per kategori, pilihan "Tipe Kos", 5 area terbanyak untuk chip **Populer** (segmen alamat sebelum kota), dan metrik hero "Kos Terverifikasi". Rating rata-rata di hero dihitung dari ulasan.

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `LandingView.tsx`, `HeroSection.tsx` (metrik dari API), `HeroSearch.tsx`, `CategorySection.tsx`, `ListingSection.tsx`, `ListingCard.tsx`, `TestimonialSection.tsx` (ulasan), serta section statis `AdvantageSection.tsx`, `StepsSection.tsx`, `FaqSection.tsx`, `CtaSection.tsx`.
- **Hooks:** `landing/hooks/useLandingFilters.ts` (baca/tulis filter di URL), `katalog/hooks/useKatalog.ts` (`useKatalog(filters)`, `useKatalogStats()`, `useUlasan()`). Query key: `['katalog', 'list', filters]`, `['katalog', 'ulasan']`.
- **Data statis yang tersisa:** `data/landing.data.ts` (nav, keunggulan, langkah sewa, deskripsi & ikon per kategori `CATEGORY_META`) dan `data/social-proof.data.ts` (FAQ). Data ini berupa konten pemasaran yang tidak punya endpoint.
- **Penanganan State:**
  - Loading: skeleton kartu kos & kategori, metrik hero "…".
  - Empty: "Belum ada kos yang cocok dengan pencarianmu" + tombol hapus filter. Section kategori dan ulasan disembunyikan bila datanya kosong.
  - Error: pesan + **Coba Lagi** di katalog. Ulasan gagal dimuat tidak memunculkan toast (`meta.silent`).
- **Catatan backend (perlu diperbaiki di BE):**
  - `filterKost` memakai `LIKE "%{$alamat}"` tanpa `%` di akhir, jadi pencarian lokasi hanya cocok dengan **akhir** alamat. Karena itu filter lokasi diterapkan di FE (pencocokan sebagian, tanpa memedulikan huruf besar/kecil). Setelah BE diperbaiki, `alamat` bisa dikirim lagi ke `/search/filter`.
  - `/search/filter` memakai `paginate(10)` tetapi meta halaman tidak ikut terkirim, sehingga hasil terfilter maksimal 10 kos.
  - `/lihat_kategori_kost` mengembalikan daftar kos (bukan daftar kategori), sehingga kategori diturunkan dari data kos.
