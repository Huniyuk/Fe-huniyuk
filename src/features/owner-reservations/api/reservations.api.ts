import { http } from '@/shared/config/axios';
import { toReservationList } from '@/features/owner-reservations/api/reservations.mapper';
import type {
  DecideReservationPayload,
  ReservationItem,
  ReservationTab,
} from '@/features/owner-reservations/types/reservations.type';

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

  async decide({ id, state, alasanPenolakan }: DecideReservationPayload): Promise<void> {
    await http.patch(`/owner/update_status/${encodeURIComponent(id)}`, {
      status: state,
      ...(alasanPenolakan ? { alasan_penolakan: alasanPenolakan } : {}),
    });
  },
};