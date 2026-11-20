import { z } from 'zod';

// Selain nama & email, field profil boleh dikosongkan (tidak semua user sudah mengisi data bank/HP).
const optional = (schema: z.ZodString) => z.union([z.literal(''), schema]);

const phone = optional(z.string().trim().regex(/^(\+62|62|0)[\s-]?8[0-9\s-]{7,14}$/, 'Gunakan format nomor Indonesia, mis. +62 838-xxxx.'));

const base = {
  name: z.string().trim().min(3, 'Nama lengkap minimal 3 karakter.'),
  phone,
  email: z.string().trim().min(1, 'Email wajib diisi.').email('Format email tidak valid.'),
};

const bank = {
  bankName: z.string(),
  accountNumber: optional(z.string().trim().regex(/^[0-9]{6,20}$/, 'Nomor rekening 6–20 digit angka.')),
};

export const tenantProfileSchema = z.object({ ...base, ...bank });
export type TenantProfileValues = z.infer<typeof tenantProfileSchema>;

export const ownerProfileSchema = z.object({
  ...base,
  ...bank,
  businessName: optional(z.string().trim().min(3, 'Nama usaha minimal 3 karakter.')),
  accountHolder: optional(z.string().trim().min(3, 'Nama pemilik rekening minimal 3 karakter.')),
});
export type OwnerProfileValues = z.infer<typeof ownerProfileSchema>;

export const adminProfileSchema = z
  .object({
    ...base,
    currentPassword: z.string(),
    newPassword: z.string(),
    twoFactor: z.boolean(),
  })
  .superRefine((d, ctx) => {
    // Ganti sandi bersifat opsional: hanya divalidasi bila salah satu kolom diisi.
    if (!d.currentPassword && !d.newPassword) return;
    if (!d.currentPassword) ctx.addIssue({ code: 'custom', path: ['currentPassword'], message: 'Masukkan password saat ini.' });
    if (d.newPassword.length < 16) ctx.addIssue({ code: 'custom', path: ['newPassword'], message: 'Password admin minimal 16 karakter.' });
  });
export type AdminProfileValues = z.infer<typeof adminProfileSchema>;

// PUT /auth/change-password — min 8 mengikuti aturan sandi backend (register/reset).
export const newPasswordSchema = z
  .object({
    current_password: z.string().min(1, 'Masukkan kata sandi saat ini.'),
    password: z.string().min(8, 'Password baru minimal harus 8 karakter.'),
    password_confirmation: z.string().min(1, 'Konfirmasi password wajib diisi.'),
  })
  .refine((d) => d.password === d.password_confirmation, {
    message: 'Konfirmasi password baru tidak cocok.',
    path: ['password_confirmation'],
  });
export type NewPasswordValues = z.infer<typeof newPasswordSchema>;
