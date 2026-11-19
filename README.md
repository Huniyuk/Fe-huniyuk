# HuniYuk — Frontend

React 19 + Vite + **TypeScript**, mengikuti *SOP Frontend Development HuniYuk*:
Tailwind CSS v4 (tanpa shadcn/ui), React Router DOM v7, TanStack Query,
Zustand, React Hook Form + Zod, Axios. Ikon memakai [Iconify](https://iconify.design).

## Menjalankan

Butuh [Node.js](https://nodejs.org) LTS (20.19+ / 22.12+ / 24 / 26).

```bash
cp .env.example .env   # sesuaikan VITE_API_BASE_URL
npm install
npm run dev            # http://localhost:5173
npm run build          # tsc -b → eslint → vite build (DoD: harus 0 error)
npm run typecheck      # cek TypeScript saja
npm run lint           # cek ESLint saja
```

Setelah mengubah `.env`, restart `npm run dev`. Untuk deploy, server harus mengarahkan
semua rute ke `index.html` (SPA fallback).

## Halaman

| Rute                 | Role           | Frame Figma                            | Status |
| -------------------- | -------------- | -------------------------------------- | ------ |
| `/masuk`             | tamu           | General › Login (+ mobile)             | Selesai, terhubung API |
| `/daftar`            | tamu           | General › Register (+ mobile)          | Selesai, terhubung API |
| `/daftar/verifikasi` | tamu           | General › Register (OTP)               | UI saja — backend belum punya endpoint OTP |
| `/penyewa`           | `penghuni_kos` | User › Dashboard user (+ mobile)       | Selesai — data masih contoh |
| `/pemilik`           | `owner_kos`    | Owner › Dashboard Owner (826:2219)     | Selesai — data masih contoh |
| `/admin`             | `admin`        | Admin › Admin (1045:8)                 | Selesai — data masih contoh |
| `/`                  | publik         | General › Landing page (Main 818:26)   | Selesai — data statis |
| `/tentang`           | publik         | General › Tentang kami (1123:1991)     | Selesai — dari metadata* |
| `/kontak`            | publik         | General › Kontak                       | Selesai — form belum ke API |
| `/faq`               | publik         | General › FAQ                          | Selesai — pencarian & accordion lokal* |
| `/profil`            | semua role     | Edit Profil user/Owner/Admin (1118:14/282/593) | Selesai — simpan ke sesi lokal* |
| `/profil/ubah-sandi` | semua role     | ubah sandi + PasswordModal (1141:4663/4420)    | Selesai — OTP & sandi disimulasikan* |
| `/notifikasi`        | semua role     | General › Notifikasi (1123:868)        | Selesai — data masih contoh* |

\* Dibangun dari metadata Figma (teks & struktur) karena limit Figma MCP — warna/jarak mengikuti token proyek,
belum dicocokkan piksel ke desain. Backend belum punya endpoint profil, ubah sandi, OTP, kontak, dan notifikasi.

## Struktur (SOP §3)

```
src/
├── main.tsx
├── app/                 # App.tsx, providers.tsx (QueryClient, Router, Toaster)
├── routes/              # index.tsx (definisi rute, lazy per halaman), guards.tsx (RequireAuth, GuestOnly)
├── pages/               # Halaman tipis, hanya memanggil view dari features
│   ├── auth/  user/  owner/  admin/  public/ (Landing, InfoPages)  account/ (Profil, Ubah Sandi, Notifikasi)
├── features/
│   ├── auth/            # api/ (auth.api.ts, auth.keys.ts), hooks/, schemas/ (Zod), types/, components/, utils/, index.ts
│   ├── landing/         # components/ (Header, Hero, Kategori, Rekomendasi, Keunggulan, Cara Sewa,
│   │                    #   Testimoni, FAQ, CTA, Footer), data/ (konten statis), types/, index.ts
│   ├── tenant-dashboard/# components/, data/ (mock), types/, index.ts
│   ├── owner-dashboard/ # statistik properti, laporan kerusakan, check-in/out, notifikasi tagihan
│   ├── admin-dashboard/ # metrik platform, verifikasi mitra, escrow, akun pengguna, kesehatan sistem
│   ├── account/         # AppShell (header per role), Profil per role, PasswordModal (OTP 2 langkah)
│   ├── info-pages/      # Tentang Kami, Kontak, FAQ + InfoLayout & SiteFooter
│   └── notifications/   # Pusat Notifikasi (filter kategori/status, cari, tandai dibaca)
├── shared/
│   ├── components/      # ui/ (Button, Input, Label, Badge, Card, IconBox), layout/ (Header, Footer, Brand), feedback/
│   ├── config/          # env.ts, axios.ts, query-client.ts, paths.ts
│   ├── stores/          # auth.store.ts (Zustand, persist ke localStorage)
│   ├── types/           # api-response.type.ts, role.type.ts
│   └── utils/           # cn.ts, error-handler.ts, format-currency.ts
└── styles/index.css     # Tailwind + design token dari Figma (@theme)
public/images/           # Aset gambar (export Figma)
```

Aturan yang dijaga lewat konfigurasi:

- **Path alias `@/`** (`tsconfig.app.json` + `vite.config.ts`); ESLint menolak import `../../`.
- **Tanpa `any`** dan **tanpa `console.log`** (ESLint error).
- Lintas fitur hanya lewat **barrel `index.ts`** (mis. `import { useLogout } from '@/features/auth'`).
- `import.meta.env` hanya diakses di `src/shared/config/env.ts`.

## Backend (Laravel)

```env
VITE_API_BASE_URL=http://192.168.101.176:8000/api
```

Auth memakai **token Bearer Laravel Sanctum**; interceptor Axios menambahkan header
`Authorization` otomatis dari store Zustand.

| Method | Endpoint             | Body                                                         |
| ------ | -------------------- | ------------------------------------------------------------ |
| POST   | `/api/auth/login`    | `email`, `password`                                          |
| POST   | `/api/auth/register` | `name`, `email`, `password` (min 8), `password_confirmation`, `role` (`penghuni_kos` / `owner_kos`) |
| GET    | `/api/auth/me`       | — (butuh token)                                              |
| POST   | `/api/auth/logout`   | — (butuh token)                                              |
| POST   | `/api/auth/forgot-password`  | `email` (harus terdaftar; throttle 6×/menit) — halaman `/lupa-sandi` |
| POST   | `/api/auth/verify-reset-otp` | `email`, `otp` (tepat 6 digit)                       |
| POST   | `/api/auth/reset-password`   | `email`, `otp`, `password` (min 8), `password_confirmation` |
| POST   | `/api/auth/otp/send`         | — (butuh token) — dipanggil otomatis saat modal OTP dibuka |
| POST   | `/api/auth/otp/verify`       | `otp` (butuh token)                                  |
| PUT/POST | `/api/auth/profile`        | `name`, `email`, `phone`, `bank_name`, `account_number`, `account_holder`, `business_name`; + `avatar` (multipart via POST) — wajib lolos OTP |
| PUT    | `/api/auth/change-password`  | `current_password`, `password`, `password_confirmation` — wajib lolos OTP |

Alur OTP keamanan (`features/account/hooks/useProfileSave.ts`): simpan profil pertama di halaman
membuka modal OTP → verifikasi → permintaan diulang otomatis. Bila server membalas 403/423/428
(sesi OTP habis), modal OTP muncul lagi. Field profil & ubah sandi di atas belum dikonfirmasi
dari backend (butuh token untuk dicek) — sesuaikan `toProfilePayload` di
`features/account/utils/profile-errors.ts` bila nama field berbeda.

Penanganan error (SOP §7B, `src/shared/utils/error-handler.ts`):

- **401** → sesi dihapus, route guard mengarahkan ke `/masuk`.
- **422** → pesan per field dipetakan ke React Hook Form (`setError`).
- **403 / 404 / 409 / 5xx / server mati** → toast (sonner).

Respons login sukses dibaca dari `token`/`access_token` dan `user` (langsung atau di dalam
`data`). Kalau format backend berbeda, sesuaikan `parseAuthResponse` di
`src/features/auth/api/auth.api.ts`.

Belum ada di backend: verifikasi OTP saat daftar, login Google, kontak, notifikasi,
serta data kos/kamar/tagihan — karena itu dashboard penyewa masih memakai
`features/tenant-dashboard/data/tenant-dashboard.mock.ts`.

## Komponen UI & ikon

Proyek **tidak memakai shadcn/ui**. Komponen bersama ditulis sendiri di
`src/shared/components/ui/` (`Button`, `Input`, `Label`, `Badge`, `Card`, `IconBox`)
mengikuti token desain Figma. Varian dibuat dengan `cva`, className digabung dengan
`cn()` (clsx + tailwind-merge). Untuk link yang tampil seperti tombol, pakai
`buttonVariants({ variant, size })` pada `<a>`/`<Link>`.

Ikon dari Iconify, mayoritas set **Material Symbols** sesuai desain:

```tsx
import { Icon } from '@iconify/react';
<Icon icon="material-symbols:king-bed" className="size-7 text-brand" />
```

## Catatan

- **Sandi Wi-Fi**: ganti `importantInfo.wifi.password` di data mock tenant-dashboard.
- Frame Login/Register di Figma diskalakan (~0,81×) dari desain 1280px; ukuran
  diimplementasikan dengan nilai aslinya.
- Versi HTML statis lama ada di `legacy-html/` sebagai referensi.
