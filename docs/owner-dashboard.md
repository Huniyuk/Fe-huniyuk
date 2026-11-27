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
| `GET` | `/api/owner/damage-reports?per_page=50` | Laporan kerusakan di kos milik owner | `data[]`: `LaporanKerusakanResource` (termasuk `kost`, `pelapor`, `teknisi`), `meta.total`. Draf tidak ditampilkan |
| `PATCH` | `/api/owner/damage-reports/{id}/status` | Ubah status penanganan | Body: `{ status: dalam_proses \| selesai \| ditolak }` (opsional di BE: `prioritas`, `nama_teknisi`, `catatan_penanganan`, `jadwal_perbaikan`, `tanggal_selesai`) |
| `GET` | `/api/owner/invoices?per_page=100` | Tagihan sewa di kos milik owner | `data[]`: `TagihanSewaResource` (dipetakan dengan mapper fitur `tagihan`) |

Endpoint backend yang **tersedia tetapi belum dipakai** (`POST /owner/add-kost` kini dipakai di [owner-property.md](owner-property.md)): `PATCH /owner/update-kost`, `DELETE /owner/delete-kost/{id}`, `POST /owner/add-category`, `DELETE /owner/delete-category/{id}`, `POST /owner/add-facility`, `POST /owner/invoices` (terbitkan tagihan), `GET /owner/invoices/{id}`.

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `OwnerDashboardView.tsx`, `OwnerStatCards.tsx` (skeleton saat loading), `IncidentPanel.tsx`, `ActionButtons.tsx`, `MovementPanel.tsx`, `BillingNotice.tsx`.
- **Alur data:** `api/owner.api.ts` → `api/owner.mapper.ts` (`toIncident`, `buildOwnerStats`, `dueSoonCount`) → `hooks/useOwnerDashboard.ts` (`useOwnerDashboard`, `useUpdateLaporanStatus`). Query key: `['owner-dashboard', 'laporan' | 'tagihan']`.
- **Penanganan State:**
  - Loading: skeleton kartu statistik & daftar laporan.
  - Empty: "Tidak ada laporan kerusakan".
  - Error: pesan + **Coba Lagi** di panel laporan. Gagal mengubah status tampil sebagai toast.
- **Panel check-in/check-out:** `hooks/useOwnerMovements.ts` memakai data reservasi (`GET /owner/view-reservation`) yang sama dengan halaman `/pemilik/check-in` (lihat [owner-checkin.md](owner-checkin.md)).
- **Catatan backend:** `GET /owner/view-all` & `/owner/view-all_detail` mengembalikan **semua kos** (`Kost::all()`), bukan hanya milik owner. Karena itu kartu statistik tidak memakai data kos (kapasitas/okupansi), melainkan tagihan & laporan yang sudah dibatasi per owner. Setelah BE memfilter berdasarkan `user_id`, statistik kapasitas kamar bisa ditambahkan.


## 5. Halaman Manajemen & Penanganan Laporan Kerusakan (`/pemilik/laporan`)
- **Desain Figma:** `1565:3677` (halaman), `1568:4227` & `1572:4517` (modal tolak / konfirmasi selesai).
- **Alur:**
  1. Tab **Semua / Laporan Baru / Sedang Diproses / Selesai / Ditolak**:
     - Setiap tab menampilkan jumlahnya.
     - Badge merah muncul bila ada laporan baru.
  2. Filter lain: pencarian (kamar, penghuni, judul, tiket, kos) dan filter kategori kerusakan.
  3. Kartu laporan menampilkan:
     - Nomor kamar, penghuni, dan waktu lapor (`timeAgo`).
     - Prioritas, status, dan kategori.
     - Deskripsi atau catatan pengerjaan.
     - Teknisi dan jadwal, dengan tombol **Hubungi Penghuni** (WhatsApp).
     - Foto bukti dan ID tiket.
  4. Aksi `menunggu`:
     - **Tolak Laporan**: modal alasan (radio, 5 pilihan) + penjelasan wajib (≥10 karakter).
     - **Tugaskan Teknisi**: modal nama teknisi, jadwal, prioritas, dan catatan.
     - **Tandai Selesai**: modal keterangan pengerjaan + teknisi bertugas.
  5. Aksi `dalam_proses`: **Batalkan / Tolak** atau **Selesaikan & Konfirmasi Selesai**.
  6. **Cetak Rekap Laporan** memakai `window.print()`.
  7. Panel di dashboard punya tautan **Lihat Semua** ke halaman ini.
  8. Tombol **Tolak / Tugaskan Tukang / Tandai Selesai** di panel dashboard membuka modal yang sama dengan halaman ini (`ReportDialogs`). Modal tolak (Figma `1572:4518`) berisi:
     - Alasan dengan keterangan.
     - Penjelasan dengan penghitung karakter.
     - Checkbox **Kirim notifikasi via WhatsApp**: membuka `wa.me` ke nomor penghuni dengan pesan berisi alasan penolakan.
- **Endpoint:** sama seperti panel dashboard (`GET /owner/damage-reports?per_page=100`, `PATCH /owner/damage-reports/{id}/status`). Body PATCH kini juga mengirim `catatan_penanganan`, `nama_teknisi`, `jadwal_perbaikan` (`YYYY-MM-DD HH:mm:ss`), dan `prioritas`.
- **Komponen:**
  - `components/laporan/OwnerReportsView.tsx`, `ReportToolbar.tsx`, `ReportCard.tsx`
  - `ReportDialogs.tsx` (`RejectReportDialog`, `AssignReportDialog`, `CompleteReportDialog`)
  - `ReportSubject.tsx`, `NoteField.tsx`
  - Modal memakai `shared/components/feedback/FormDialog.tsx`.
- **Data:** `api/report.mapper.ts` (`toReportCard`, `REPORT_STATUS`) → `hooks/useOwnerReports.ts`. Filter, hitungan tab, dan paginasi (10/halaman) berjalan di klien. Query key-nya sama dengan panel dashboard, jadi kedua tampilan selalu sinkron.
- **Catatan backend:** `LaporanKerusakanService::updateStatusPenanganan` memakai `StatusLaporanKerusakan::DIPROSES`, padahal enum yang ada adalah `DALAM_PROSES`. Error ini tertelan `try/catch`, sehingga notifikasi "sedang ditangani" ke penghuni tidak terkirim.
