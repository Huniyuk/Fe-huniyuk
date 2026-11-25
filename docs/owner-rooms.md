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
Backend **belum memiliki entitas kamar** (tabel `kosts` hanya menyimpan `jumlah_kamar` dan `sisa_kamar`). Seluruh data masih **mock** (`data/rooms.mock.ts`), tetapi sudah dibungkus dalam lapisan API dan hook supaya mudah diganti:

| Fungsi FE | Usulan endpoint BE | Keterangan |
| :--- | :--- | :--- |
| `roomsApi.list()` | `GET /api/owner/rooms` | Daftar unit + penghuni aktif + tiket terbuka |
| `roomsApi.detail(id)` | `GET /api/owner/rooms/{id}` | Detail unit, inventaris, foto, kontrak |
| `roomsApi.create(payload)` | `POST /api/owner/rooms` | `name, floor, building, type, status, price, facilities[]` |

## 4. Komponen & Catatan Teknis
- **Komponen:** `RoomsView.tsx`, `RoomsToolbar.tsx`, `RoomCard.tsx`, `RoomUnitDialog.tsx`, `RoomDetailView.tsx`, `RoomTicketCard.tsx`, `RoomTenantPanel.tsx`.
- **Alur data:** `api/rooms.api.ts` (mock, delay 250 ms) → `hooks/useRooms.ts` (`useRooms`, `useRoomDetail`, `useCreateRoom`). Query key: `['owner-rooms', ...]`.
- **Filter:** filter, urutan, dan paginasi (6 per halaman) berjalan di klien.
- **Cara mengganti ke API:**
  - Ubah isi `rooms.api.ts` menjadi panggilan `http`.
  - Komponen dan hook tidak perlu diubah selama bentuk data mengikuti `types/room.type.ts`.
