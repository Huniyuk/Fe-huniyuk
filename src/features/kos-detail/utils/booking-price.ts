import type { RentDuration } from '@/features/kos-detail/types/kos-detail.type';

/** "1 Bulan", "3 Bulan", "1 Tahun" — untuk baris rincian pembayaran. */
export const durationText = (months: number) => (months % 12 === 0 ? `${months / 12} Tahun` : `${months} Bulan`);

/** Rincian tagihan awal: sewa sesuai durasi (sudah dipotong diskon) + deposit. Biaya layanan gratis. */
export function calcFirstPayment(monthly: number, deposit: number, duration: RentDuration) {
  const rent = Math.round((monthly * duration.months * (1 - duration.discount)) / 1000) * 1000;
  return { rent, deposit, total: rent + deposit };
}

/** Tanggal ISO + n hari → YYYY-MM-DD. */
export function addDaysIso(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
