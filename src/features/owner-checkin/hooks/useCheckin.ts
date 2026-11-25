import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { checkinApi } from '@/features/owner-checkin/api/checkin.api';
import { checkinKeys } from '@/features/owner-checkin/api/checkin.keys';
import type { MovementRequest, MovementState, MovementTab } from '@/features/owner-checkin/types/checkin.type';

const inTab = (m: MovementRequest, tab: MovementTab) => (tab === 'riwayat' ? m.state !== 'menunggu' : m.state === 'menunggu' && (tab === 'semua' || m.kind === tab));

export function useCheckin() {
  const query = useQuery({ queryKey: checkinKeys.list(), queryFn: checkinApi.list });
  const [tab, setTab] = useState<MovementTab>('semua');
  const [search, setSearch] = useState('');

  const term = search.trim().toLowerCase();
  const all = (query.data ?? []).filter((m) => !term || `${m.tenant} ${m.room} ${m.phone}`.toLowerCase().includes(term));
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
    mutationFn: ({ id, state }: { id: string; state: Exclude<MovementState, 'menunggu'> }) => checkinApi.decide(id, state),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: checkinKeys.all }),
  });
}
