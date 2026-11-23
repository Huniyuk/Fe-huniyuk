export const laporanKeys = {
  all: ['laporan-kerusakan'] as const,
  list: () => [...laporanKeys.all, 'list'] as const,
  kosOptions: () => [...laporanKeys.all, 'kos-options'] as const,
};
