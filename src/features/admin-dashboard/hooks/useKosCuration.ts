import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/features/admin-dashboard/api/admin.api';
import { adminKeys } from '@/features/admin-dashboard/api/admin.keys';
import { toCurationRows } from '@/features/admin-dashboard/api/curation.mapper';
import type { CurationFilters, CurationStatus } from '@/features/admin-dashboard/types/admin-curation.type';

export const CURATION_PER_PAGE = 8;

const EMPTY: CurationFilters = { type: '', kelayakan: '', city: '' };

export function useKosCuration() {
  const query = useQuery({ queryKey: adminKeys.kos(), queryFn: adminApi.kos });
  const [tab, setTabState] = useState<CurationStatus>('menunggu');
  const [filters, setFiltersState] = useState<CurationFilters>(EMPTY);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput.trim().toLowerCase());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const rows = useMemo(() => toCurationRows(query.data ?? []), [query.data]);
  const options = useMemo(
    () => ({
      types: [...new Set(rows.map((r) => r.type))].sort(),
      cities: [...new Set(rows.map((r) => r.city).filter(Boolean))].sort(),
    }),
    [rows],
  );

  const base = useMemo(
    () =>
      rows.filter(
        (r) =>
          (!filters.type || r.type === filters.type) &&
          (!filters.city || r.city === filters.city) &&
          (!filters.kelayakan || (filters.kelayakan === 'lengkap') === r.complete) &&
          (!search || r.searchText.includes(search)),
      ),
    [rows, filters, search],
  );
  const visible = useMemo(() => base.filter((r) => r.status === tab), [base, tab]);

  const counts: Record<CurationStatus, number> = {
    menunggu: base.filter((r) => r.status === 'menunggu').length,
    terverifikasi: base.filter((r) => r.status === 'terverifikasi').length,
    revisi: base.filter((r) => r.status === 'revisi').length,
    ditolak: base.filter((r) => r.status === 'ditolak').length,
  };

  const lastPage = Math.max(1, Math.ceil(visible.length / CURATION_PER_PAGE));
  const current = Math.min(page, lastPage);

  return {
    query,
    raw: query.data ?? [],
    tab,
    setTab: (t: CurationStatus) => {
      setTabState(t);
      setPage(1);
    },
    filters,
    setFilter: <K extends keyof CurationFilters>(key: K, value: CurationFilters[K]) => {
      setFiltersState((f) => ({ ...f, [key]: value }));
      setPage(1);
    },
    options,
    searchInput,
    setSearchInput,
    counts,
    visible,
    total: rows.length,
    pageItems: visible.slice((current - 1) * CURATION_PER_PAGE, current * CURATION_PER_PAGE),
    page: current,
    lastPage,
    setPage,
  };
}
