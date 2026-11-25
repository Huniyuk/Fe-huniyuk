export const checkinKeys = {
  all: ['owner-checkin'] as const,
  list: () => [...checkinKeys.all, 'list'] as const,
};
