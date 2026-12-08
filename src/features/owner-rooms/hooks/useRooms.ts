import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/shared/stores/auth.store';
import { roomsApi } from '@/features/owner-rooms/api/rooms.api';
import { roomKeys } from '@/features/owner-rooms/api/rooms.keys';
import type { Room, RoomSort, RoomStatusFilter } from '@/features/owner-rooms/types/room.type';

export const ROOMS_PER_PAGE = 6;

const label = (r: Room) => r.number ?? r.name;

const SORTERS: Record<RoomSort, (a: Room, b: Room) => number> = {
  'nomor-asc': (a, b) => label(a).localeCompare(label(b), 'id', { numeric: true }),
  'nomor-desc': (a, b) => label(b).localeCompare(label(a), 'id', { numeric: true }),
  'harga-asc': (a, b) => a.price - b.price,
  'harga-desc': (a, b) => b.price - a.price,
};

const matchStatus = (r: Room, s: RoomStatusFilter) => s === 'semua' || (s === 'tiket' ? r.tickets.length > 0 : r.status === s);

export function useRooms() {
  const query = useQuery({ queryKey: roomKeys.list(), queryFn: roomsApi.list });
  const [floor, setFloorState] = useState('');
  const [status, setStatusState] = useState<RoomStatusFilter>('semua');
  const [search, setSearchState] = useState('');
  const [sort, setSort] = useState<RoomSort>('nomor-asc');
  const [page, setPage] = useState(1);

  const rooms = useMemo(() => query.data ?? [], [query.data]);
  const floors = useMemo(() => {
    const list = [...new Set(rooms.map((r) => r.floor).filter((f): f is string => Boolean(f)))].sort((a, b) => a.localeCompare(b, 'id', { numeric: true }));
    if (rooms.some((r) => !r.floor)) list.push('__none__');
    return list;
  }, [rooms]);
  const term = search.trim().toLowerCase();
  const inFloor = rooms.filter(
    (r) =>
      (!floor || (floor === '__none__' ? !r.floor : r.floor === floor)) &&
      (!term || `${r.name} ${r.number ?? ''} ${r.type ?? ''} ${r.kosName} ${r.tenant?.name ?? ''}`.toLowerCase().includes(term)),
  );
  const visible = inFloor.filter((r) => matchStatus(r, status)).sort(SORTERS[sort]);

  const statusCounts: Record<RoomStatusFilter, number> = {
    semua: inFloor.length,
    tersedia: inFloor.filter((r) => matchStatus(r, 'tersedia')).length,
    terisi: inFloor.filter((r) => matchStatus(r, 'terisi')).length,
    maintenance: inFloor.filter((r) => matchStatus(r, 'maintenance')).length,
    tiket: inFloor.filter((r) => matchStatus(r, 'tiket')).length,
  };

  const lastPage = Math.max(1, Math.ceil(visible.length / ROOMS_PER_PAGE));
  const current = Math.min(page, lastPage);
  const reset = <T,>(fn: (v: T) => void) => (v: T) => {
    fn(v);
    setPage(1);
  };

  return {
    query,
    total: rooms.length,
    totalUnits: rooms.reduce((sum, r) => sum + r.units, 0),
    floors,
    floorCount: (f: string) => rooms.filter((r) => (f === '__none__' ? !r.floor : r.floor === f)).length,
    floor,
    setFloor: reset(setFloorState),
    status,
    setStatus: reset(setStatusState),
    search,
    setSearch: reset(setSearchState),
    sort,
    setSort: reset(setSort),
    statusCounts,
    pageItems: visible.slice((current - 1) * ROOMS_PER_PAGE, current * ROOMS_PER_PAGE),
    page: current,
    lastPage,
    setPage,
  };
}

export function useRoomDetail(id: string) {
  return useQuery({ queryKey: roomKeys.detail(id), queryFn: () => roomsApi.detail(id), enabled: Boolean(id) });
}

export function useOwnerKosOptions(enabled: boolean) {
  const ownerName = useAuthStore((s) => s.user?.name ?? '');
  return useQuery({
    queryKey: roomKeys.kos(ownerName),
    queryFn: () => roomsApi.ownerKos(ownerName),
    enabled: enabled && Boolean(ownerName),
    meta: { background: true },
    retry: false,
  });
}

export function useCreateRoom() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: roomsApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: roomKeys.all }),
  });
}
