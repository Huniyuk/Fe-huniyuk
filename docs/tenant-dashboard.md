# Dashboard Penyewa

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Ringkasan hunian penyewa: masa sewa, statistik, detail kamar & inventaris, rincian tagihan, aktivitas terbaru, dan informasi penting kos (mis. Wi-Fi yang bisa disalin).
- **Role Pengguna:** User (`penghuni_kos`) di `/penyewa`.
- **Folder:** `src/features/tenant-dashboard/`.

## 2. Alur Pengguna (User Flow)
1. Setelah login sebagai penyewa, pengguna diarahkan ke `/penyewa`.
2. Pengguna melihat sapaan dengan nama akun, kartu statistik, detail hunian, dan tagihan.
3. Pengguna bisa menyalin info penting (mis. password Wi-Fi) dari kartu **Informasi Penting Kos**.
4. Navigasi header **Tagihan & Pembayaran** membuka `/penyewa/tagihan` ([tagihan.md](tagihan.md)) dan **Laporan & Keluhan** membuka daftar laporan `/penyewa/laporan` ([laporan-kerusakan.md](laporan-kerusakan.md)). Tombol **Bayar Sekarang** di kartu statistik juga ke halaman tagihan.

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| – | – | Belum ada endpoint | Backend belum punya endpoint kamar/tagihan penyewa; data dari `data/tenant-dashboard.mock.ts` |

Nama & avatar di header sudah diambil dari sesi login (`GET /auth/me`, lihat [auth.md](auth.md)).

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `TenantDashboardView.tsx`, `WelcomeBanner.tsx`, `StatCards.tsx`, `RoomDetailCard.tsx`, `BillCard.tsx`, `ActivityCard.tsx`, `ImportantInfoCard.tsx`.
- **Layout responsif:**
  - Desktop (`xl`): 2 kolom 8/4.
  - Di bawah `xl`: satu kolom dengan urutan Detail Hunian → Tagihan → Aktivitas → Informasi (memakai `display: contents` + `order`).
- **Penanganan State:** loading/empty/error belum ada karena belum ada request API. Wajib ditambahkan saat data dari backend.
- **Catatan:** saat endpoint tersedia, buat `api/` + `hooks/` (TanStack Query) di fitur ini dan ganti impor dari `data/tenant-dashboard.mock.ts`.
