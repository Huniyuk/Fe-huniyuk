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
Backend **belum memiliki** endpoint check-in/check-out. Data masih **mock** (`data/checkin.mock.ts`) di balik lapisan API:

| Fungsi FE | Usulan endpoint BE | Keterangan |
| :--- | :--- | :--- |
| `checkinApi.list()` | `GET /api/owner/move-requests` | Permohonan check-in/out + daftar cek |
| `checkinApi.decide(id, state)` | `PATCH /api/owner/move-requests/{id}` | Body: `{ status: disetujui \| ditolak }` |

## 4. Komponen & Catatan Teknis
- **Komponen:** `CheckinView.tsx` (tab, pencarian, grup check-in/check-out, dialog konfirmasi tolak), `MovementCard.tsx`.
- **Alur data:** `api/checkin.api.ts` (mock) → `hooks/useCheckin.ts` (`useCheckin`, `useDecideMovement`). Query key: `['owner-checkin', 'list']`.
- Panel **Pergerakan Tamu** di dashboard owner (`MovementPanel`) masih memakai data statisnya sendiri.
