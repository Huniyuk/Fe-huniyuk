# Dashboard Admin

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Panel admin platform dari data API: metrik verifikasi kos & pengguna, verifikasi kos (setujui / tolak / cabut verifikasi), rincian akun per role, dan pencarian akun. Panel escrow, kesehatan sistem, dan metrik tiket masih statis.
- **Role Pengguna:** Admin (`admin`) di `/admin`.
- **Folder:** `src/features/admin-dashboard/`.

## 2. Alur Pengguna (User Flow)
1. Setelah login sebagai admin, pengguna diarahkan ke `/admin`.
2. Admin melihat metrik: kos menunggu verifikasi, total pengguna (penghuni/pemilik), dan kos terverifikasi.
3. Di **Manajemen Kemitraan & Verifikasi Kos** (default tab "Menunggu Verifikasi"):
   - Tiap kos menampilkan kategori, lokasi, jumlah kamar, catatan admin, dan **cek kelengkapan data** (foto, alamat, deskripsi, fasilitas).
   - **Verifikasi & Setujui** / **Verifikasi Ulang** mengubah status jadi `terverifikasi`, sehingga kos tampil di katalog publik.
   - **Tolak / Revisi** / **Cabut Verifikasi** meminta konfirmasi, lalu mengubah status jadi `ditolak`, sehingga kos disembunyikan dari katalog.
   - **Lihat Kos** membuka halaman detail kos.
4. Di **Kelola Akun & Pengguna**, admin melihat jumlah akun per role dan bisa mencari akun (min. 2 huruf; nama, email, atau nomor HP).

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/dashboard/summary` | Ringkasan dashboard | `ringkasan_transaksi`, `ringkasan_properti`, `ringkasan_pengguna`. Dinormalisasi oleh `api/summary.mapper.ts` (`toAdminSummary`), yang juga masih membaca bentuk lama (`volume_transaksi`, `permintaan_kemitraan`) |
| `GET` | `/api/admin/transactions?per_page=100` | Daftar transaksi Midtrans | `order_id`, `metode_label`, `nomor_va`, `nominal`, `status_transaksi`, `tagihan`, `penghuni`, `kost.owner_name` |
| `GET` | `/api/admin/transactions/summary` | KPI transaksi | `total_transaksi`, `settlement_count`, `total_nominal_settlement`, `pending_count`, `total_nominal_pending`, `expired_count`, `cancelled_count` |
| `GET` | `/api/admin/users/stats` | Jumlah akun per role | `penghuni_kos`, `owner_kos`, `admin`, `total_pengguna` |
| `GET` | `/api/admin/view-all-details` | Semua kos + detail | `data[]`: `DetailkostResource` |
| `GET` | `/api/admin/view-kost-details/{id}` | Detail kos untuk kurasi | `media[]`, `owner.nama`, `kamars[]`, `fasilitas`, `catatan_admin` |
| `PATCH` | `/api/admin/update-kost` | Ubah status verifikasi / simpan catatan | Body: `{ kost_id, status_verifikasi?, catatan_admin? }` (field lain `sometimes` saat PATCH) |
| `GET` | `/api/admin/users?search=…&per_page=…` | Pencarian & direktori akun | 5 baris untuk panel dashboard, 100 baris untuk halaman Kelola Akun |


## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `AdminDashboardView.tsx`, `AdminMetricCards.tsx`, `PartnerPanel.tsx`, `PartnerItem.tsx`, `AccountPanel.tsx`, `TransactionPanel.tsx`, `VerificationPanel.tsx`, `AdminPanel.tsx`.
- **Alur data:** `api/admin.api.ts` → `api/admin.mapper.ts` (`toPartner`, `partnerCounts`, `buildMetrics`, `buildUserBreakdown`) → `hooks/useAdminDashboard.ts` (`useAdminKos`, `useAdminKosDetail`, `useAdminSummary`, `useUserCounts`, `useVerifyKos`, `useSaveCurationNote`, `useUserSearch`). Query key: `['admin-dashboard', 'kos' | 'summary' | 'user-counts' | 'user-search']`.
- **Metrik:** kos menunggu verifikasi, total pengguna, kos terverifikasi, dan transaksi lunas (dari `ringkasan_transaksi`).
- **Penanganan State:**
  - Loading: skeleton daftar kos & ringkasan transaksi, metrik "…".
  - Empty: "Tidak ada kos pada status ini", "Tidak ada akun yang cocok".
  - Error: pesan + **Coba Lagi**. Gagal verifikasi tampil sebagai toast.
- **Detail kurasi (`/admin/kos/:kosId`):** foto dari `media[]`/`foto_kost`, peta dari alamat, checklist kelengkapan (foto, alamat, deskripsi, fasilitas, tipe kamar), tipe kamar, dan catatan kurasi yang benar-benar tersimpan ke `catatan_admin`. Blok dokumen legal (KTP/SHM/PBB) dihapus karena BE belum menyimpan dokumen.
- **Catatan backend:** `/admin/users` dan `/admin/users/stats` butuh kolom `users.is_suspended`. Bila migrasi belum dijalankan, endpoint mengembalikan 500.


## 5. Halaman Verifikasi & Kurasi Properti Kos (`/admin/kos`)
- **Desain Figma:** `1453:82`. Halaman dibuka dari menu **Manajemen** atau tautan **Buka Halaman Kurasi** di panel kemitraan.
- **Alur:**
  1. Tab **Menunggu Kurasi / Semua Kos Terverifikasi / Perlu Revisi / Ditolak**, masing-masing dengan jumlahnya.
  2. Filter:
     - Pencarian: nama, alamat, atau pemilik.
     - Tipe kos: dari `kategori.nama_kategori`.
     - Status kelayakan: data lengkap / belum lengkap.
     - Area/kota: segmen terakhir alamat.
  3. Kolom tabel:
     - Properti: foto, tipe • kamar, alamat.
     - Pemilik: `owner.nama` + jumlah listing.
     - Kelengkapan: foto, alamat, fasilitas, harga, deskripsi.
     - Status kurasi.
     - Tombol tinjau.
  4. Modal **Tinjau & Kurasi Properti** berisi ringkasan kos dan pilihan keputusan:
     - Pilihan: **Setujui & Publikasikan**, **Minta Revisi**, atau **Tolak Listing**.
     - Catatan wajib untuk revisi atau tolak.
  5. **Ekspor Data Listing (CSV)** mengunduh baris pada tab aktif (UTF-8 BOM, aman untuk Excel).
- **Endpoint:**
  - `GET /admin/view-all-details`.
  - `PATCH /admin/update-kost` dengan `status_verifikasi`: `terverifikasi` | `perlu_revisi` | `ditolak`, plus `catatan_admin`.
  - Kolom `status_verifikasi` di BE berupa string bebas (default `pending`).
- **Komponen:** `components/kurasi/KosCurationView.tsx`, `CurationToolbar.tsx`, `CurationRow.tsx`, `CurationReviewDialog.tsx`, dan `shared/components/ui/Pagination.tsx`.
- **Data:** `api/curation.mapper.ts` (`toCurationRows`, `curationCsv`) → `hooks/useKosCuration.ts`. Query key-nya sama dengan panel dashboard (`adminKeys.kos()`).
- **Batasan backend:**
  - Dokumen legal (sertifikat/PBB/KTP) belum ada di BE, jadi kolom kelengkapan hanya memeriksa data listing.
  - `update_kost` jatuh ke `Kost::first()` bila `kost_id` tidak ditemukan.

## 6. Halaman Monitoring Transaksi (`/admin/transaksi`)
- **Komponen:** `AdminTransactionsView.tsx`, `TransactionTable.tsx`, `TransactionDetailModal.tsx`, `TxStatusBadge.tsx`. Hook: `useAdminTransactions`. Mapper: `api/transaction.mapper.ts`.
- **Status:** `settlement`/`capture` → Lunas, `expire`/`cancel`/`deny` → Kedaluwarsa/Batal, lainnya → Menunggu Pembayaran.
- **KPI** dari `/admin/transactions/summary`; angka tab dihitung dari daftar transaksi. Tidak ada lagi data mock atau angka tetap.
- **Belum ada di BE:** pencairan dana escrow ke pemilik (tidak ada endpoint), jadi tidak ada tombol "Cairkan Escrow".
