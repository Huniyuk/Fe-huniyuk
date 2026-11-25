# Registrasi Properti Kos (Owner)

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Form pendaftaran kos baru milik pemilik. Hasilnya masuk antrean kurasi admin dengan `status_verifikasi = pending`.
- **Role Pengguna:** Owner (`owner_kos`) di `/pemilik/properti/daftar`. Halaman ini dibuka dari tombol **Daftarkan Kos Baru** di `/pemilik/kamar`.
- **Folder:** `src/features/owner-property/`.
- **Desain Figma:** frame `Properti` (node `1472:1175`).

## 2. Alur Pengguna (User Flow)
1. **Bagian 1:** nama dan email pemilik diambil dari akun yang login (hanya-baca).
2. **Bagian 2:** isi nama properti, total unit kamar, tipe kos (Campur / Putra / Putri), alamat, provinsi, kota, kode pos, dan koordinat (opsional).
3. **Bagian 3:** isi tarif sewa per bulan, kapasitas per kamar, biaya listrik & air (opsional), fasilitas utama (opsional), dan deskripsi (30–1000 karakter).
4. **Bagian 4:** isi URL foto fasad (opsional, dengan pratinjau). Slot dokumen legal (sertifikat, PBB, KTP) tampil sebagai **Segera Hadir**.
5. Centang persetujuan S&K, lalu tekan **Ajukan Pendaftaran & Verifikasi Properti**.
   - Jika berhasil, dialog sukses muncul dan tombolnya kembali ke `/pemilik`.
   - Error 422 dipetakan ke field form.
6. **Simpan Sebagai Draft** menyimpan isian ke `localStorage` (`huniyuk-property-draft`). Isian ini dimuat ulang saat halaman dibuka lagi dan dihapus setelah pengajuan berhasil.

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/owner/add-kost` | Daftarkan kos baru | Body: `nama_kost`, `jumlah_kamar`, `sisa_kamar` (= jumlah kamar), `status_kamar: "tersedia"`, `alamat`, `harga`, `kapasitas_per_kamar`, `biaya_listrik_air?`, `deskripsi`, `nama_kategori` (`Campur`/`Putra`/`Putri`), `nama_fasilitas?`, `foto_kost?` (URL) |

Isi field `alamat` dan `deskripsi`:
- `alamat` dikirim sebagai `"{alamat}, {kota}, {provinsi} {kode_pos}"`.
- Koordinat ditambahkan di akhir `deskripsi` karena BE belum punya kolom lokasi.

## 4. Komponen & Catatan Teknis
- **Komponen:**
  - `PropertyFormView.tsx` (layout + footer persetujuan)
  - `OwnerIdentitySection.tsx`, `PropertyDetailSection.tsx`, `PropertyPricingSection.tsx`, `PropertyDocumentSection.tsx`
  - `PropertySidebar.tsx` (tahapan verifikasi, keuntungan mitra, bantuan)
  - `Field.tsx`
- **Form:** React Hook Form + Zod (`schemas/property.schema.ts`). Angka disimpan sebagai string di form, lalu dikonversi di `toAddKostPayload` (`api/property.api.ts`).
- **Shared:** `FormSection` dan `form-styles` dipindah ke `src/shared/components/form/` supaya dipakai bersama form laporan kerusakan.
- **Keterbatasan backend:**
  - Kategori dan fasilitas hanya terhubung bila namanya **sudah ada** di tabel `kategoris` / `fasilitas`, karena BE mencari dengan `where(nama)`. Tidak ada endpoint daftar kategori/fasilitas untuk dropdown.
  - BE hanya menerima **satu** fasilitas.
  - Belum ada endpoint unggah dokumen legal maupun foto. `foto_kost` hanya berupa string URL.
