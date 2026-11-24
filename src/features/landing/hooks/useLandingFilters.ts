import { useSearchParams } from 'react-router-dom';
import type { KatalogFilters } from '@/features/katalog';

const KEYS: (keyof KatalogFilters)[] = ['lokasi', 'tipe', 'harga'];

export function scrollToListing() {
  document.getElementById('rekomendasi')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function useLandingFilters() {
  const [params, setParams] = useSearchParams();
  const filters: KatalogFilters = { lokasi: params.get('lokasi') ?? '', tipe: params.get('tipe') ?? '', harga: params.get('harga') ?? '' };

  const apply = (patch: Partial<KatalogFilters>, { scroll = true } = {}) => {
    const next = { ...filters, ...patch };
    setParams(Object.fromEntries(KEYS.filter((k) => next[k]).map((k) => [k, next[k]])), { replace: true, preventScrollReset: true });
    if (scroll) scrollToListing();
  };

  return {
    filters,
    apply,
    reset: () => apply({ lokasi: '', tipe: '', harga: '' }, { scroll: false }),
    active: KEYS.some((k) => filters[k]),
  };
}
