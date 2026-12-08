# Autentikasi (Login, Daftar, Lupa Kata Sandi)

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Masuk, daftar akun baru, reset kata sandi lewat OTP email, serta penjagaan route berdasarkan login & role. Sesi (token Sanctum + data user) disimpan di Zustand (`huniyuk-auth` di localStorage).
- **Role Pengguna:** Tamu (belum login). Hasil login dipakai semua role: User (`penghuni_kos`), Owner (`owner_kos`), Admin (`admin`).
- **Folder:** `src/features/auth/`, `src/routes/guards.tsx`, `src/shared/stores/auth.store.ts`.

## 2. Alur Pengguna (User Flow)

**Masuk (`/masuk`)**
1. Pengguna mengisi email & password lalu menekan **Masuk**.
2. Sistem memvalidasi form (Zod), lalu memanggil `POST /auth/login`.
3. Token & user disimpan ke store, lalu `GET /auth/me` di-refresh.
4. `<GuestOnly>` mengarahkan ke halaman yang tadinya diminta, atau ke dashboard sesuai role (`/penyewa`, `/pemilik`, `/admin`).

**Daftar (`/daftar`)**
1. Pengguna memilih role (Penyewa / Pemilik Kos), mengisi nama, email, password + konfirmasi, dan mencentang syarat & ketentuan.
2. Sistem memanggil `POST /auth/register`.
3. Bila backend langsung mengirim token, pengguna otomatis masuk. Bila tidak, pengguna diarahkan ke `/masuk` dengan pesan "Akun berhasil dibuat".

**Lupa kata sandi (`/lupa-sandi`)**: 3 langkah dalam satu halaman.
1. **Email:** mengisi email terdaftar, lalu `POST /auth/forgot-password` mengirim OTP.
2. **OTP:** mengisi 6 digit kode, lalu `POST /auth/verify-reset-otp`.
3. **Sandi baru:** mengisi password baru + konfirmasi, lalu `POST /auth/reset-password`. Pengguna diarahkan ke `/masuk` dengan pesan sukses. Bila OTP sudah kedaluwarsa, kembali ke langkah OTP.

**Keluar:** tombol logout di header memanggil `POST /auth/logout`. Sesi & cache selalu dibersihkan walau request gagal.

**Verifikasi email (`/daftar/verifikasi`)**: hanya UI input OTP. Backend belum punya endpoint-nya, jadi halaman ini belum masuk alur daftar.

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Masuk | Body: `{ email, password }`. Response: token + user (beberapa bentuk didukung, lihat catatan) |
| `POST` | `/api/auth/register` | Daftar akun | Body: `{ name, email, password, password_confirmation, role }`, `role`: `penghuni_kos` \| `owner_kos` |
| `GET` | `/api/auth/me` | Data user login | Butuh token. Dipakai `useCurrentUser` (staleTime 5 menit) |
| `POST` | `/api/auth/logout` | Keluar | Butuh token |
| `POST` | `/api/auth/forgot-password` | Kirim OTP reset ke email | Body: `{ email }`. Throttle 6x/menit. Timeout FE 60 detik (SMTP lambat) |
| `POST` | `/api/auth/verify-reset-otp` | Cek OTP reset | Body: `{ email, otp }`, `otp` 6 digit |
| `POST` | `/api/auth/reset-password` | Simpan sandi baru | Body: `{ email, otp, password, password_confirmation }`, password min 8 |

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `LoginForm.tsx`, `RegisterForm.tsx`, `ForgotPasswordForm.tsx` (+ `forgot/ForgotEmailStep.tsx`, `ForgotOtpStep.tsx`, `ForgotResetStep.tsx`), `VerifyEmailForm.tsx`, `AuthLayout.tsx`, `OtpInput.tsx`. Pendaftaran hanya untuk penghuni kos (`role: user`), tanpa pilihan Pemilik Kos.
- **Hooks:** `useLogin`, `useRegister`, `useLogout` (`useAuthMutations.ts`), `useCurrentUser`, `useForgotPassword` / `useVerifyResetOtp` / `useResetPassword` (`usePasswordReset.ts`). Query key: `['auth', 'me']`.
- **Skema:** `login.schema.ts`, `register.schema.ts`, `forgot-password.schema.ts`. Aturannya disamakan dengan validasi backend.
- **Route guard (`routes/guards.tsx`):**
  - `RequireAuth`: tanpa token diarahkan ke `/masuk`. Role tidak cocok diarahkan ke dashboard role-nya sendiri.
  - `GuestOnly`: pengguna yang sudah login diarahkan keluar dari halaman masuk/daftar.
- **Normalisasi respons:** bentuk respons login/register belum pasti, jadi `auth.api.ts` mendukung `{ token, user }`, `{ access_token, user }`, dan `{ data: { token, user } }`. Role bisa berupa string, objek, atau array (Spatie). Field profil dibaca lewat beberapa alias (`utils/user-fields.ts`), dan URL avatar diubah lewat `resolveAssetUrl`.
- **Penanganan State:**
  - Loading: tombol submit disabled. `FullPageLoader` tampil selama guard menunggu `GET /auth/me`.
  - Error: 422 dipetakan ke field form lewat `handleFormError`, error lain tampil sebagai toast.
  - 401 dari endpoint mana pun menghapus sesi (interceptor Axios).

## Login dengan Google (OAuth)
| Method | Endpoint | Dipakai untuk |
| :--- | :--- | :--- |
| `GET` | `/api/auth/google/redirect` | Ambil `data.url` (halaman login Google), lalu browser dialihkan ke sana |
| `GET` | `/api/auth/google/callback` | Dipanggil Google. BE meneruskan ke FE `/auth/google/callback?code=…` atau `?error=…` |
| `POST` | `/api/auth/google/exchange` | Body `{ code }` → `{ user, token }`, disimpan sebagai sesi lalu diarahkan ke dashboard sesuai role |

- **Komponen:** `GoogleButton.tsx` (halaman Masuk), `GoogleCallbackView.tsx` (route `/auth/google/callback`). Hook: `useGoogleRedirect`, `useGoogleExchange`.
- **Error:** `access_denied` (dibatalkan), `missing_code`, `google_failed`, dan kode kedaluwarsa (422 `errors.code`) ditampilkan sebagai pesan dengan tombol kembali ke halaman Masuk.
- **Konfigurasi BE yang wajib benar:** `GOOGLE_FRONTEND_REDIRECT_URI` (atau `FRONTEND_URL`) harus menunjuk ke alamat FE yang dipakai, dan `GOOGLE_REDIRECT_URI` harus terdaftar sebagai *Authorized redirect URI* di Google Cloud Console.
