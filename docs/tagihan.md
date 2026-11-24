# Tagihan Sewa & Riwayat Pembayaran

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:**
  - **Tagihan Sewa** (`/penyewa/tagihan`): tagihan aktif beserta rincian biaya, pemilihan kanal pembayaran, checkout (Midtrans Core API) dengan instruksi bayar di halaman (nomor VA / QR / deeplink), cek status, cetak tagihan/kuitansi, dan pengaturan auto-debit.
  - **Riwayat Pembayaran** (`/penyewa/tagihan/riwayat`): statistik pembayaran, filter, tabel transaksi, cetak kuitansi per baris, dan ekspor rekap CSV.
- **Role Pengguna:** User (`penghuni_kos`).
- **Folder:** `src/features/tagihan/`. Desain: Figma frame "Tagihan" (`1364:62`) & "Html → Body" (`1365:74`, riwayat).

## 2. Alur Pengguna (User Flow)

**Tagihan Sewa**
1. Pengguna membuka **Tagihan & Pembayaran** dari header atau tombol **Bayar Sekarang** di dashboard.
2. Sistem memuat `GET /penghuni/tagihan/aktif`. Bila `data: null`, tampil "Tidak ada tagihan aktif".
3. Pengguna memilih kanal (BCA/Mandiri/BRI/BNI VA, QRIS, GoPay, ShopeePay) lalu menekan **Bayar Sekarang**, yang memanggil `POST /{id}/checkout`.
4. Kartu **Instruksi Pembayaran** tampil di halaman:
   - Nomor VA dengan tombol salin, gambar QR, atau tombol membuka aplikasi e-wallet.
   - Nominal dan batas waktu bayar.

   Status tagihan menjadi `sedang_diproses`. Instruksi tetap tampil setelah halaman dimuat ulang (dari `transaksi_terakhir`). Pengguna bisa **Buat Ulang Instruksi Bayar** dengan metode lain.
5. Setelah membayar, pengguna menekan **Saya Sudah Bayar, Cek Status** (`GET /{id}/status`). Bila lunas, data dimuat ulang.
6. Toggle **Auto-Debit Sewa** memanggil `PATCH /{id}/auto-debit`.
7. **Cetak / Simpan PDF** mengambil `GET /{id}/kuitansi` (JSON), lalu membuka dokumen siap cetak di tab baru. Pengguna menyimpannya lewat dialog print browser ("Save as PDF").

**Riwayat Pembayaran**
1. Halaman memuat `GET /penghuni/tagihan/riwayat` dengan filter default tahun berjalan & `status=semua`.
2. Pengguna mencari (debounce 400 ms; backend mencocokkan nomor invoice/tagihan/kamar), memilih tahun & status, atau berpindah halaman.
3. Baris lunas punya tombol **Kuitansi**. **Unduh Rekap (CSV)** mengekspor baris yang sedang tampil.

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/penghuni/tagihan/aktif` | Tagihan aktif | `data`: `TagihanSewaResource` atau `null` |
| `GET` | `/api/penghuni/tagihan/riwayat` | Riwayat transaksi | Query: `search`, `tahun`, `status` (`semua`/`menunggu_pembayaran`/`sedang_diproses`/`lunas`/`kadaluarsa`/`batal`; tanpa status = hanya `lunas`), `page`. Response: `statistik{total_akumulasi,total_kuitansi,rata_rata_bulanan}`, `data[]` (`RiwayatPembayaranResource`), `meta` |
| `POST` | `/api/penghuni/tagihan/{id}/checkout` | Buat instruksi bayar | Body: `{ metode_pembayaran: bca_va \| mandiri_va \| bri_va \| bni_va \| qris \| gopay \| shopeepay }`. Response 201: `{ tagihan, transaksi{ order_id, nomor_va, bank, qr_code_url, deeplink_url, nominal, waktu_kadaluarsa } }` |
| `GET` | `/api/penghuni/tagihan/{id}/status` | Cek status | `data`: tagihan terbaru |
| `GET` | `/api/penghuni/tagihan/{id}/kuitansi` | Data kuitansi | JSON `{ kuitansi, detail }`. PDF dibuat di FE |
| `PATCH` | `/api/penghuni/tagihan/{id}/auto-debit` | Auto-debit | Body: `{ auto_debit: boolean }` |

Field `TagihanSewaResource` yang dipakai: `nomor_invoice`, `kamar_nomor`, `kost{kost_id,nama_kost}`, `periode_sewa{mulai,selesai}`, `jatuh_tempo{tanggal,is_terlewat}`, `rincian_biaya{biaya_sewa,biaya_listrik_air,biaya_kebersihan_keamanan,diskon,total_tagihan}`, `status`, `tanggal_bayar`, `auto_debit`, `catatan`, `transaksi_terakhir`.

Status di UI:
- `menunggu`: `menunggu_pembayaran`. Menjadi `terlambat` bila `jatuh_tempo.is_terlewat`.
- `diproses`: `sedang_diproses`.
- `lunas`: `lunas`.
- `gagal`: `kadaluarsa`, `batal`.

## 4. Komponen & Catatan Teknis
- **Komponen Utama:**
  - Tagihan: `TagihanView.tsx`, `ActiveBill.tsx` (checkout, cek status, cetak, auto-debit), `PaymentInstruction.tsx`, `InvoiceCard.tsx`, `PaymentMethods.tsx`, `AutoDebitPanel.tsx`, `BillingInfoCards.tsx`, `TagihanStates.tsx`.
  - Riwayat: `RiwayatView.tsx`, `RiwayatMetrics.tsx`, `RiwayatToolbar.tsx`, `RiwayatTable.tsx`, `RiwayatPagination.tsx`, `riwayat-export.ts` (CSV).
  - Lainnya: `tagihan-labels.ts` (status & metode), `kuitansi-print.ts` (dokumen cetak).
- **Hooks:** `useTagihan.ts` (`useTagihanAktif`, `useRiwayatPembayaran`, `useCheckoutTagihan`, `useCekStatusTagihan`, `useToggleAutoDebit`, `useKuitansi`), `usePrintKuitansi.ts`, `useRiwayatFilters.ts`. Query key: `['tagihan', 'aktif']`, `['tagihan', 'riwayat', filters]`.
- **Penanganan State:**
  - Loading: skeleton kartu invoice, metrik, dan baris tabel.
  - Empty: "Tidak ada tagihan aktif", "Belum ada riwayat pembayaran".
  - Error: pesan + **Coba Lagi**. Gagal checkout/cetak tampil sebagai toast. Pop-up diblokir menampilkan toast "Izinkan pop-up…".
- **Perbedaan dari desain Figma:**
  - Instruksi bayar tampil di halaman, bukan halaman Midtrans, karena backend memakai Core API.
  - Tab "Deposit & Tambahan" selalu 0 karena backend belum membedakan jenis tagihan.
  - "Unduh Rekap Tahunan (PDF/Excel)" menjadi ekspor CSV di sisi klien.
