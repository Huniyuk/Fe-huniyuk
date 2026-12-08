export const kosDetailKeys = {
  all: ['kos-detail'] as const,
  detail: (id: string) => [...kosDetailKeys.all, 'detail', id] as const,
  simulation: (id: string, months: number, people: number) => [...kosDetailKeys.all, 'simulation', id, months, people] as const,
};
