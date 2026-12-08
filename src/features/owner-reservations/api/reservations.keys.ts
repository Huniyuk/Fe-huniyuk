import type { ReservationTab } from '@/features/owner-reservations/types/reservations.type';

export const reservationKeys = {
  all: ['owner-reservations'] as const,
  list: (tab?: ReservationTab) => [...reservationKeys.all, 'list', tab ?? 'semua'] as const,
  rooms: (kostId: string) => [...reservationKeys.all, 'rooms', kostId] as const,
};