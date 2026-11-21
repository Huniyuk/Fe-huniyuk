import { z } from 'zod';

/** Tanggal lokal hari ini dalam format input date (YYYY-MM-DD). */
export const todayIso = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export const bookingSchema = z.object({
  months: z.number().int().positive(),
  checkIn: z
    .string()
    .min(1, 'Pilih tanggal mulai check-in.')
    .refine((v) => v >= todayIso(), 'Tanggal check-in tidak boleh sebelum hari ini.'),
  occupants: z.number().int().min(1),
  name: z.string().trim().min(3, 'Nama calon penyewa minimal 3 karakter.'),
  whatsapp: z
    .string()
    .trim()
    .min(1, 'Nomor WhatsApp wajib diisi.')
    .regex(/^(\+62|62|0)[\s-]?8[0-9\s-]{7,14}$/, 'Gunakan format nomor Indonesia, mis. +62 812-xxxx-xxxx.'),
});

export type BookingValues = z.infer<typeof bookingSchema>;
