export const adminKeys = {
  all: ['admin-dashboard'] as const,
  kos: () => [...adminKeys.all, 'kos'] as const,
  kosDetail: (id: string) => [...adminKeys.all, 'kos', id] as const,
  userCounts: () => [...adminKeys.all, 'user-counts'] as const,
  summary: () => [...adminKeys.all, 'summary'] as const,
  userSearch: (q: string) => [...adminKeys.all, 'user-search', q] as const,
  transactions: () => [...adminKeys.all, 'transactions'] as const,
  transactionSummary: () => [...adminKeys.all, 'transactions', 'summary'] as const,
};