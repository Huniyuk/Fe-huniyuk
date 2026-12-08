# Katalog Kos — Detail Kos

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Halaman detail satu kos (`/kos/:kosId`) yang menampilkan foto, kategori, status & jumlah kamar, harga, deskripsi, fasilitas, lokasi (Google Maps), serta kartu pengajuan sewa.
- **Role Pengguna:** User (penyewa), Owner, Admin, dan tamu (belum login). Tamu melihat header landing; pengguna login melihat header portal sesuai role.

## 2. Alur Pengguna (User Flow)
1. Pengguna membuka `/kos/:kosId` (dari kartu listing atau tautan langsung).
2. Sistem memanggil endpoint publik `GET /view-kost-details/{kosId}`.
3. Selama request berjalan, halaman menampilkan skeleton.
4. Bila kos ditemukan, halaman menampilkan detail. Bila tidak ada, tampil "Kos tidak ditemukan". Bila request gagal, tampil pesan error + tombol **Coba Lagi** (error juga muncul sebagai toast global).
5. Pengguna memilih durasi sewa, tanggal check-in, jumlah penghuni, dan mengisi nama + WhatsApp. Rincian pembayaran pertama dihitung otomatis.
6. Pengguna menekan **Ajukan Sewa**. Tamu diarahkan ke halaman masuk; pengguna login melihat dialog sukses (belum terhubung ke backend, lihat catatan).

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/view-kost-details/{id}?durasi_bulan=&jumlah_orang=` | Simulasi harga booking | `simulasi_harga.rincian` (`subtotal_sewa`, `subtotal_listrik_air`, `subtotal_kebersihan`, `total_diskon`) dan `total_tagihan`. Dipakai `usePriceSimulation` untuk Rincian Pembayaran |
| `POST` | `/api/tenant/rent/{id}` | Ajukan sewa (role penyewa) | Body: `{ tanggal_masuk: "dd/mm/yyyy", durasi_bulan, jumlah_penghuni, nama_penghuni[] }`. Kamar dipilih pemilik saat menyetujui, bukan oleh penyewa |
| `GET` | `/api/view-kost-details/{id}` | Detail satu kos (publik) | Response: `{ success, message, data: DetailKost }`. ID tidak ditemukan dibalas `400` ("gagal melihat data kost"), dan FE menampilkan "Kos tidak ditemukan" |

Bentuk `DetailKost` (Laravel `DetailkostResource`):

```json
{
  "id": "uuid",
  "nama_kost": "string | null",
  "jumlah_kamar": "number | null",
  "status_kamar": "string | null",
  "harga": "number | null",
  "alamat": "string | null",
  "deskripsi": "string | null",
  "status_verifikasi": "pending | ...",
  "catatan_admin": "string | null",
  "foto_kost": "string | null",
  "kategori": { "nama_kategori": "string | null" },
  "fasilitas": { "nama_fasilitas": ["string"] }
}
```

Bila kos belum punya fasilitas, backend mengirim `"nama_fasilitas": "Belum ada fasilitas"` (string, bukan array). Frontend memperlakukannya sebagai daftar kosong.

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `KosDetailView.tsx` (layout + status loading/kosong/error), `PhotoGallery.tsx`, `KosSummaryCard.tsx`, `RoomSections.tsx` (`KosDescription`, `RoomSpecs`, `FacilityList`, `HouseRules`), `LocationSection.tsx`, `booking/BookingCard.tsx`, `booking/MobileBookingBar.tsx`, `booking/PaymentSummary.tsx`.
- **Alur data:** `api/kos-detail.api.ts` (Axios) → `api/kos-detail.mapper.ts` (respons API → tipe `KosDetail`) → `hooks/useKosDetail.ts` (TanStack Query, key `['kos-detail', 'list']`) → komponen.
- **Pemetaan data:**
  - `foto_kost` diubah menjadi URL penuh lewat `resolveAssetUrl` (`@/shared/utils/asset-url`). Path relatif diarahkan ke `/storage/...` di host API.
  - `status_verifikasi` bernilai `verified`/`approved`/`disetujui`/dll. menampilkan lencana "Terverifikasi HuniYuk".
  - `status_kamar` yang mengandung "penuh"/"habis" ditampilkan sebagai chip merah.
  - Ikon fasilitas dipilih dari kata kunci nama (wifi, AC, kamar mandi, kasur, dll.); selain itu memakai ikon centang.
- **Penanganan State:**
  - Loading: skeleton seukuran layout halaman.
  - Kosong: "Kos tidak ditemukan", "Pemilik belum mengunggah foto kos", "Pemilik belum menambahkan fasilitas".
  - Error: pesan dari `getErrorMessage` + tombol **Coba Lagi**.
- **Booking:** durasi & diskon ada di `schemas/booking.schema.ts` (`RENT_DURATIONS`), perhitungan tagihan di `hooks/useBookingPayment.ts`. Validasi form memakai Zod + React Hook Form.
- **Data yang belum dikirim backend** (bagian terkait disembunyikan, komponennya tetap ada): pemilik kos + nomor WhatsApp (kartu pemilik & tombol survei), aturan kos, rating/ulasan, harga coret/promo, deposit, kapasitas kamar (pilihan penghuni dibatasi 2 orang lewat `DEFAULT_MAX_OCCUPANTS`).
- **Catatan:**
  - Kartu katalog di landing sudah memakai UUID dari API, sehingga tautan **Lihat Detail** langsung cocok (lihat [landing.md](landing.md)).
  - Pengajuan sewa belum terhubung ke endpoint backend (belum tersedia).

## Catatan Harga & Booking (7 Des 2026)
- `harga` di detail kos berbentuk objek (`sewa_per_bulan`, `sewa_per_bulan_setelah_diskon`, `kapasitas_per_kamar`). Mapper membaca objek maupun angka (`toPrice`), dan foto diambil dari `media[]`.
- Diskon durasi buatan FE (-5%/-10%/-15%) dihapus. Total tagihan awal berasal dari simulasi BE.
- Tamu yang menekan Ajukan Sewa diarahkan ke `/masuk` (dengan `from` ke halaman kos). Akun selain penyewa ditolak dengan toast.
- Kolom WhatsApp dihapus dari form karena BE tidak menerima field tersebut.
