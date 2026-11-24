# Dashboard Pemilik Kos

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Ringkasan properti pemilik kos: kapasitas & okupansi kamar, laporan kerusakan terbaru (tugaskan teknisi / tolak), aktivitas check-in/check-out, dan pemberitahuan tagihan jatuh tempo.
- **Role Pengguna:** Owner (`owner_kos`) di `/pemilik`.
- **Folder:** `src/features/owner-dashboard/`.

## 2. Alur Pengguna (User Flow)
1. Setelah login sebagai pemilik, pengguna diarahkan ke `/pemilik`.
2. Pengguna melihat kartu statistik properti (kapasitas, unit siap huni, tingkat keterisian, dll.).
3. Di **Laporan Kerusakan Terbaru**, pengguna bisa:
   - **Tugaskan Tukang:** dialog sukses tampil.
   - **Tolak:** dialog konfirmasi, lalu dialog sukses, dan laporan hilang dari daftar.
4. Pengguna melihat daftar check-in/check-out penghuni dan pemberitahuan tagihan.

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| – | – | Belum ada endpoint yang dipakai | Data dari `data/owner-dashboard.mock.ts` |

Endpoint backend yang **sudah tersedia tetapi belum dipakai** dashboard ini (butuh token role `owner_kos`):

| Method | Endpoint | Kegunaan yang direncanakan |
| :--- | :--- | :--- |
| `GET` | `/api/owner/lihat_semua` | Daftar kos milik owner (kartu statistik properti) |
| `GET` | `/api/owner/lihat_kost/{id}` | Detail satu kos |
| `POST` | `/api/owner/tambah_kost` | Tambah kos. Body: `nama_kost`, `jumlah_kamar`, `status_kamar`, `alamat`, `harga`, `deskripsi`, `foto_kost`, `nama_kategori`, `nama_fasilitas`, dll. |
| `PATCH` | `/api/owner/ubah_kost` | Ubah kos (body sama + `kost_id`) |
| `DELETE` | `/api/owner/hapus_kost/{id}` | Hapus kos |
| `POST` | `/api/owner/tambah_kategori` | Tambah kategori kos |

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `OwnerDashboardView.tsx`, `OwnerStatCards.tsx`, `IncidentPanel.tsx`, `ActionButtons.tsx`, `MovementPanel.tsx`, `BillingNotice.tsx`. Dialog memakai `ConfirmDialog` & `ResultDialog` dari `@/shared/components/feedback/dialogs`.
- **State:** aksi laporan kerusakan hanya mengubah state lokal (`useState`). Hasilnya hilang saat halaman dimuat ulang.
- **Layout responsif:** statistik 1 → 2 → 4 kolom. Panel laporan & aktivitas 1 kolom, lalu 2 kolom di `xl`.
- **Penanganan State:** loading/empty/error belum ada karena belum ada request API. Wajib ditambahkan saat data dari backend.
- **Catatan:** nama & avatar di header sudah dari sesi login. Angka notifikasi (10) dan jumlah tagihan jatuh tempo (3) masih hardcode.
