export const roomKeys = {
  all: ['owner-rooms'] as const,
  list: () => [...roomKeys.all, 'list'] as const,
  detail: (id: string) => [...roomKeys.all, 'detail', id] as const,
  kos: (owner: string) => [...roomKeys.all, 'kos', owner] as const,
};
