# Katalog & Inventaris Kamar (Owner)

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Daftar seluruh unit kamar milik pemilik, dengan filter lantai/status, detail kamar (penghuni, kontrak, tiket, inventaris), dan modal **Tambah Unit Kamar**.
- **Role Pengguna:** Owner (`owner_kos`).
  - `/pemilik/kamar`: menu **Properti**.
  - `/pemilik/kamar/:roomId`: detail kamar.
- **Folder:** `src/features/owner-rooms/`.
- **Desain Figma:**
  - `Total kamar` (`1529:161`)
  - `Detail kos` / detail kamar (`1529:1606`)
  - `Filter` / Tambah & Filter Unit Kamar (`1554:142`, `1554:291`)

## 2. Alur Pengguna (User Flow)
1. Pemilik memfilter kamar dengan beberapa kontrol:
   - **Lantai:** chip Semua Lantai / Lantai N.
   - **Pencarian:** nomor kamar, nama penghuni, atau tipe.
   - **Urutan:** nomor naik/turun, atau tarif termurah/termahal.
   - **Status:** Semua, Terisi, Kosong/Siap Huni, atau Ada Tiket Perbaikan.
2. Kartu kamar menampilkan beberapa informasi:
   - Status dan tiket.
   - Spesifikasi.
   - Penghuni, beserta status bayar dan sisa masa sewa.
   - Tarif.
   - Tautan **Lihat Detail Kamar**.
3. Halaman detail menampilkan beberapa bagian:
   - Galeri.
   - Tiket perbaikan aktif, dengan tautan ke `/pemilik/laporan`.
   - Spesifikasi dan inventaris.
   - Profil penghuni, dengan tombol WhatsApp.
   - Progres kontrak dan status tagihan bulan berjalan.
4. **Tambah Unit Kamar** membuka modal untuk mengisi data unit:
   - Wajib: nomor/nama kamar, lantai & gedung, tipe, status unit, dan tarif.
   - Fasilitas dipilih lewat chip.
   - **Simpan & Terapkan** menambah unit ke daftar.

## 3. Daftar Endpoint API
| Method | Endpoint | Dipakai untuk | Keterangan |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/owner/rooms?per_page=100` | Daftar kamar milik owner | `data[]`: `KamarResource` (`nama_kamar`, `nomor_kamar`, `tipe_kamar`, `lantai`, `jumlah_unit`, `sisa_unit`, `status_kamar`, `fasilitas[]`, `media[]`, `kost`) |
| `GET` | `/api/owner/rooms/{id}` | Detail kamar | `DetailKamarResource` (harga, simulasi harga, media, fasilitas) |
| `POST` | `/api/owner/kosts/{kostId}/rooms` | Tambah kamar | Wajib: `nama_kamar`, `harga_sewa_per_bulan`. Opsional: `nomor_kamar`, `tipe_kamar`, `lantai`, `ukuran_kamar`, `kapasitas_maks`, `jumlah_unit`, `sisa_unit`, `status_kamar` (`tersedia`/`terisi`/`maintenance`), `fasilitas[]` |
| `GET` | `/api/owner/damage-reports?per_page=100` | Tiket aktif per kamar | Dicocokkan lewat `kost.kost_id` + `kamar_nomor` (= `nomor_kamar` atau `nama_kamar`) |
| `GET` | `/api/owner/view-reservation?per_page=100` | Penghuni aktif di detail kamar | Reservasi `disetujui` dengan `kamar_id` yang sama |
| `GET` | `/api/owner/view-all?per_page=100` | Pilihan kos di dialog tambah kamar | Difilter di FE: `nama_owner` = nama user login |


## 4. Komponen & Catatan Teknis
- **Komponen:** `RoomsView.tsx`, `RoomsToolbar.tsx`, `RoomCard.tsx`, `RoomUnitDialog.tsx`, `RoomDetailView.tsx`, `RoomTicketCard.tsx`, `RoomTenantPanel.tsx`, `room-status.ts`.
- **Alur data:** `api/rooms.api.ts` → `api/rooms.mapper.ts` (`toRoom`, `toRoomDetail`, `ticketsFor`) → `hooks/useRooms.ts` (`useRooms`, `useRoomDetail`, `useOwnerKosOptions`, `useCreateRoom`). Query key: `['owner-rooms', ...]`.
- **Model kamar:** satu baris BE = satu tipe kamar dengan `jumlah_unit` dan `sisa_unit`, bukan satu pintu. Status `terisi` juga dipakai bila `sisa_unit` = 0.
- **Filter:** lantai, status (tersedia/terisi/ada tiket), pencarian, urutan, dan paginasi (6 per halaman) berjalan di klien.
- **Empty state:** "Belum ada kamar…" bila owner belum membuat kamar; foto, fasilitas, dan penghuni kosong punya pesan masing-masing.
- **Catatan backend:**
  - `/owner/view-all` masih mengembalikan semua kos. Pilihan kos difilter dari `nama_owner`, jadi rawan bila dua owner bernama sama. Usulan: tambahkan `user_id` di `KostResource` atau endpoint kos milik owner.
  - Laporan kerusakan hanya menyimpan `kamar_nomor` (teks), belum `kamar_id`, sehingga pencocokan tiket berbasis teks.
  - Upload foto kamar (`media[]`) belum dipakai di dialog tambah kamar.

