import { z } from 'zod';

// Mengikuti validasi backend: POST /api/auth/forgot-password & /api/auth/reset-password.
export const forgotEmailSchema = z.object({
  email: z.string().trim().min(1, 'Email wajib diisi.').email('Format email tidak valid.'),
});
export type ForgotEmailValues = z.infer<typeof forgotEmailSchema>;

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, 'Password baru minimal harus 8 karakter.'),
    password_confirmation: z.string().min(1, 'Konfirmasi password wajib diisi.'),
  })
  .refine((d) => d.password === d.password_confirmation, {
    message: 'Konfirmasi password baru tidak cocok.',
    path: ['password_confirmation'],
  });
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
