import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { roomsApi } from '@/features/owner-rooms/api/rooms.api';
import { roomKeys } from '@/features/owner-rooms/api/rooms.keys';
import type { Room, RoomSort, RoomStatusFilter } from '@/features/owner-rooms/types/room.type';

export const ROOMS_PER_PAGE = 6;

const SORTERS: Record<RoomSort, (a: Room, b: Room) => number> = {
  'nomor-asc': (a, b) => a.number.localeCompare(b.number, 'id', { numeric: true }),
  'nomor-desc': (a, b) => b.number.localeCompare(a.number, 'id', { numeric: true }),
  'harga-asc': (a, b) => a.price - b.price,
  'harga-desc': (a, b) => b.price - a.price,
};

const matchStatus = (r: Room, s: RoomStatusFilter) =>
  s === 'semua' || (s === 'tiket' ? Boolean(r.ticket) : s === 'kosong' ? r.status === 'kosong' : r.status !== 'kosong');

export function useRooms() {
  const query = useQuery({ queryKey: roomKeys.list(), queryFn: roomsApi.list });
  const [floor, setFloorState] = useState(0);
  const [status, setStatusState] = useState<RoomStatusFilter>('semua');
  const [search, setSearchState] = useState('');
  const [sort, setSort] = useState<RoomSort>('nomor-asc');
  const [page, setPage] = useState(1);

  const rooms = useMemo(() => query.data ?? [], [query.data]);
  const floors = useMemo(() => [...new Set(rooms.map((r) => r.floor))].sort((a, b) => a - b), [rooms]);
  const term = search.trim().toLowerCase();
  const inFloor = rooms.filter((r) => (!floor || r.floor === floor) && (!term || `${r.name} ${r.tenant?.name ?? ''} ${r.feature}`.toLowerCase().includes(term)));
  const visible = inFloor.filter((r) => matchStatus(r, status)).sort(SORTERS[sort]);

  const statusCounts: Record<RoomStatusFilter, number> = {
    semua: inFloor.length,
    terisi: inFloor.filter((r) => matchStatus(r, 'terisi')).length,
    kosong: inFloor.filter((r) => matchStatus(r, 'kosong')).length,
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
    floors,
    floorCount: (f: number) => rooms.filter((r) => r.floor === f).length,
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

export function useCreateRoom() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: roomsApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: roomKeys.all }),
  });
}
