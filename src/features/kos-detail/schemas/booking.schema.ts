import { z } from 'zod';
import { todayIso } from '@/shared/utils/date';
import type { RentDuration } from '@/features/kos-detail/types/kos-detail.type';

export const RENT_DURATIONS: RentDuration[] = [
  { months: 1, label: '1 Bulan', discount: 0 },
  { months: 3, label: '3 Bln', discount: 0.05 },
  { months: 6, label: '6 Bln', discount: 0.1 },
  { months: 12, label: '1 Tahun', discount: 0.15 },
];

export const bookingSchema = z.object({
  months: z
    .number()
    .int()
    .refine((v) => RENT_DURATIONS.some((d) => d.months === v), 'Pilih durasi sewa yang tersedia.'),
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
