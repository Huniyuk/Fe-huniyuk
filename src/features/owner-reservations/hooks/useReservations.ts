import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { reservationsApi } from '@/features/owner-reservations/api/reservations.api';
import { reservationKeys } from '@/features/owner-reservations/api/reservations.keys';
import { checkinKeys } from '@/features/owner-checkin/api/checkin.keys';
import type { DecideReservationPayload, ReservationTab } from '@/features/owner-reservations/types/reservations.type';

export function useReservations() {
  const [tab, setTab] = useState<ReservationTab>('semua');
  const [search, setSearch] = useState('');

  const allQuery = useQuery({
    queryKey: reservationKeys.list('semua'),
    queryFn: () => reservationsApi.list('semua'),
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

  const items = useMemo(() => {
    const byTab = tab === 'semua' ? allItems : allItems.filter((r) => r.state === tab);
    const q = search.trim().toLowerCase();
    if (!q) return byTab;
    return byTab.filter((r) =>
      `${r.tenantName} ${r.kosName} ${r.roomName} ${r.phone ?? ''} ${r.note ?? ''}`.toLowerCase().includes(q),
    );
  }, [allItems, tab, search]);

  return { isPending: allQuery.isPending, isError: allQuery.isError, items, counts, tab, setTab, search, setSearch };
}

export function useDecideReservation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: DecideReservationPayload) => reservationsApi.decide(payload),
    onSuccess: () => Promise.all([qc.invalidateQueries({ queryKey: reservationKeys.all }), qc.invalidateQueries({ queryKey: checkinKeys.all })]),
  });
}

export function useKosRooms(kostId: string | null) {
  return useQuery({
    queryKey: reservationKeys.rooms(kostId ?? ''),
    queryFn: () => reservationsApi.rooms(kostId ?? ''),
    enabled: Boolean(kostId),
    meta: { background: true },
  });
}
