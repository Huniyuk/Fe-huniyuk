import { z } from 'zod';

export const CONTACT_SOURCES = ['Instagram', 'TikTok', 'Pencarian Google', 'Teman / Keluarga', 'Lainnya'] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Nama lengkap wajib diisi.'),
  email: z.string().trim().min(1, 'Email wajib diisi.').email('Format email tidak valid.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Nomor handphone wajib diisi.')
    .regex(/^(\+62|62|0)[\s-]?8[0-9\s-]{7,14}$/, 'Gunakan format nomor Indonesia, mis. 0838xxxx.'),
  source: z.string(),
  message: z.string().trim().min(10, 'Pesan minimal 10 karakter.'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
