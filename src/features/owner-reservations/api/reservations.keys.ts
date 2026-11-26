export const reservationKeys = {
  all: ['owner-reservations'] as const,
  list: () => [...reservationKeys.all, 'list'] as const,
};