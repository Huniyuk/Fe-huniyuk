import { http } from '@/shared/config/axios';
import { toReservationList } from '@/features/owner-reservations/api/reservations.mapper';
import type {
  DecideReservationPayload,
  ReservationItem,
  ReservationTab,
  RoomChoice,
} from '@/features/owner-reservations/types/reservations.type';
import type { KamarApi } from '@/features/owner-rooms/types/room.type';

const TAB_TO_API_STATUS: Record<Exclude<ReservationTab, 'semua'>, string> = {
  menunggu: 'pending',
  disetujui: 'disetujui',
  ditolak: 'ditolak',
};

export const reservationsApi = {
  async list(tab: ReservationTab = 'semua'): Promise<ReservationItem[]> {
    if (tab === 'semua') {
      const { data } = await http.get<unknown>('/owner/view-reservation');
      return toReservationList(data);
    }

    const { data } = await http.get<unknown>('/owner/filter-reservation', {
      params: { status: TAB_TO_API_STATUS[tab] },
    });
    return toReservationList(data);
  },

  async decide({ id, state, alasanPenolakan, kamarId }: DecideReservationPayload): Promise<void> {
    await http.patch(`/owner/update_status/${encodeURIComponent(id)}`, {
      status: state,
      ...(state === 'disetujui' && kamarId ? { kamar_id: kamarId } : {}),
      ...(alasanPenolakan ? { alasan_penolakan: alasanPenolakan } : {}),
    });
  },

  async rooms(kostId: string): Promise<RoomChoice[]> {
    const { data } = await http.get<{ data?: KamarApi[] | null }>(`/owner/kosts/${encodeURIComponent(kostId)}/rooms`, { params: { per_page: 100 } });
    return (Array.isArray(data.data) ? data.data : []).map((k) => ({
      id: k.id,
      label: [k.nama_kamar, k.nomor_kamar && `No. ${k.nomor_kamar}`, k.tipe_kamar].filter(Boolean).join(' • ') || 'Kamar',
      unitsLeft: k.sisa_unit ?? 0,
    }));
  },
};
