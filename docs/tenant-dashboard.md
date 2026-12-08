# Dashboard Penyewa

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Ringkasan hunian penyewa dari data API: status kamar, sisa masa sewa, tagihan aktif, tiket laporan aktif, detail kos & fasilitas, rincian tagihan, dan aktivitas terbaru (laporan + pembayaran). Kartu informasi penting kos (Wi-Fi, jam tamu, satpam) masih statis.
- **Role Pengguna:** User (`penghuni_kos`) di `/penyewa`.
- **Folder:** `src/features/tenant-dashboard/`.

## 2. Alur Pengguna (User Flow)
1. Setelah login sebagai penyewa, pengguna diarahkan ke `/penyewa`.
2. Pengguna melihat sapaan dengan nama akun, 4 kartu statistik, detail kos tempat tinggal, rincian tagihan aktif, dan aktivitas terbaru.
3. **Bayar Sekarang** (kartu statistik & kartu tagihan) membuka `/penyewa/tagihan` ([tagihan.md](tagihan.md)). **Lihat Semua** di aktivitas dan kartu tiket membuka `/penyewa/laporan` ([laporan-kerusakan.md](laporan-kerusakan.md)).
4. Pengguna bisa menyalin info penting (mis. password Wi-Fi) dari kartu **Informasi Penting Kos**.

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Dipakai untuk |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tenant/invoices/active` | Tagihan aktif | Kartu status kamar, sisa masa sewa (`periode_sewa`), tagihan, dan rincian tagihan |
| `GET` | `/api/tenant/damage-reports/dashboard-summary` | `counters` + laporan terbaru | Kartu tiket aktif & aktivitas laporan |
| `GET` | `/api/tenant/invoices/history?status=lunas` | Pembayaran lunas | Aktivitas pembayaran (3 terakhir) |
| `GET` | `/api/view-kost-details/{kost_id}` | Detail kos (dari `tagihan.kost.kost_id`) | Kartu Detail Hunian: foto, kategori, alamat, fasilitas |

Nama & avatar di header diambil dari sesi login (`GET /auth/me`).

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `TenantDashboardView.tsx`, `WelcomeBanner.tsx`, `StatCards.tsx`, `RoomDetailCard.tsx`, `BillCard.tsx`, `ActivityCard.tsx`, `ImportantInfoCard.tsx`.
- **Alur data:** `hooks/useTenantDashboard.ts` menggabungkan 4 query di atas (dari fitur `tagihan`, `laporan-kerusakan`, `kos-detail`), lalu `api/dashboard.mapper.ts` menyusun `stats`, `room`, `bill`, dan `activities`.
- **Layout responsif:**
  - Desktop (`xl`): 2 kolom 8/4.
  - Di bawah `xl`: satu kolom dengan urutan Detail Hunian → Tagihan → Aktivitas → Informasi.
- **Penanganan State:**
  - Tidak ada tagihan aktif: kartu tagihan menampilkan "Tidak ada tagihan yang perlu dibayar" + tautan riwayat.
  - Data kamar belum ada: kartu hunian menampilkan pesan bahwa data muncul setelah pengelola menerbitkan tagihan.
  - Aktivitas kosong: "Belum ada aktivitas".
  - Error query: tidak memunculkan toast (`meta.silent`), kartu jatuh ke tampilan kosong.
- **Informasi Penting Kos:** nama, alamat, dan deskripsi kos aktif dari `GET /view-kost-details/{kost_id}`. Bila belum ada kos aktif, kartu menampilkan pesan kosong.
- **Laporan:** BE kini memasang middleware `active.kost`. Penyewa tanpa kos aktif mendapat 403 dan halaman Laporan menampilkan `NoActiveKos`.
- **Catatan:** data kamar diturunkan dari tagihan aktif. Backend belum punya endpoint "kamar saya", jadi kalau semua tagihan sudah lunas, detail kos tidak tampil.

## Catatan Penyewa Tanpa Kos Aktif
- `GET /tenant/damage-reports/dashboard-summary` membalas 403 untuk penyewa tanpa kos aktif. `laporanApi.dashboardSummary` memperlakukan 403 sebagai data kosong, jadi query tidak diulang dan overlay loading tidak tertahan.
