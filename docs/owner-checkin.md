# Persetujuan Check-in & Check-out (Owner)

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Pusat persetujuan permohonan check-in dan check-out penghuni. Pemilik dapat menyetujui atau menolak setiap permohonan.
  - **Check-in:** verifikasi identitas dan deposit.
  - **Check-out:** inspeksi inventaris dan pengembalian deposit.
- **Role Pengguna:** Owner (`owner_kos`) di `/pemilik/check-in` (menu **Check in/out**).
- **Folder:** `src/features/owner-checkin/`.
- **Desain Figma:** frame `Check in/out` (node `1560:433`).

## 2. Alur Pengguna (User Flow)
1. Tab yang tersedia:
   - Semua Permohonan.
   - Permohonan Check-in.
   - Permohonan Check-out.
   - Riwayat & Log Selesai (permohonan yang sudah disetujui/ditolak).
2. Pencarian berdasarkan nama, nomor kamar, atau nomor WA.
3. Setiap kartu menampilkan:
   - Jadwal dan kesiapan.
   - Data penghuni dan kamar.
   - Kontrak.
   - Daftar cek (KTP, deposit, inventaris).
   - Catatan dan tautan WhatsApp.
4. Tombol aksi:
   - **Terima & Setujui** langsung menyetujui permohonan.
   - **Tolak** meminta konfirmasi lebih dulu.
   - Hasil aksi ditampilkan sebagai toast.

## 3. Daftar Endpoint API
| Method | Endpoint | Dipakai untuk | Keterangan |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/owner/view-reservation?per_page=100` | Daftar permohonan | `data[]`: `ReservarsiResource` (`nama_penyewa`, `nama_kost`, `kamar`, `tanggal_masuk`, `tanggal_keluar`, `durasi_bulan`, `status`, `label_pembayaran`, `sudah_lunas`) |
| `PATCH` | `/api/owner/update_status/{id}` | Setujui / tolak check-in | Body: `{ status: disetujui \| ditolak, alasan_penolakan, kamar_id }`. Alasan **wajib** bila ditolak. `kamar_id` **wajib** saat menyetujui bila kos punya data kamar |
| `GET` | `/api/owner/kosts/{kostId}/rooms` | Pilihan kamar di dialog persetujuan | `sisa_unit` 0 ditampilkan nonaktif |

Turunan data di FE (`api/checkin.mapper.ts`):
- Reservasi `pending` → permohonan **check-in** menunggu persetujuan.
- Reservasi `disetujui` → riwayat check-in. Bila `tanggal_keluar` ≤ 30 hari lagi → **jadwal check-out** (status Terjadwal, tanpa tombol aksi).
- Reservasi `ditolak` → riwayat, dengan alasan penolakan.


## 4. Komponen & Catatan Teknis
- **Komponen:** `CheckinView.tsx` (tab, pencarian, grup check-in/check-out), `MovementCard.tsx`, `RejectMovementDialog.tsx` (alasan wajib, maks. 500 karakter).
- **Alur data:** `api/checkin.api.ts` → `api/checkin.mapper.ts` → `hooks/useCheckin.ts` (`useCheckin`, `useDecideMovement`). Query key: `['owner-checkin', 'list']`. Keputusan juga meng-invalidate `['owner-reservations']`, dan sebaliknya.
- Panel **Aktivitas Check-in / Check-out** di dashboard owner memakai query yang sama lewat `owner-dashboard/hooks/useOwnerMovements.ts` (3 item teratas).
- **Catatan backend:** belum ada endpoint persetujuan check-out / pengembalian deposit, sehingga check-out hanya ditampilkan sebagai jadwal.

## Persetujuan dengan Pemilihan Kamar
- Halaman Reservasi (`/pemilik/reservasi`) dan Check-in memakai `owner-reservations/components/ApproveReservationDialog.tsx`.
- Dialog memuat kamar kos terkait. Bila kos belum punya kamar, persetujuan dikirim tanpa `kamar_id`.
- Penolakan di halaman Reservasi kini mewajibkan alasan (sesuai aturan BE `required_if:status,ditolak`).
