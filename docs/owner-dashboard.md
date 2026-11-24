# Dashboard Pemilik Kos

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Ringkasan pemilik kos dari data API: statistik tagihan & laporan, laporan kerusakan terbaru (tugaskan / tolak / tandai selesai), dan pemberitahuan tagihan jatuh tempo. Panel check-in/check-out masih statis.
- **Role Pengguna:** Owner (`owner_kos`) di `/pemilik`.
- **Folder:** `src/features/owner-dashboard/`.

## 2. Alur Pengguna (User Flow)
1. Setelah login sebagai pemilik, pengguna diarahkan ke `/pemilik`.
2. Pengguna melihat 4 kartu statistik:
   - Kamar tertagih.
   - Tagihan lunas (persentase).
   - Tagihan berjalan (nominal + yang jatuh tempo ≤ 3 hari).
   - Laporan kerusakan baru.
3. Di **Laporan Kerusakan Terbaru** (5 terbaru):
   - Laporan `menunggu`: **Tugaskan Tukang** mengubah status jadi `dalam_proses`. **Tolak** meminta konfirmasi, lalu mengubah status jadi `ditolak`.
   - Laporan `dalam_proses`: **Tandai Selesai** mengubah status jadi `selesai` (backend mengisi `tanggal_selesai`).
   - Setiap aksi memuat ulang daftar dan menampilkan dialog hasil.
4. Pemberitahuan tagihan menampilkan jumlah tagihan belum lunas yang jatuh tempo dalam 3 hari.

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/owner/laporan?per_page=50` | Laporan kerusakan di kos milik owner | `data[]`: `LaporanKerusakanResource` (termasuk `kost`, `pelapor`, `teknisi`), `meta.total`. Draf tidak ditampilkan |
| `PATCH` | `/api/owner/laporan/{id}/status` | Ubah status penanganan | Body: `{ status: dalam_proses \| selesai \| ditolak }` (opsional di BE: `prioritas`, `nama_teknisi`, `catatan_penanganan`, `jadwal_perbaikan`, `tanggal_selesai`) |
| `GET` | `/api/owner/tagihan?per_page=100` | Tagihan sewa di kos milik owner | `data[]`: `TagihanSewaResource` (dipetakan dengan mapper fitur `tagihan`) |

Endpoint backend yang **tersedia tetapi belum dipakai**: `POST /owner/tambah_kost`, `PATCH /owner/ubah_kost`, `DELETE /owner/hapus_kost/{id}`, `POST /owner/tambah_kategori`, `POST /owner/tambah_fasilitas`, `POST /owner/tagihan` (terbitkan tagihan), `GET /owner/tagihan/{id}`.

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `OwnerDashboardView.tsx`, `OwnerStatCards.tsx` (skeleton saat loading), `IncidentPanel.tsx`, `ActionButtons.tsx`, `MovementPanel.tsx`, `BillingNotice.tsx`.
- **Alur data:** `api/owner.api.ts` → `api/owner.mapper.ts` (`toIncident`, `buildOwnerStats`, `dueSoonCount`) → `hooks/useOwnerDashboard.ts` (`useOwnerDashboard`, `useUpdateLaporanStatus`). Query key: `['owner-dashboard', 'laporan' | 'tagihan']`.
- **Penanganan State:**
  - Loading: skeleton kartu statistik & daftar laporan.
  - Empty: "Tidak ada laporan kerusakan".
  - Error: pesan + **Coba Lagi** di panel laporan. Gagal mengubah status tampil sebagai toast.
- **Masih statis (belum ada endpoint):** panel check-in/check-out (`movements` di `data/owner-dashboard.mock.ts`) dan angka badge notifikasi.
- **Catatan backend:** `GET /owner/lihat_semua` & `/owner/lihat_semua_detail` mengembalikan **semua kos** (`Kost::all()`), bukan hanya milik owner. Karena itu kartu statistik tidak memakai data kos (kapasitas/okupansi), melainkan tagihan & laporan yang sudah dibatasi per owner. Setelah BE memfilter berdasarkan `user_id`, statistik kapasitas kamar bisa ditambahkan.
