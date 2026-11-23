# Pusat Notifikasi

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Daftar notifikasi (tagihan, kamar, laporan, promo, keamanan) yang dikelompokkan per waktu (hari ini, kemarin, minggu ini), dengan filter kategori, filter status baca, dan pencarian.
- **Role Pengguna:** User, Owner, Admin (`/notifikasi`, butuh login).
- **Folder:** `src/features/notifications/`.

## 2. Alur Pengguna (User Flow)
1. Pengguna membuka `/notifikasi` dari ikon lonceng di header.
2. Pengguna memfilter berdasarkan kategori, status (semua / belum dibaca / sudah dibaca), atau mengetik kata kunci.
3. Klik kartu notifikasi menandainya sudah dibaca. **Tandai semua dibaca** menandai semuanya sekaligus.
4. Tiap notifikasi bisa punya aksi:
   - Tautan ke halaman lain.
   - Konfirmasi ("ack").
   - Salin kode.
   - Bagikan.
   - Unduh kuitansi. Untuk sekarang hanya menampilkan toast "akan tersedia".

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| – | – | Belum ada endpoint | Backend belum punya endpoint notifikasi; data dari `data/notifications.data.ts` |

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `NotificationsView.tsx`, `NotificationFilters.tsx`, `NotificationCard.tsx`, `NotificationActions.tsx`. Layout memakai `AppShell` dari fitur account.
- **State:** daftar, filter, dan status baca disimpan di state lokal komponen (`useState`/`useMemo`). Status baca hilang saat halaman dimuat ulang.
- **Penanganan State:**
  - Empty: pesan bila tidak ada notifikasi yang cocok dengan filter/pencarian.
  - Loading/error belum ada karena belum ada request API.
- **Catatan:** saat endpoint tersedia, buat `api/notifications.api.ts` + `hooks/useNotifications.ts` (query) dan mutasi tandai-dibaca, lalu ganti `notifications as seed`.
