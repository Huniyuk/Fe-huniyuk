import type { KatalogFilters } from '@/features/katalog/types/katalog.type';

export const katalogKeys = {
  all: ['katalog'] as const,
  list: (filters: KatalogFilters) => [...katalogKeys.all, 'list', filters] as const,
  ulasan: () => [...katalogKeys.all, 'ulasan'] as const,
};
