export const kosDetailKeys = {
  all: ['kos-detail'] as const,
  detail: (id: string) => [...kosDetailKeys.all, 'detail', id] as const,
};
