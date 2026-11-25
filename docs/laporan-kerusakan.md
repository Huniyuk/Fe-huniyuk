# Laporan Kerusakan (Buat Laporan)

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Formulir bagi penghuni untuk melaporkan kerusakan fasilitas kamar: memilih kategori, menulis judul & deskripsi, serta melampirkan bukti foto/video. Laporan bisa dikirim langsung atau disimpan sebagai draf.
- **Role Pengguna:** User (`penghuni_kos`) di `/penyewa/laporan/buat`.
- **Folder:** `src/features/laporan-kerusakan/`. Desain: Figma frame "Tambah laporan" (`1236:75`).

## 2. Alur Pengguna (User Flow)
1. Pengguna membuka **Laporan & Keluhan** dari header.
2. **Bagian 1 (Data Kamar & Penghuni):**
   - Nama & nomor WhatsApp diambil dari sesi login.
   - Kos dipilih dari daftar `GET /tenant/view-all`. Pilihan terisi otomatis bila tagihan aktif menyebut kos, atau bila hanya ada satu kos.
   - Nomor kamar terisi dari tagihan aktif bila tersedia.
3. **Bagian 2:** pengguna memilih kategori (8 pilihan sesuai enum backend), mengisi judul, dan deskripsi (20–500 karakter).
4. **Bagian 3:** pengguna menyeret atau memilih file (maks. 3 foto JPG/PNG + 1 video MP4/MOV, masing-masing ≤ 10MB). Pratinjau tampil dan file bisa dihapus.
5. Pengguna menekan **Kirim Laporan Kerusakan Sekarang** (`is_draft=0`) atau **Simpan Draf Laporan** (`is_draft=1`).
6. Dialog sukses menampilkan nomor tiket, lalu tombol **Lihat Daftar Laporan**.

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/tenant/damage-reports` | Buat laporan / draf | Multipart: `kost_id`*, `kamar_nomor`, `kategori`*, `judul`*, `deskripsi`*, `kontak_pelapor`, `is_draft` (`1`/`0`), `bukti_files[]`. Response 201: `{ message, data: LaporanKerusakanResource }` |
| `GET` | `/api/tenant/view-all` | Pilihan kos | `data: KostResource[]` (`id`, `nama_kost`, `alamat`) |
| `GET` | `/api/tenant/invoices/active` | Prefill kos & kamar | Opsional, dipanggil tanpa toast error (`meta.silent`). Lihat [tagihan.md](tagihan.md) |

Nilai `kategori`: `ac_pendingin`, `kelistrikan_lampu`, `pipa_kamar_mandi`, `mebel_furnitur`, `pintu_kunci`, `dinding_plafon`, `kebersihan_area`, `lainnya`.

Endpoint backend lain yang **sudah ada tetapi belum dipakai** FE: `GET /tenant/damage-reports` (daftar + `counters` + `meta`), `GET /tenant/damage-reports/dashboard-summary`, `GET/PUT/POST/DELETE /tenant/damage-reports/{id}`.

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `LaporanFormView.tsx` (layout), `ReporterSection.tsx` (Bagian 1), `DamageDetailsSection.tsx` (Bagian 2), `EvidenceUploader.tsx` (Bagian 3), `CategoryPicker.tsx`, `FormSection.tsx`, `form-styles.ts`.
- **Hooks:** `useLaporanForm` (state form, prefill kos & kamar, submit kirim/draf, dialog hasil), `useCreateLaporan` (mutasi, invalidate `['laporan-kerusakan']`), `useKosOptions` (query).
- **Skema:** `laporan.schema.ts` berisi `laporanSchema`, `KATEGORI_OPTIONS`, dan `validateEvidence` (batas jumlah, tipe, dan ukuran file).
- **Penanganan State:**
  - Loading: tombol disabled dengan teks "Mengirim…" / "Menyimpan…". Select kos menampilkan "Memuat daftar kos…".
  - Error: 422 dipetakan ke field. Error `bukti_files.*` tampil di area unggah. Gagal memuat daftar kos menampilkan tombol muat ulang.
  - Empty: nomor WhatsApp kosong menampilkan tautan ke halaman Profil.
- **Perbedaan dari desain Figma:**
  - Label judul memakai "Judul / Pokok Masalah" (teks di desain "Atau masalah lain nya").
  - Batas file mengikuti backend: 10MB, bukan 15MB.
  - Kategori duplikat di desain ("Pipa & Kamar Mandi" ×4) diganti 8 kategori sesuai enum backend.
  - Ditambahkan pilihan kos & nomor kamar karena `kost_id` wajib diisi dan belum ada endpoint "kamar saya".
- **Daftar laporan** (`/penyewa/laporan`, fitur `tenant-complaint`, UI dari rekan tim) memakai `GET /tenant/damage-reports?per_page=100` (`useLaporanList`). Data dipetakan di `tenant-complaint/api/complaint.mapper.ts`: `counters` ke kartu ringkasan, `data[]` ke kartu tiket. Tab, pencarian, dan pagination (10 per halaman) berjalan di sisi klien.
