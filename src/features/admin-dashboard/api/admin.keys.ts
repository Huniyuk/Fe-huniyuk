export const adminKeys = {
  all: ['admin-dashboard'] as const,
  kos: () => [...adminKeys.all, 'kos'] as const,
  userCounts: () => [...adminKeys.all, 'user-counts'] as const,
  userSearch: (q: string) => [...adminKeys.all, 'user-search', q] as const,
};
