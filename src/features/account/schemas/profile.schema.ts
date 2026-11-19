import { z } from 'zod';

const phone = z
  .string()
  .trim()
  .min(1, 'Nomor WhatsApp wajib diisi.')
  .regex(/^(\+62|62|0)8[0-9\s-]{7,14}$/, 'Gunakan format nomor Indonesia, mis. +62 812-xxxx.');

const base = {
  name: z.string().trim().min(3, 'Nama lengkap minimal 3 karakter.'),
  phone,
  email: z.string().trim().min(1, 'Email wajib diisi.').email('Format email tidak valid.'),
};

const bank = {
  bankName: z.string().min(1, 'Pilih bank.'),
  accountNumber: z.string().trim().regex(/^[0-9]{6,20}$/, 'Nomor rekening 6–20 digit angka.'),
};

export const tenantProfileSchema = z.object({ ...base, ...bank });
export type TenantProfileValues = z.infer<typeof tenantProfileSchema>;

export const ownerProfileSchema = z.object({
  ...base,
  ...bank,
  businessName: z.string().trim().min(3, 'Nama usaha minimal 3 karakter.'),
  accountHolder: z.string().trim().min(3, 'Nama pemilik rekening wajib diisi.'),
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

export const newPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, 'Password minimal 8 karakter.')
      .regex(/[A-Z]/, 'Harus mengandung huruf besar.')
      .regex(/[0-9]/, 'Harus mengandung angka.'),
    password_confirmation: z.string().min(1, 'Konfirmasi password wajib diisi.'),
  })
  .refine((d) => d.password === d.password_confirmation, {
    message: 'Konfirmasi password tidak cocok.',
    path: ['password_confirmation'],
  });
export type NewPasswordValues = z.infer<typeof newPasswordSchema>;
