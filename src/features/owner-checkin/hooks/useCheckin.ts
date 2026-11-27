import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { checkinApi } from '@/features/owner-checkin/api/checkin.api';
import { checkinKeys } from '@/features/owner-checkin/api/checkin.keys';
import { reservationKeys } from '@/features/owner-reservations/api/reservations.keys';
import type { MovementRequest, MovementTab } from '@/features/owner-checkin/types/checkin.type';

const isActive = (m: MovementRequest) => m.state === 'menunggu' || m.state === 'terjadwal';

const inTab = (m: MovementRequest, tab: MovementTab) => (tab === 'riwayat' ? !isActive(m) : isActive(m) && (tab === 'semua' || m.kind === tab));

export function useCheckin() {
  const query = useQuery({ queryKey: checkinKeys.list(), queryFn: checkinApi.list });
  const [tab, setTab] = useState<MovementTab>('semua');
  const [search, setSearch] = useState('');

  const term = search.trim().toLowerCase();
  const all = (query.data ?? []).filter((m) => !term || `${m.tenant} ${m.room ?? ''} ${m.kosName}`.toLowerCase().includes(term));
  const counts: Record<MovementTab, number> = {
    semua: all.filter((m) => inTab(m, 'semua')).length,
    checkin: all.filter((m) => inTab(m, 'checkin')).length,
    checkout: all.filter((m) => inTab(m, 'checkout')).length,
    riwayat: all.filter((m) => inTab(m, 'riwayat')).length,
  };
  const visible = all.filter((m) => inTab(m, tab));

  return {
    query,
    tab,
    setTab,
    search,
    setSearch,
    counts,
    checkins: visible.filter((m) => m.kind === 'checkin'),
    checkouts: visible.filter((m) => m.kind === 'checkout'),
  };
}

export function useDecideMovement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, state, alasan }: { id: string; state: 'disetujui' | 'ditolak'; alasan?: string }) => checkinApi.decide(id, state, alasan),
    onSuccess: () =>
      Promise.all([queryClient.invalidateQueries({ queryKey: checkinKeys.all }), queryClient.invalidateQueries({ queryKey: reservationKeys.all })]),
  });
}
