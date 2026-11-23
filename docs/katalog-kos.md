# Katalog Kos — Detail Kos

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Halaman detail satu kos (`/kos/:kosId`) yang menampilkan foto, kategori, status & jumlah kamar, harga, deskripsi, fasilitas, lokasi (Google Maps), serta kartu pengajuan sewa.
- **Role Pengguna:** User (penyewa), Owner, Admin, dan tamu (belum login). Tamu melihat header landing; pengguna login melihat header portal sesuai role.

## 2. Alur Pengguna (User Flow)
1. Pengguna membuka `/kos/:kosId` (dari kartu listing atau tautan langsung).
2. Sistem memanggil `GET /owner/lihat_semua_detail`, lalu mencari kos dengan `id === kosId`.
3. Selama request berjalan, halaman menampilkan skeleton.
4. Bila kos ditemukan, halaman menampilkan detail. Bila tidak ada, tampil "Kos tidak ditemukan". Bila request gagal, tampil pesan error + tombol **Coba Lagi** (error juga muncul sebagai toast global).
5. Pengguna memilih durasi sewa, tanggal check-in, jumlah penghuni, dan mengisi nama + WhatsApp. Rincian pembayaran pertama dihitung otomatis.
6. Pengguna menekan **Ajukan Sewa**. Tamu diarahkan ke halaman masuk; pengguna login melihat dialog sukses (belum terhubung ke backend, lihat catatan).

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/owner/lihat_semua_detail` | Mengambil semua kos beserta detailnya | Butuh token Sanctum role `owner_kos`. Response: `{ success, message, data: DetailKost[] }` |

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
  - Endpoint berada di grup `owner`, sehingga tamu/penyewa akan mendapat 401/403. Backend juga menyediakan `GET /lihat_semua_detail` (publik) dan `GET /lihat_detail_kost/{id}`. Ganti `LIST_DETAIL_ENDPOINT` di `kos-detail.api.ts` bila endpoint publik yang dipakai.
  - Kartu listing di landing page masih memakai data contoh dengan id non-UUID, sehingga detail dari sana menampilkan "Kos tidak ditemukan" sampai listing landing diambil dari API.
  - Pengajuan sewa belum terhubung ke endpoint backend (belum tersedia).
