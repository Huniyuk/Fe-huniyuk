import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { reservationsApi } from '@/features/owner-reservations/api/reservations.api';
import { reservationKeys } from '@/features/owner-reservations/api/reservations.keys';
import type { ReservationState, ReservationTab } from '@/features/owner-reservations/types/reservations.type';

export function useReservations() {
  const [tab, setTab] = useState<ReservationTab>('semua');
  const query = useQuery({
    queryKey: reservationKeys.list(),
    queryFn: reservationsApi.list,
  });

  const all = query.data ?? [];

  const counts = useMemo(
    () => ({
      semua: all.length,
      menunggu: all.filter((r) => r.state === 'menunggu').length,
      disetujui: all.filter((r) => r.state === 'disetujui').length,
      ditolak: all.filter((r) => r.state === 'ditolak').length,
    }),
    [all],
  );

  const items = useMemo(() => {
    if (tab === 'semua') {
      // Pada desain Figma, tampilan utama menampilkan antrean aktif menunggu konfirmasi
      // Jika semua antrean menunggu habis, tampilkan seluruh data
      const pending = all.filter((r) => r.state === 'menunggu');
      return pending.length > 0 ? pending : all;
    }
    return all.filter((r) => r.state === tab);
  }, [all, tab]);

  return { query, items, counts, tab, setTab };
}

export function useDecideReservation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, state }: { id: string; state: Exclude<ReservationState, 'menunggu'> }) =>
      reservationsApi.decide(id, state),
    onSuccess: () => qc.invalidateQueries({ queryKey: reservationKeys.all }),
  });
}