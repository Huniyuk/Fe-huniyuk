# Struktur & Alur Branch Frontend HuniYuk

Panduan untuk anggota tim FE: kondisi kode terbaru di `main`, cara membuat branch baru, dan peta folder proyek.

- **Basis dokumen:** `main` @ `1c0dbce`, 25 Nov 2026, setelah MR !15 (`feat/animasi-react-spring`) di-merge.
- **Repo:** `https://gitlab.com/huniyuk-group/fe-v2`.
- **Detail per fitur:** lihat [README.md](README.md) di folder ini.
- **Hasil audit desain:** lihat [audit-2026-11-25.md](audit-2026-11-25.md).

## 1. Isi `main` saat ini

Rangkuman perubahan besar yang masuk lewat branch `feat/animasi-react-spring` (MR !14 dan !15) dan `feat/profile-safe-image` (MR !13):

| Area | Perubahan |
| :--- | :--- |
| Animasi | `@react-spring/web` + primitif di `shared/components/motion/` (`MotionGroup`, `MotionItem`, `CountUp`, `Float`, `PageFade`) |
| Rute | Seluruh rute memakai nama Indonesia yang konsisten (`/penyewa`, `/pemilik`, `/admin`) dan didefinisikan terpusat di `shared/config/paths.ts` |
| Halaman owner baru | Laporan kerusakan (`/pemilik/laporan`), kamar & detail kamar (`/pemilik/kamar`), registrasi properti (`/pemilik/properti/daftar`), check-in/out (`/pemilik/check-in`) |
| Halaman admin baru | Verifikasi & kurasi kos (`/admin/kos`) + ekspor CSV |
| Navbar | Satu sumber untuk semua portal (`shared/config/role-nav.ts` + `shared/hooks/useRoleNav.ts`), menu aktif tersorot, logo kembali ke dashboard sesuai role |
| Laporan kerusakan | Modal tolak / tugaskan teknisi / tandai selesai sesuai Figma, dipakai bersama oleh dashboard & halaman laporan; thumbnail foto bukti |
| Profil | Simpan profil tanpa OTP untuk semua role; ganti sandi lewat `/profil/ubah-sandi` (pakai OTP) |
| Gambar | `SafeImage` dan `resolveAssetUrl` (opsi `VITE_ASSET_ORIGIN`) untuk file `/storage` backend |
| Branding | Semua "KosPedia" diganti "HuniYuk"; logo `public/images/huniyuk-logo.webp` |
| Dokumentasi | `docs/owner-property.md`, `owner-rooms.md`, `owner-checkin.md`, `audit-2026-11-25.md`, dan dokumen ini |

## 2. Alur kerja branch

1. **Mulai dari `main` terbaru:**
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/nama-fitur
   ```
2. **Penamaan branch** (mengikuti riwayat repo):

   | Prefix | Untuk | Contoh |
   | :--- | :--- | :--- |
   | `feat/` | Fitur / halaman baru | `feat/notifikasi-settings` |
   | `fix/` | Perbaikan bug | `fix/tenant-dashboard-activity-link` |
   | `chore/` | Rapi-rapi, rebrand, dependensi | `chore/hapus-komentar` |
   | `docs/` | Dokumentasi saja | `docs/struktur-fe` |

3. **Pesan commit:** format `tipe(scope): ringkasan` dalam bahasa Indonesia, misalnya `feat(owner): halaman check-in` atau `fix(SafeImage): hindari setState di effect`.
4. **Sebelum push**, wajib lolos (Definition of Done):
   ```bash
   npm run build   # tsc -b → eslint → vite build, harus 0 error
   ```
5. **Merge request** ke `main` lewat GitLab. Kalau `main` sudah bergerak, rebase dulu:
   ```bash
   git fetch origin
   git rebase origin/main
   ```
6. **Jangan commit konfigurasi lokal:**
   - `.env` sudah di-ignore. Salin dari `.env.example`.
   - Perubahan khusus mesin sendiri, misalnya target proxy dev server di `vite.config.ts`, simpan dengan `git update-index --skip-worktree <file>` agar tidak ikut ter-commit.
7. **Setelah MR di-merge**, kembali ke `main` (`git checkout main && git pull`) sebelum membuat branch berikutnya. Jangan lanjut commit di branch yang sudah di-merge.

## 3. Struktur folder

```
huniyuk FE/
├── docs/                     Dokumentasi per fitur + audit + dokumen ini
├── legacy-html/              Versi HTML statis lama (referensi saja, tidak dipakai build)
├── public/
│   ├── favicon.png
│   └── images/               Aset export Figma (logo, ilustrasi dialog, foto contoh)
├── src/
│   ├── main.tsx              Entry point React
│   ├── vite-env.d.ts         Tipe variabel VITE_*
│   ├── app/                  App.tsx, providers.tsx (QueryClient, Router, Toaster, scroll ke hash)
│   ├── routes/               index.tsx (semua rute, lazy per halaman), guards.tsx (RequireAuth, GuestOnly)
│   ├── pages/                Halaman tipis: hanya memanggil View dari features
│   │   ├── auth/             Login, Register, VerifyEmail, ForgotPassword
│   │   ├── public/           Landing, InfoPages (Tentang/Kontak/FAQ), KosDetail
│   │   ├── user/             Dashboard, Tagihan, Riwayat, Keluhan, Buat Laporan
│   │   ├── owner/            Dashboard, Laporan, Kamar, Properti, Check-in
│   │   ├── admin/            Dashboard, Kurasi Kos
│   │   └── account/          Profil, Ubah Sandi, Notifikasi
│   ├── features/             Satu folder per fitur (lihat bagian 4)
│   ├── shared/               Kode lintas fitur (lihat bagian 6)
│   └── styles/index.css      Tailwind v4 + design token (@theme)
├── .env.example              Template variabel lingkungan
├── vite.config.ts            Alias @/, plugin React & Tailwind, proxy dev
└── eslint.config.js / tsconfig*.json
```

### Pola isi satu fitur

```
features/<nama-fitur>/
├── api/          <fitur>.api.ts (panggilan http), <fitur>.keys.ts (query key), *.mapper.ts (respons API → bentuk UI)
├── components/   Komponen tampilan; View utama bernama <Nama>View.tsx
├── hooks/        useQuery / useMutation + state halaman (filter, paginasi)
├── schemas/      Skema Zod untuk form
├── types/        Tipe data API & UI
├── data/         Konten statis / mock (hanya bila belum ada endpoint)
├── utils/        Helper khusus fitur
└── index.ts      Barrel: satu-satunya pintu import dari luar fitur
```

Tidak semua fitur memakai semua subfolder; buat hanya yang dibutuhkan.

## 4. Daftar fitur

| Fitur | Rute | Sumber data | Dokumen |
| :--- | :--- | :--- | :--- |
| `auth` | `/masuk`, `/daftar`, `/daftar/verifikasi`, `/lupa-sandi` | API | [auth.md](auth.md) |
| `landing` | `/` | API + konten statis | [landing.md](landing.md) |
| `katalog` | (dipakai landing) | API | [katalog-kos.md](katalog-kos.md) |
| `kos-detail` | `/kos/:kosId` | API | [katalog-kos.md](katalog-kos.md) |
| `info-pages` | `/tentang`, `/kontak`, `/faq` | Statis | [info-pages.md](info-pages.md) |
| `account` | `/profil`, `/profil/ubah-sandi` + `AppShell` | API | [account.md](account.md) |
| `notifications` | `/notifikasi` | API | [notifications.md](notifications.md) |
| `tenant-dashboard` | `/penyewa` | API + sebagian statis | [tenant-dashboard.md](tenant-dashboard.md) |
| `tagihan` | `/penyewa/tagihan`, `/penyewa/tagihan/riwayat` | API | [tagihan.md](tagihan.md) |
| `tenant-complaint` | `/penyewa/laporan` | API | [laporan-kerusakan.md](laporan-kerusakan.md) |
| `laporan-kerusakan` | `/penyewa/laporan/buat` | API | [laporan-kerusakan.md](laporan-kerusakan.md) |
| `owner-dashboard` | `/pemilik`, `/pemilik/laporan` | API + sebagian statis | [owner-dashboard.md](owner-dashboard.md) |
| `owner-property` | `/pemilik/properti/daftar` | API | [owner-property.md](owner-property.md) |
| `owner-rooms` | `/pemilik/kamar`, `/pemilik/kamar/:roomId` | **Mock** | [owner-rooms.md](owner-rooms.md) |
| `owner-checkin` | `/pemilik/check-in` | **Mock** | [owner-checkin.md](owner-checkin.md) |
| `admin-dashboard` | `/admin`, `/admin/kos` | API + sebagian statis | [admin-dashboard.md](admin-dashboard.md) |

Fitur bertanda **Mock** sudah dibungkus lapisan `api/` + `hooks/`. Saat endpoint BE tersedia, cukup ganti isi file `api/`; komponen tidak perlu diubah.

## 5. Peta rute & hak akses

| Rute | Halaman | Akses |
| :--- | :--- | :--- |
| `/` | Landing | Publik |
| `/tentang`, `/kontak`, `/faq` | Info pages | Publik |
| `/kos/:kosId` | Detail kos | Publik |
| `/masuk`, `/daftar`, `/daftar/verifikasi`, `/lupa-sandi` | Auth | Hanya tamu (`GuestOnly`) |
| `/penyewa`, `/penyewa/tagihan`, `/penyewa/tagihan/riwayat`, `/penyewa/laporan`, `/penyewa/laporan/buat` | Portal penyewa | `penghuni_kos` |
| `/pemilik`, `/pemilik/laporan`, `/pemilik/kamar`, `/pemilik/kamar/:roomId`, `/pemilik/properti/daftar`, `/pemilik/check-in` | Portal owner | `owner_kos` |
| `/admin`, `/admin/kos` | Portal admin | `admin` |
| `/profil`, `/profil/ubah-sandi`, `/notifikasi` | Akun | Semua role yang login |
| `*` | Redirect ke `/` | — |

**Cara menambah halaman:**
1. Tambah path di `shared/config/paths.ts`.
2. Buat View di fitur, lalu ekspor lewat `index.ts`.
3. Buat halaman tipis di `pages/<role>/`.
4. Daftarkan rute (lazy) di `routes/index.tsx` dengan `RequireAuth roles={[...]}`.
5. Bila perlu muncul di navbar, tambahkan ke `shared/config/role-nav.ts`.

## 6. Lapisan `shared/`

| Folder | Isi | Kapan dipakai |
| :--- | :--- | :--- |
| `components/ui/` | `Button`, `Input`, `Label`, `Badge`, `Card`, `IconBox`, `Pagination`, `SafeImage` | Elemen UI dasar di semua fitur |
| `components/layout/` | `Header`, `Footer`, `Brand`, `Breadcrumb`, `ProfileMenu`, `HeaderControls`, `NavAnchor`, `WelcomeBanner` | Kerangka halaman portal |
| `components/feedback/` | `ActionDialog`, `ConfirmDialog` & `ResultDialog` (`dialogs.tsx`), `FormDialog`, `FullPageLoader`, `dialog-button` | Konfirmasi, hasil aksi, modal form |
| `components/form/` | `FormSection`, `form-styles` | Kerangka section form panjang |
| `components/motion/` | `MotionGroup`, `MotionItem`, `CountUp`, `Float`, `PageFade` | Animasi masuk & hover |
| `config/` | `env.ts`, `axios.ts` (`http`), `query-client.ts`, `paths.ts`, `role-nav.ts`, `motion.ts` | Konfigurasi global |
| `hooks/` | `useRoleNav` | Navbar per role + menu aktif |
| `stores/` | `auth.store.ts` (Zustand, persist) | Token & data sesi pengguna |
| `types/` | `api-response.type.ts`, `role.type.ts` | Tipe lintas fitur |
| `utils/` | `cn`, `asset-url` (`resolveAssetUrl`), `date`, `error-handler`, `facility-icon`, `format-currency`, `whatsapp` (`waLink`) | Helper murni |

## 7. Variabel lingkungan

| Variabel | Wajib | Keterangan |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Ya | URL API Laravel termasuk `/api`, tanpa `/` di akhir |
| `VITE_ASSET_ORIGIN` | Tidak | Origin file `/storage`. Isi `/` agar gambar dimuat lewat proxy dev server (berguna saat BE di balik tunnel). Kosongkan untuk memakai origin API. |

`import.meta.env` hanya boleh dibaca di `shared/config/env.ts`. Setelah mengubah `.env`, restart `npm run dev`.

## 8. Konvensi kode (SOP)

- Import memakai alias `@/`; import relatif bertingkat (`../../`) ditolak ESLint.
- Lintas fitur hanya lewat barrel `index.ts`.
- Tanpa `any`, tanpa `console.log`, **tanpa komentar kode**.
- Maksimal **200 baris** per file; pecah komponen bila lebih.
- Styling dengan token Tailwind dari `styles/index.css` (`brand`, `ink`, `body`, `surface-*`, dll.) dan gabungkan class dengan `cn()`.
- Ikon dari Iconify, utamanya set `material-symbols:*`.
- Form: React Hook Form + Zod; error 422 dari server dipetakan ke field.
- Data server lewat TanStack Query: query key di `api/<fitur>.keys.ts`, invalidasi setelah mutasi.
- Setiap fitur baru wajib punya dokumen `docs/<fitur>.md` dan baris di [README.md](README.md) folder ini.
