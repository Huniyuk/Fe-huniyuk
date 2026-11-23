import { useMemo } from 'react';
import { RENT_DURATIONS } from '@/features/kos-detail/schemas/booking.schema';

const durationText = (months: number) => (months % 12 === 0 ? `${months / 12} Tahun` : `${months} Bulan`);

export function useBookingPayment(monthly: number, deposit: number, months: number) {
  return useMemo(() => {
    const duration = RENT_DURATIONS.find((d) => d.months === months) ?? RENT_DURATIONS[0];
    const rent = Math.round((monthly * duration.months * (1 - duration.discount)) / 1000) * 1000;
    return { duration, durationLabel: durationText(duration.months), rent, deposit, total: rent + deposit };
  }, [monthly, deposit, months]);
}
