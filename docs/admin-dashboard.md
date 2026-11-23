# Dashboard Admin

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Panel admin platform: metrik utama, verifikasi pengajuan mitra kos baru (setujui / tolak), monitoring transaksi & escrow, kelola akun pengguna, serta kesehatan sistem & tiket.
- **Role Pengguna:** Admin (`admin`) di `/admin`.
- **Folder:** `src/features/admin-dashboard/`.

## 2. Alur Pengguna (User Flow)
1. Setelah login sebagai admin, pengguna diarahkan ke `/admin`.
2. Admin melihat kartu metrik platform.
3. Di **Manajemen Kemitraan & Verifikasi Mitra Kos Baru**, admin memfilter pengajuan berdasarkan status, lalu:
   - **Setujui:** dialog "Mitra berhasil diverifikasi".
   - **Tolak:** dialog konfirmasi, lalu dialog sukses.

   Dalam kedua kasus, pengajuan hilang dari daftar.
4. Admin memantau tabel transaksi escrow, daftar akun, dan tiket/kesehatan sistem.

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| – | – | Belum ada endpoint yang dipakai | Data dari `data/admin-dashboard.mock.ts` |

Endpoint backend yang **sudah tersedia tetapi belum dipakai** dashboard ini (butuh token role `admin`):

| Method | Endpoint | Kegunaan yang direncanakan |
| :--- | :--- | :--- |
| `GET` | `/api/admin/lihat_semua` | Daftar semua kos (verifikasi mitra) |
| `GET` | `/api/admin/lihat_semua_detail` | Daftar kos beserta detail, termasuk `status_verifikasi` & `catatan_admin` |
| `GET` | `/api/admin/lihat_kost/{id}`, `/api/admin/lihat_detail_kost/{id}` | Detail satu kos |
| `PATCH` | `/api/admin/ubah_kost` | Setujui/tolak kos lewat `status_verifikasi` + `catatan_admin` |
| `DELETE` | `/api/admin/hapus_kost/{id}` | Hapus kos |
| `GET` | `/api/admin/users`, `/api/admin/users/{user}` | Panel **Kelola Akun & Pengguna** |
| `POST` | `/api/admin/users` | Tambah pengguna |
| `PUT`/`POST` | `/api/admin/users/{user}` | Ubah pengguna |
| `DELETE` | `/api/admin/users/{user}` | Hapus pengguna |

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `AdminDashboardView.tsx`, `AdminMetricCards.tsx`, `PartnerPanel.tsx`, `EscrowPanel.tsx`, `AccountPanel.tsx`, `SystemHealthPanel.tsx`, `AdminPanel.tsx` (kerangka kartu panel).
- **State:** filter & aksi setujui/tolak mitra disimpan di state lokal (`useState`). Hasilnya hilang saat halaman dimuat ulang.
- **Layout responsif:** desktop (`xl`) 8/4 kolom, mobile ditumpuk. Tabel lebar di-scroll di dalam panel (`min-w-0`).
- **Penanganan State:**
  - Empty: daftar mitra kosong per filter.
  - Loading/error belum ada karena belum ada request API. Wajib ditambahkan saat data dari backend.
- **Catatan:** nama & avatar di header dari sesi login. Footer (versi, tautan) dan angka notifikasi (10) masih hardcode.
