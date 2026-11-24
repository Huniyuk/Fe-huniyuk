export const ownerKeys = {
  all: ['owner-dashboard'] as const,
  laporan: () => [...ownerKeys.all, 'laporan'] as const,
  tagihan: () => [...ownerKeys.all, 'tagihan'] as const,
};
