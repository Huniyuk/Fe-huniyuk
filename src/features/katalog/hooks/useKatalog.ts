import { useMemo } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { katalogApi } from '@/features/katalog/api/katalog.api';
import { katalogKeys } from '@/features/katalog/api/katalog.keys';
import type { KatalogFilters, KatalogItem, KategoriSummary } from '@/features/katalog/types/katalog.type';

const NO_FILTERS: KatalogFilters = { lokasi: '', tipe: '', harga: '' };

const onlyVerified = (items: KatalogItem[]) => items.filter((k) => k.verified);

export function useKatalog(filters: KatalogFilters) {
  return useQuery({
    queryKey: katalogKeys.list(filters),
    queryFn: () => katalogApi.list(filters),
    select: onlyVerified,
    placeholderData: keepPreviousData,
  });
}

export function useKatalogStats() {
  const query = useQuery({ queryKey: katalogKeys.list(NO_FILTERS), queryFn: () => katalogApi.list(NO_FILTERS), select: onlyVerified });
  const items = query.data;

  const stats = useMemo(() => {
    const list = items ?? [];
    const byCategory = new Map<string, KategoriSummary>();
    const areaCount = new Map<string, number>();
    for (const k of list) {
      if (k.category) {
        const cur = byCategory.get(k.category);
        byCategory.set(k.category, {
          name: k.category,
          count: (cur?.count ?? 0) + 1,
          minPrice: cur ? Math.min(cur.minPrice, k.price) : k.price,
        });
      }
      if (k.area) areaCount.set(k.area, (areaCount.get(k.area) ?? 0) + 1);
    }
    return {
      total: list.length,
      categories: [...byCategory.values()].sort((a, b) => a.name.localeCompare(b.name)),
      popularAreas: [...areaCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([area]) => area),
    };
  }, [items]);

  return { ...stats, isPending: query.isPending, isError: query.isError };
}

export function useUlasan() {
  return useQuery({ queryKey: katalogKeys.ulasan(), queryFn: katalogApi.ulasan, meta: { silent: true } });
}
