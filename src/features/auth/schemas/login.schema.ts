import { z } from 'zod';

// Aturan mengikuti validasi backend (POST /api/auth/login).
export const loginSchema = z.object({
  email: z.string().trim().min(1, 'Email wajib diisi.').email('Format email tidak valid.'),
  password: z.string().min(1, 'Password wajib diisi.'),
  remember: z.boolean(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
