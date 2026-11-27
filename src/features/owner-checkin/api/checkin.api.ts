import { http } from '@/shared/config/axios';
import { toMovements } from '@/features/owner-checkin/api/checkin.mapper';
import type { MovementRequest, ReservationApi } from '@/features/owner-checkin/types/checkin.type';

export const checkinApi = {
  async list(): Promise<MovementRequest[]> {
    const { data } = await http.get<{ data?: ReservationApi[] | null }>('/owner/view-reservation', { params: { per_page: 100 } });
    return toMovements(Array.isArray(data.data) ? data.data : []);
  },

  async decide(reservationId: string, state: 'disetujui' | 'ditolak', alasan?: string): Promise<void> {
    await http.patch(`/owner/update_status/${encodeURIComponent(reservationId)}`, {
      status: state,
      alasan_penolakan: state === 'ditolak' ? alasan : undefined,
    });
  },
};
