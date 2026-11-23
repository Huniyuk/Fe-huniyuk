export const kosDetailKeys = {
  all: ['kos-detail'] as const,
  list: () => [...kosDetailKeys.all, 'list'] as const,
};
