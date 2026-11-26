import { reservationStore } from '@/features/owner-reservations/data/reservations.mock';
import type { ReservationItem, ReservationState } from '@/features/owner-reservations/types/reservations.type';

const delay = <T,>(value: T, ms = 250) => new Promise<T>((resolve) => setTimeout(() => resolve(value), ms));

export const reservationsApi = {
  list(): Promise<ReservationItem[]> {
    return delay(reservationStore.map((r) => ({ ...r })));
  },

  async decide(id: string, state: Exclude<ReservationState, 'menunggu'>): Promise<ReservationItem> {
    const item = reservationStore.find((r) => r.id === id);
    if (!item) throw new Error('Data reservasi tidak ditemukan.');
    item.state = state;
    item.isUrgent = false;
    return delay({ ...item });
  },
};