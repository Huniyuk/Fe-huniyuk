export const laporanKeys = {
  all: ['laporan-kerusakan'] as const,
  list: () => [...laporanKeys.all, 'list'] as const,
  summary: () => [...laporanKeys.all, 'summary'] as const,
  kosOptions: () => [...laporanKeys.all, 'kos-options'] as const,
};
