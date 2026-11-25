# Pusat Notifikasi

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Daftar notifikasi dari API (tagihan, info kamar, laporan, promo, dll.) yang dikelompokkan per waktu (hari ini, kemarin, minggu ini, lebih lama), dengan filter kategori, status baca, rentang waktu, dan pencarian. Ada juga aksi tandai dibaca, tandai semua dibaca, dan hapus. Badge lonceng di header menampilkan jumlah belum dibaca.
- **Role Pengguna:** User, Owner, Admin (`/notifikasi`, butuh login). Endpoint dipilih otomatis sesuai role.
- **Folder:** `src/features/notifications/`.

## 2. Alur Pengguna (User Flow)
1. Pengguna membuka `/notifikasi` dari ikon lonceng di header. Badge lonceng diambil dari `/summary` dan diperbarui tiap 60 detik.
2. Pengguna memfilter berdasarkan kategori (chip + jumlah dari `counts_by_category`), status, rentang waktu, atau kata kunci (debounce 400 ms). Semua filter dikirim ke backend.
3. Klik kartu menandai notifikasi sudah dibaca. **Tandai Semua Dibaca** menandai semuanya. Ikon tempat sampah menghapus notifikasi.
4. Tombol aksi di kartu dipetakan dari `actions[].action_key`:
   - `bayar_sekarang`, `lihat_tagihan`, `detail_tagihan`: ke `/penyewa/tagihan` (owner ke `/pemilik`).
   - `detail_tiket`, `hubungi_teknisi`: ke `/penyewa/laporan`. `tinjau_laporan`: ke `/pemilik#laporan`.
   - `unduh_kuitansi`: mencetak kuitansi (ID tagihan dari `referensi.id`).
   - `saya_mengerti`: menandai dibaca.
5. **Muat Notifikasi Sebelumnya** memuat halaman berikutnya (15 per halaman) selama `meta.has_more`.

## 3. Daftar Endpoint API
`{base}` = `/api/tenant/notifications` (penghuni), `/api/owner/notifications` (owner), `/api/admin/notifications` (admin).

| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| `GET` | `{base}` | Daftar notifikasi | Query: `kategori`, `status` (`belum_dibaca`/`sudah_dibaca`), `rentang_waktu` (`hari_ini`/`7_hari`/`30_hari`), `search`, `page`, `per_page`. Response: `unread_total`, `counts_by_category`, `data[]` (`NotifikasiResource`), `meta.has_more` |
| `GET` | `{base}/summary` | Ringkasan | `data.unread_total` (badge lonceng) |
| `PATCH` | `{base}/{id}/mark-as-read` | Tandai dibaca | — |
| `POST` | `{base}/mark-all-as-read` | Tandai semua dibaca | — |
| `DELETE` | `{base}/{id}` | Hapus notifikasi | — |

Belum dipakai: `GET {base}/{id}`, `GET/PUT /tenant/notifications/settings` (pengaturan notifikasi), `POST /owner/notifications/announcements` (broadcast pengumuman owner).

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `NotificationsView.tsx`, `NotificationFilters.tsx`, `NotificationCard.tsx`, `NotificationActions.tsx`. Layout memakai `AppShell` dari fitur account.
- **Alur data:** `api/notifications.api.ts` → `api/notifications.mapper.ts` (`toNotification`: grup dari `periode_grup`, warna tag dari `badge.warna`, aksi dari `action_key`) → `hooks/useNotifications.ts` (`useNotificationList` infinite query, `useUnreadNotifications`, mutasi baca/hapus yang meng-invalidate `['notifications']`).
- **Data statis:** `data/notifications.data.ts` hanya berisi ikon/warna per kategori dan label grup.
- **Penanganan State:**
  - Loading: skeleton kartu.
  - Empty: "Belum ada notifikasi" / "Tidak ada notifikasi yang cocok".
  - Error: pesan + **Coba Lagi**. Gagal aksi tampil sebagai toast.
- **Catatan backend:** URL di `actions[].url` masih memakai route lama (`/api/penghuni/tagihan/...`). FE tidak memakai URL tersebut dan memetakan berdasarkan `action_key`, jadi aman. Sebaiknya tetap disamakan di BE.
