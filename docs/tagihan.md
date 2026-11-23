# Tagihan Sewa & Riwayat Pembayaran

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:**
  - **Tagihan Sewa** (`/penyewa/tagihan`): tagihan aktif beserta rincian, pemilihan kanal pembayaran, checkout (Midtrans), cek status, unduh tagihan/kuitansi, dan pengaturan auto-debit.
  - **Riwayat Pembayaran** (`/penyewa/tagihan/riwayat`): ringkasan pengeluaran, tab jenis transaksi, filter, tabel transaksi, unduh kuitansi per baris, dan ekspor rekap CSV.
- **Role Pengguna:** User (`penghuni_kos`).
- **Folder:** `src/features/tagihan/`. Desain: Figma frame "Tagihan" (`1364:62`) & "Html → Body" (`1365:74`, riwayat).

## 2. Alur Pengguna (User Flow)

**Tagihan Sewa**
1. Pengguna membuka **Tagihan & Pembayaran** dari header atau tombol **Bayar Sekarang** di dashboard.
2. Sistem memuat `GET /penghuni/tagihan/aktif`:
   - Ada tagihan: tampil kartu invoice (status, nomor faktur, jatuh tempo + sisa hari, rincian, total).
   - Tidak ada tagihan (data `null` atau 404): tampil "Tidak ada tagihan aktif".
3. Pengguna memilih kanal (BCA VA / Mandiri VA / QRIS / GoPay-ShopeePay) lalu menekan **Bayar Sekarang**.
4. Tab baru dibuka seketika (agar tidak terblokir popup blocker). Setelah `POST /{id}/checkout` membalas, tab diarahkan ke `redirect_url`.
5. Setelah membayar, pengguna menekan **Saya Sudah Bayar, Cek Status** (`GET /{id}/status`). Bila lunas, data tagihan dimuat ulang.
6. Toggle **Auto-Debit Sewa** memanggil `PATCH /{id}/auto-debit`. **Download Tagihan/Kuitansi PDF** memanggil `GET /{id}/kuitansi`.

**Riwayat Pembayaran**
1. Halaman memuat `GET /penghuni/tagihan/riwayat` dengan filter default tahun berjalan.
2. Pengguna mengganti tab (Semua / Sewa Kamar / Deposit & Tambahan), mencari (debounce 400 ms), memilih tahun & status, atau berpindah halaman.
3. Baris berstatus lunas punya tombol **Kuitansi**. **Unduh Rekap (CSV)** mengekspor baris yang sedang tampil.

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/penghuni/tagihan/aktif` | Tagihan aktif | `data`: objek tagihan atau `null` |
| `GET` | `/api/penghuni/tagihan/riwayat` | Riwayat transaksi | Query: `search`, `tahun`, `status`, `jenis`, `page`. Response: `data[]` + `meta` (paginasi) + opsional `summary` |
| `GET` | `/api/penghuni/tagihan/{id}` | Detail tagihan | Belum dipakai |
| `POST` | `/api/penghuni/tagihan/{id}/checkout` | Mulai pembayaran | Body: `{ metode_pembayaran: bca_va \| mandiri_va \| qris \| ewallet }`. Response: `redirect_url` (dan/atau `snap_token`) |
| `GET` | `/api/penghuni/tagihan/{id}/status` | Cek status pembayaran | Response: objek tagihan terbaru |
| `GET` | `/api/penghuni/tagihan/{id}/kuitansi` | Unduh kuitansi | PDF (blob) atau JSON berisi `url` |
| `PATCH` | `/api/penghuni/tagihan/{id}/auto-debit` | Aktif/nonaktif auto-debit | Body: `{ auto_debit: boolean }` |

> ⚠️ **Bentuk respons belum dikonfirmasi.** `PenghuniTagihanController` belum ada di repo backend (`origin/main`) saat fitur ini dibuat, sehingga nama field dibaca lewat beberapa alias di `api/tagihan.mapper.ts`. Contoh: total dari `total` / `total_tagihan` / `jumlah` / `gross_amount`, status dari `status` / `status_pembayaran`. Setelah resource backend final, sesuaikan alias di file tersebut (satu-satunya tempat yang perlu diubah). Nama body `metode_pembayaran` dan `auto_debit` juga asumsi.

Normalisasi status:
- `lunas`: `paid`, `lunas`, `settlement`, `success`, `capture`.
- `menunggu`: `unpaid`, `belum_bayar`, `pending`.
- `terlambat`: `overdue`, `terlambat`.
- `gagal`: `expire`, `cancel`, `failed`, `deny`.

## 4. Komponen & Catatan Teknis
- **Komponen Utama:**
  - Tagihan: `TagihanView.tsx`, `ActiveBill.tsx` (alur checkout, cek status, unduh, auto-debit), `TagihanStates.tsx`, `InvoiceCard.tsx`, `PaymentMethods.tsx`, `AutoDebitPanel.tsx`, `BillingInfoCards.tsx` (`BillingInfoCards`, `HistoryBanner`).
  - Riwayat: `RiwayatView.tsx`, `RiwayatMetrics.tsx`, `RiwayatToolbar.tsx` (tab + filter), `RiwayatTable.tsx` (tabel di desktop, kartu di mobile), `RiwayatPagination.tsx`, `riwayat-export.ts` (CSV).
  - Label status/metode: `tagihan-labels.ts`.
- **Hooks (`useTagihan.ts`):** `useTagihanAktif({ silent })`, `useRiwayatPembayaran(filters)` (`keepPreviousData`), `useCheckoutTagihan`, `useCekStatusTagihan`, `useToggleAutoDebit`, `useDownloadKuitansi`; `useRiwayatFilters.ts` (state filter, debounce pencarian, hitungan tab & ringkasan). Query key: `['tagihan', 'aktif']`, `['tagihan', 'riwayat', filters]`.
- **Ringkasan riwayat:** memakai `summary` dari backend bila ada. Bila tidak, dihitung dari baris yang dimuat: total lunas, rata-rata tagihan sewa lunas, dan jumlah kuitansi.
- **Filter:** dikirim sebagai query ke backend. Bila backend belum mendukung, filter yang sama juga diterapkan di sisi klien pada halaman yang sedang dimuat.
- **Penanganan State:**
  - Loading: skeleton kartu invoice, metrik, dan baris tabel.
  - Empty: "Tidak ada tagihan aktif", "Belum ada riwayat pembayaran", "Tidak ada transaksi yang cocok dengan filter".
  - Error: pesan + tombol **Coba Lagi**. Gagal checkout/unduh tampil sebagai toast.
- **Perbedaan dari desain Figma:**
  - Nomor VA di kartu metode dihilangkan karena VA dibuat setelah checkout.
  - Angka denda & tanggal di kartu kebijakan dibuat umum (tidak ada data dari API).
  - "Unduh Rekap Tahunan (PDF/Excel)" menjadi ekspor CSV di sisi klien (belum ada endpoint rekap).
  - Sparkline di metrik rata-rata diganti ikon.
- **Shared baru:** `shared/components/layout/Breadcrumb.tsx` dan helper tanggal di `shared/utils/date.ts` (`formatDateLong`, `formatDateShort`, `formatTime`, `formatMonthYear`, `daysUntil`, `yearOf`). `queryClient` sekarang melewati toast untuk query dengan `meta.silent`.
