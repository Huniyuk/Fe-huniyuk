import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { reservationsApi } from '@/features/owner-reservations/api/reservations.api';
import { reservationKeys } from '@/features/owner-reservations/api/reservations.keys';
import { checkinKeys } from '@/features/owner-checkin/api/checkin.keys';
import type { DecideReservationPayload, ReservationTab } from '@/features/owner-reservations/types/reservations.type';

export function useReservations() {
  const [tab, setTab] = useState<ReservationTab>('semua');

  const allQuery = useQuery({
    queryKey: reservationKeys.list('semua'),
    queryFn: () => reservationsApi.list('semua'),
  });

  const filteredQuery = useQuery({
    queryKey: reservationKeys.list(tab),
    queryFn: () => reservationsApi.list(tab),
    enabled: tab !== 'semua',
  });

  const allItems = useMemo(() => allQuery.data ?? [], [allQuery.data]);

  const counts = useMemo(
    () => ({
      semua: allItems.length,
      menunggu: allItems.filter((r) => r.state === 'menunggu').length,
      disetujui: allItems.filter((r) => r.state === 'disetujui').length,
      ditolak: allItems.filter((r) => r.state === 'ditolak').length,
    }),
    [allItems],
  );

  const items = tab === 'semua' ? allItems : (filteredQuery.data ?? []);
  const isPending = tab === 'semua' ? allQuery.isPending : filteredQuery.isPending;
  const isError = tab === 'semua' ? allQuery.isError : filteredQuery.isError;

  return { isPending, isError, items, counts, tab, setTab };
}

export function useDecideReservation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: DecideReservationPayload) => reservationsApi.decide(payload),
    onSuccess: () => Promise.all([qc.invalidateQueries({ queryKey: reservationKeys.all }), qc.invalidateQueries({ queryKey: checkinKeys.all })]),
  });
}