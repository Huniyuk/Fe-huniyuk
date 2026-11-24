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
| `GET` | `/api/admin/lihat_semua_detail` | Semua kos + detail | `data[]`: `DetailkostResource` (`status_verifikasi`: `pending` / `terverifikasi` / `ditolak`, `catatan_admin`) |
| `PATCH` | `/api/admin/ubah_kost` | Ubah status verifikasi | Body: `{ kost_id, nama_kost, jumlah_kamar, status_kamar, status_verifikasi, catatan_admin }`. Tiga field pertama wajib menurut `KostRequest` |
| `GET` | `/api/admin/users?per_page=1[&role=…]` | Jumlah akun | Dibaca dari `meta.total` (semua, `penghuni_kos`, `owner_kos`, `admin`) |
| `GET` | `/api/admin/users?search=…&per_page=5` | Pencarian akun | `data[]`: `UserResource` (`name`, `email`, `phone_number`, `role`) |

Endpoint backend yang **tersedia tetapi belum dipakai**: `GET/POST/PUT/DELETE /admin/users/{user}` (CRUD pengguna), `DELETE /admin/hapus_kost/{id}`.

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `AdminDashboardView.tsx`, `AdminMetricCards.tsx`, `PartnerPanel.tsx`, `PartnerItem.tsx`, `AccountPanel.tsx`, `EscrowPanel.tsx`, `SystemHealthPanel.tsx`, `AdminPanel.tsx`.
- **Alur data:** `api/admin.api.ts` → `api/admin.mapper.ts` (`toPartner`, `partnerCounts`, `buildMetrics`, `buildUserBreakdown`) → `hooks/useAdminDashboard.ts` (`useAdminKos`, `useUserCounts`, `useVerifyKos`, `useUserSearch`). Query key: `['admin-dashboard', 'kos' | 'user-counts' | 'user-search']`.
- **Penanganan State:**
  - Loading: skeleton daftar kos, metrik "…".
  - Empty: "Tidak ada kos pada status ini", "Tidak ada akun yang cocok".
  - Error: pesan + **Coba Lagi**. Gagal verifikasi tampil sebagai toast.
- **Masih statis (belum ada endpoint):** metrik "Kendala Teknis & Tiket" (`ticketMetric`), panel escrow, kesehatan sistem & tiket, footer.
- **Catatan:** tab "Ditolak / Perlu Revisi" memetakan `status_verifikasi = ditolak`. Catatan admin diisi otomatis dengan teks standar saat menyetujui atau menolak.
