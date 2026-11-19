import { z } from 'zod';
import { ROLES } from '@/shared/types/role.type';

// Aturan mengikuti validasi backend (POST /api/auth/register).
export const registerSchema = z
  .object({
    role: z.enum([ROLES.USER, ROLES.OWNER]),
    name: z.string().trim().min(1, 'Nama lengkap wajib diisi.'),
    email: z.string().trim().min(1, 'Email wajib diisi.').email('Format email tidak valid.'),
    password: z.string().min(8, 'Password minimal harus 8 karakter.'),
    password_confirmation: z.string().min(1, 'Konfirmasi password wajib diisi.'),
    terms: z.boolean().refine((v) => v, 'Anda harus menyetujui syarat dan ketentuan.'),
  })
  .refine((d) => d.password === d.password_confirmation, {
    message: 'Konfirmasi password tidak cocok.',
    path: ['password_confirmation'],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
