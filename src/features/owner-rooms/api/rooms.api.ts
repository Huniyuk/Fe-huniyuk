import { http } from '@/shared/config/axios';
import type { ApiResponse } from '@/shared/types/api-response.type';
import type { LaporanApi } from '@/features/laporan-kerusakan';
import type { ReservationApi } from '@/features/owner-checkin/types/checkin.type';
import { toRoom, toRoomDetail } from '@/features/owner-rooms/api/rooms.mapper';
import type { KamarApi, NewRoomPayload, OwnerKosOption, Room, RoomDetail } from '@/features/owner-rooms/types/room.type';

const ALL = { params: { per_page: 100 } };

const list = <T,>(payload: { data?: T[] | null }) => (Array.isArray(payload.data) ? payload.data : []);

async function openReports(): Promise<LaporanApi[]> {
  const { data } = await http.get<{ data?: LaporanApi[] | null }>('/owner/damage-reports', ALL);
  return list(data);
}

async function ownerReservations(): Promise<ReservationApi[]> {
  try {
    const { data } = await http.get<{ data?: ReservationApi[] | null }>('/owner/view-reservation', ALL);
    return list(data);
  } catch {
    return [];
  }
}

export const roomsApi = {
  async list(): Promise<Room[]> {
    const [rooms, reports, reservations] = await Promise.all([
      http.get<{ data?: KamarApi[] | null }>('/owner/rooms', ALL),
      openReports(),
      ownerReservations(),
    ]);
    const unique = new Map<string, KamarApi>();
    for (const k of list(rooms.data)) {
      if (k.id && !unique.has(k.id)) unique.set(k.id, k);
    }
    return [...unique.values()].map((k) => toRoom(k, reports, reservations));
  },

  async detail(id: string): Promise<RoomDetail> {
    const [room, reports, reservations] = await Promise.all([
      http.get<ApiResponse<KamarApi | null>>(`/owner/rooms/${encodeURIComponent(id)}`),
      openReports(),
      http.get<{ data?: ReservationApi[] | null }>('/owner/view-reservation', ALL),
    ]);
    if (!room.data.data) throw new Error('Kamar tidak ditemukan.');
    return toRoomDetail(room.data.data, reports, list(reservations.data));
  },

  async ownerKos(ownerName: string): Promise<OwnerKosOption[]> {
    const { data } = await http.get<{ data?: { id: string; nama_kost: string | null; nama_owner?: string | null }[] | null }>('/owner/view-all', ALL);
    const name = ownerName.trim().toLowerCase();
    return list(data)
      .filter((k) => (k.nama_owner ?? '').trim().toLowerCase() === name)
      .map((k) => ({ id: k.id, name: k.nama_kost?.trim() || 'Kos tanpa nama' }));
  },

  async create({ kostId, ...payload }: NewRoomPayload): Promise<Room> {
    const { data } = await http.post<ApiResponse<KamarApi | null>>(`/owner/kosts/${encodeURIComponent(kostId)}/rooms`, {
      ...payload,
      sisa_unit: payload.status_kamar === 'tersedia' ? payload.jumlah_unit : 0,
    });
    if (!data.data) throw new Error('Kamar gagal disimpan.');
    return toRoom(data.data);
  },
};
