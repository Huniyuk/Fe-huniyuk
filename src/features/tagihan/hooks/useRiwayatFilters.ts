import { useEffect, useMemo, useState } from 'react';
import { useRiwayatPembayaran } from '@/features/tagihan/hooks/useTagihan';
import type { RiwayatFilters } from '@/features/tagihan/types/tagihan.type';

const THIS_YEAR = new Date().getFullYear();
export const RIWAYAT_YEARS = Array.from({ length: 5 }, (_, i) => String(THIS_YEAR - i));
const DEFAULT_FILTERS: RiwayatFilters = { search: '', tahun: String(THIS_YEAR), status: 'semua', jenis: '', metode: '', page: 1 };

export function useRiwayatFilters() {
  const [filters, setFilters] = useState<RiwayatFilters>(DEFAULT_FILTERS);
  const [searchInput, setSearchInput] = useState('');
  const query = useRiwayatPembayaran(filters);
  const { data } = query;

  useEffect(() => {
    const t = setTimeout(() => setFilters((f) => (f.search === searchInput ? f : { ...f, search: searchInput, page: 1 })), 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  const update = (patch: Partial<RiwayatFilters>) => setFilters((f) => ({ ...f, ...patch, page: patch.page ?? 1 }));

  const reset = () => {
    setSearchInput('');
    setFilters(DEFAULT_FILTERS);
  };

  const base = useMemo(() => data?.items ?? [], [data]);
  const visible = useMemo(
    () =>
      base.filter((t) => {
        if (filters.jenis && t.jenis !== filters.jenis) return false;
        if (filters.metode && !(t.paymentMethod ?? '').toLowerCase().includes(filters.metode.toLowerCase())) return false;
        return true;
      }),
    [base, filters.jenis, filters.metode],
  );
  const counts = { '': base.length, sewa: base.filter((t) => t.jenis === 'sewa').length, tambahan: base.filter((t) => t.jenis === 'tambahan').length };

  const paid = base.filter((t) => t.status === 'lunas');
  const metrics = {
    totalPaid: data?.summary.totalPaid ?? paid.reduce((s, t) => s + t.total, 0),
    averageMonthly: data?.summary.averageMonthly ?? (paid.length ? Math.round(paid.reduce((s, t) => s + t.total, 0) / paid.length) : 0),
    paidCount: data?.summary.paidCount ?? paid.length,
  };

  const activeFilterCount = [
    filters.tahun !== '',
    filters.status !== 'semua',
    Boolean(filters.metode),
    Boolean(filters.jenis),
  ].filter(Boolean).length;

  return {
    query,
    filters,
    update,
    reset,
    searchInput,
    setSearchInput,
    visible,
    counts,
    metrics,
    activeFilterCount,
    filtered: Boolean(filters.search || filters.status !== DEFAULT_FILTERS.status || filters.jenis || filters.metode || filters.tahun !== DEFAULT_FILTERS.tahun),
    page: data?.page ?? 1,
    lastPage: Math.max(1, data?.lastPage ?? 1),
  };
}