import { movementStore } from '@/features/owner-checkin/data/checkin.mock';
import type { MovementRequest, MovementState } from '@/features/owner-checkin/types/checkin.type';

const delay = <T,>(value: T, ms = 250) => new Promise<T>((resolve) => setTimeout(() => resolve(value), ms));

export const checkinApi = {
  list(): Promise<MovementRequest[]> {
    return delay(movementStore.map((m) => ({ ...m })));
  },

  async decide(id: string, state: Exclude<MovementState, 'menunggu'>): Promise<MovementRequest> {
    const item = movementStore.find((m) => m.id === id);
    if (!item) throw new Error('Permohonan tidak ditemukan.');
    item.state = state;
    return delay({ ...item });
  },
};
