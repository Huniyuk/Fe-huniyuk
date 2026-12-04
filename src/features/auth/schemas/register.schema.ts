import { z } from 'zod';
import { ROLES } from '@/shared/types/role.type';

export const registerSchema = z
  .object({
    role: z.enum([ROLES.USER, ROLES.OWNER]),
    name: z.string().trim().min(1, 'Nama pengguna wajib diisi'),
    email: z.string().trim().min(1, 'Alamat email wajib diisi').email('Format email tidak valid'),
    password: z.string().min(1, 'Kata sandi wajib diisi').min(8, 'Kata sandi minimal 8 karakter'),
    password_confirmation: z.string().min(1, 'Konfirmasi kata sandi wajib diisi'),
    terms: z.boolean().refine((v) => v, 'Anda harus menyetujui syarat dan ketentuan'),
  })
  .refine((d) => d.password === d.password_confirmation, {
    message: 'Konfirmasi kata sandi tidak cocok',
    path: ['password_confirmation'],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;