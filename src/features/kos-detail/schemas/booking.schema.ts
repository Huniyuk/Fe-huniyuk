import { z } from 'zod';
import { todayIso } from '@/shared/utils/date';
import type { RentDuration } from '@/features/kos-detail/types/kos-detail.type';

export const RENT_DURATIONS: RentDuration[] = [
  { months: 1, label: '1 Bulan' },
  { months: 3, label: '3 Bulan' },
  { months: 6, label: '6 Bulan' },
  { months: 12, label: '1 Tahun' },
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
});

export type BookingValues = z.infer<typeof bookingSchema>;
