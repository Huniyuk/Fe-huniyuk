# Dokumentasi Fitur HuniYuk Frontend

Satu file per fitur (SOP §4). Perbarui file terkait setiap kali alur atau endpoint fitur berubah.

| Dokumen | Fitur (`src/features/`) | Route | Sumber data |
| :--- | :--- | :--- | :--- |
| [auth.md](auth.md) | `auth` | `/masuk`, `/daftar`, `/lupa-sandi`, `/daftar/verifikasi` | API |
| [account.md](account.md) | `account` | `/profil`, `/profil/ubah-sandi` | API |
| [katalog-kos.md](katalog-kos.md) | `kos-detail` | `/kos/:kosId` | API |
| [landing.md](landing.md) | `landing`, `katalog` | `/` | API |
| [info-pages.md](info-pages.md) | `info-pages` | `/tentang`, `/kontak`, `/faq` | Statis |
| [notifications.md](notifications.md) | `notifications` | `/notifikasi` | Data contoh |
| [laporan-kerusakan.md](laporan-kerusakan.md) | `laporan-kerusakan` (buat laporan), `tenant-complaint` (daftar laporan) | `/penyewa/laporan/buat`, `/penyewa/laporan` | API |
| [tagihan.md](tagihan.md) | `tagihan` | `/penyewa/tagihan`, `/penyewa/tagihan/riwayat` | API |
| [tenant-dashboard.md](tenant-dashboard.md) | `tenant-dashboard` | `/penyewa` | API (+ sebagian statis) |
| [owner-dashboard.md](owner-dashboard.md) | `owner-dashboard` | `/pemilik` | API (+ sebagian statis) |
| [admin-dashboard.md](admin-dashboard.md) | `admin-dashboard` | `/admin` | API (+ sebagian statis) |

**Base URL API:** `VITE_API_BASE_URL` di `.env` (lihat `.env.example`), sudah termasuk prefix `/api`.

**Penanganan error global** (`src/shared/utils/error-handler.ts`):
- 401: sesi dihapus oleh interceptor Axios.
- 422: dipetakan ke field form.
- Error lain: toast.
