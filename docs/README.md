# Dokumentasi Fitur HuniYuk Frontend

Satu file per fitur (SOP §4). Perbarui file terkait setiap kali alur atau endpoint fitur berubah.

| Dokumen | Fitur (`src/features/`) | Route | Sumber data |
| :--- | :--- | :--- | :--- |
| [auth.md](auth.md) | `auth` | `/masuk`, `/daftar`, `/lupa-sandi`, `/daftar/verifikasi` | API |
| [account.md](account.md) | `account` | `/profil`, `/profil/ubah-sandi` | API |
| [katalog-kos.md](katalog-kos.md) | `kos-detail` | `/kos/:kosId` | API |
| [landing.md](landing.md) | `landing`, `katalog` | `/` | API |
| [info-pages.md](info-pages.md) | `info-pages` | `/tentang`, `/kontak`, `/faq` | Statis |
| [notifications.md](notifications.md) | `notifications` | `/notifikasi` | API |
| [laporan-kerusakan.md](laporan-kerusakan.md) | `laporan-kerusakan` (buat laporan), `tenant-complaint` (daftar laporan) | `/penyewa/laporan/buat`, `/penyewa/laporan` | API |
| [tagihan.md](tagihan.md) | `tagihan` | `/penyewa/tagihan`, `/penyewa/tagihan/riwayat` | API |
| [tenant-dashboard.md](tenant-dashboard.md) | `tenant-dashboard` | `/penyewa` | API (+ sebagian statis) |
| [owner-dashboard.md](owner-dashboard.md) | `owner-dashboard` | `/pemilik`, `/pemilik/laporan` | API (+ sebagian statis) |
| [owner-property.md](owner-property.md) | `owner-property` | `/pemilik/properti/daftar` | API |
| [owner-rooms.md](owner-rooms.md) | `owner-rooms` | `/pemilik/kamar`, `/pemilik/kamar/:roomId` | Mock (belum ada endpoint) |
| [owner-checkin.md](owner-checkin.md) | `owner-checkin` | `/pemilik/check-in` | Mock (belum ada endpoint) |
| [admin-dashboard.md](admin-dashboard.md) | `admin-dashboard` | `/admin`, `/admin/kos` | API (+ sebagian statis) |

**Base URL API:** `VITE_API_BASE_URL` di `.env` (lihat `.env.example`), sudah termasuk prefix `/api`. Backend mendaftarkan semua route dua kali: tanpa prefix dan di bawah `/api/v1`. Isinya identik, jadi base URL boleh `.../api` atau `.../api/v1` tanpa perubahan kode.

**Penanganan error global** (`src/shared/utils/error-handler.ts`):
- 401: sesi dihapus oleh interceptor Axios.
- 422: dipetakan ke field form.
- Error lain: toast.

## Animasi (`@react-spring/web`)

Komponen bersama ada di `src/shared/components/motion/`:

| Komponen | Kegunaan | Contoh |
| :--- | :--- | :--- |
| `MotionGroup` | Pembungkus daftar/grid. Mendeteksi kapan grid masuk layar lalu memicu anak-anaknya | `<MotionGroup as="ul" className="grid ...">` |
| `MotionItem` | Item yang muncul dengan fade + slide. `index` mengatur urutan (jeda 70 ms per item, maks. 8). `hover` membuat kartu terangkat dengan efek pegas dan miring 3D mengikuti kursor (khusus mouse). Sudut miring menyesuaikan ukuran kartu: maks. 8°, tepi kartu bergeser ±16px | `<MotionItem as="li" index={i} hover>` |
| `CountUp` | Angka berhitung naik saat terlihat. Nilai akhir tetap terbaca screen reader | `<CountUp value={total} format={formatRupiah} />` |
| `Float` | Elemen melayang naik-turun pelan (dipakai badge hero) | `<Float delay={1400} className="absolute ...">` |
| `PageFade` | Fade halus saat pindah halaman (dipasang sekali di `routes/index.tsx`) | — |

Aturan pakai:
- `MotionItem` di luar `MotionGroup` tetap berfungsi dan mendeteksi posisinya sendiri.
- Jangan beri kelas `transition`/`hover:-translate-*` Tailwind pada elemen `MotionItem`, karena akan bentrok dengan transform dari spring. Efek CSS (bayangan, zoom gambar) tetap boleh dipakai di elemen dalamnya.
- Pengguna dengan *prefers-reduced-motion* otomatis mendapat tampilan tanpa animasi (`setupMotion()` di `src/shared/config/motion.ts`, dipanggil di `main.tsx`).

## Navigasi Header
- Seluruh navbar portal (penyewa, pemilik, admin) bersumber dari satu tempat: `src/shared/config/role-nav.ts`.
- Hook `src/shared/hooks/useRoleNav.ts` menandai menu aktif berdasarkan path dan hash.
- Logo header membawa pengguna kembali ke dashboard sesuai role (`homeHref`).

## Audit
- [audit-2026-11-25.md](audit-2026-11-25.md): status slicing per frame Figma, ketidakcocokan desain, miss fungsional, dan keterbatasan backend.
