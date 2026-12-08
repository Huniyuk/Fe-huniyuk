# Akun (Profil & Ubah Kata Sandi)

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Melihat & mengubah profil (nama, email, nomor HP, foto, data bank/usaha), serta mengganti kata sandi dengan verifikasi OTP email. Fitur ini juga menyediakan `AppShell` (header portal + footer) yang dipakai halaman lain untuk pengguna login.
- **Role Pengguna:** User, Owner, Admin. Form yang tampil berbeda per role.
- **Folder:** `src/features/account/`. Halaman: `/profil`, `/profil/ubah-sandi`.

## 2. Alur Pengguna (User Flow)

**Edit profil (`/profil`)**
1. Pengguna membuka halaman profil. Form terisi dari data sesi (`GET /auth/me`).
2. Form per role:
   - **User:** nama, HP, email. (Bagian rekening pengembalian deposit dihapus untuk penyewa.)
   - **Owner:** nama, HP, email, nama usaha, bank, nomor rekening, dan nama pemilik rekening.
   - **Admin:** nama, HP, email & toggle 2FA.
3. Pengguna boleh mengganti foto, lalu menekan **Simpan**.
4. Sistem memanggil `PUT /auth/profile` tanpa OTP. Bila ada foto, request dikirim sebagai multipart lewat `POST`.
5. Data sesi di store langsung diperbarui, lalu `GET /auth/me` di-refresh. Dialog "tersimpan" tampil.
6. Simpan profil **tidak pernah** meminta OTP untuk semua role, termasuk admin. OTP hanya dipakai saat ganti kata sandi (kartu **Kata Sandi & Keamanan**, tampil untuk semua role) dan reset kata sandi.

**Ubah kata sandi (`/profil/ubah-sandi`)**: modal 2 langkah.
1. **Verifikasi OTP:** `POST /auth/otp/send` mengirim kode ke email, lalu pengguna mengisi kode, lalu `POST /auth/otp/verify`.
2. **Sandi baru:** mengisi sandi saat ini + sandi baru + konfirmasi, lalu `PUT /auth/change-password`. Bila OTP kedaluwarsa, kembali ke langkah 1.

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| `PUT` | `/api/auth/profile` | Simpan profil tanpa foto | Body JSON: `{ name, email, phone?, business_name?, bank_name?, account_number?, account_holder? }` |
| `POST` | `/api/auth/profile` | Simpan profil dengan foto | Multipart: field di atas + `avatar` (file). PHP tidak membaca multipart pada PUT |
| `POST` | `/api/auth/otp/send` | Kirim OTP keamanan ke email | Timeout FE 60 detik. Dibatasi backend (429) |
| `POST` | `/api/auth/otp/verify` | Verifikasi OTP keamanan | Body: `{ otp }` |
| `PUT` | `/api/auth/change-password` | Ganti kata sandi | Middleware `otp.verified`. Body: `{ current_password, password, password_confirmation }`, password min 8 |

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `ProfileView.tsx`, `AppShell.tsx`, `profile/ProfileHeaderCard.tsx`, `profile/TenantProfileForm.tsx`, `profile/OwnerProfileForm.tsx`, `profile/AdminProfileForm.tsx`, `password/PasswordModal.tsx`, `password/OtpStep.tsx` (+ `OtpNotice.tsx`, `OtpDigits.tsx`), `password/NewPasswordStep.tsx`.
- **Hooks:** `useAccountMutations.ts` (`useUpdateProfile`, `useSendSecurityOtp`, `useVerifySecurityOtp`, `useChangePassword`), `useProfileSave.ts` (simpan profil + perbarui sesi).
- **Skema:** `profile.schema.ts` (`tenantProfileSchema`, `ownerProfileSchema`, `adminProfileSchema`, `newPasswordSchema`). Selain nama & email, field profil boleh kosong.
- **Cooldown OTP:** `utils/otp-cooldown.ts` disimpan di level modul. Membuka-tutup modal tidak meminta kode baru, dan waktu tunggu dibaca dari header `Retry-After` (default 60 detik).
- **Penanganan State:**
  - Loading: tombol simpan disabled selama request.
  - Error: 422 dipetakan ke field (`utils/profile-errors.ts`). Bila server menolak karena OTP belum diverifikasi, modal OTP tampil. Error lain tampil sebagai toast.
- **Catatan:**
  - Nama field profil (`phone`, `bank_name`, dll.) belum dikonfirmasi backend; field yang tidak dikenal akan diabaikan Laravel.
  - Badge & meta di header profil (`data/profile.data.ts`) masih data contoh dari Figma.
