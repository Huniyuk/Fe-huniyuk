import type { RiwayatFilters } from '@/features/tagihan/types/tagihan.type';

export const tagihanKeys = {
  all: ['tagihan'] as const,
  aktif: () => [...tagihanKeys.all, 'aktif'] as const,
  riwayat: (filters: RiwayatFilters) => [...tagihanKeys.all, 'riwayat', filters] as const,
};
