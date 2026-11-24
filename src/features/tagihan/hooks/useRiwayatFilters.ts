import { useEffect, useMemo, useState } from 'react';
import { formatMonthYear, yearOf } from '@/shared/utils/date';
import { methodMeta } from '@/features/tagihan/components/tagihan-labels';
import { useRiwayatPembayaran } from '@/features/tagihan/hooks/useTagihan';
import type { RiwayatFilters, Tagihan } from '@/features/tagihan/types/tagihan.type';

const THIS_YEAR = new Date().getFullYear();
export const RIWAYAT_YEARS = Array.from({ length: 5 }, (_, i) => String(THIS_YEAR - i));
const DEFAULT_FILTERS: RiwayatFilters = { search: '', tahun: String(THIS_YEAR), status: '', jenis: '', page: 1 };

function matches(t: Tagihan, f: RiwayatFilters) {
  const q = f.search.trim().toLowerCase();
  const haystack = `${t.invoiceNumber} ${t.title} ${formatMonthYear(t.periodStart ?? t.dueDate) ?? ''} ${methodMeta(t.paymentMethod).label}`.toLowerCase();
  return (
    (!f.status || t.status === f.status) &&
    (!f.tahun || [t.paidAt, t.periodStart, t.dueDate].some((d) => String(yearOf(d)) === f.tahun)) &&
    (!q || haystack.includes(q))
  );
}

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

  const base = useMemo(() => (data?.items ?? []).filter((t) => matches(t, filters)), [data, filters]);
  const visible = useMemo(() => base.filter((t) => !filters.jenis || t.jenis === filters.jenis), [base, filters.jenis]);
  const counts = { '': base.length, sewa: base.filter((t) => t.jenis === 'sewa').length, tambahan: base.filter((t) => t.jenis === 'tambahan').length };

  const paid = base.filter((t) => t.status === 'lunas');
  const paidRent = paid.filter((t) => t.jenis === 'sewa');
  const metrics = {
    totalPaid: data?.summary.totalPaid ?? paid.reduce((s, t) => s + t.total, 0),
    averageMonthly: data?.summary.averageMonthly ?? (paidRent.length ? Math.round(paidRent.reduce((s, t) => s + t.total, 0) / paidRent.length) : 0),
    paidCount: data?.summary.paidCount ?? paid.length,
  };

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
    filtered: Boolean(filters.search || filters.status || filters.jenis || filters.tahun !== DEFAULT_FILTERS.tahun),
    page: data?.page ?? 1,
    lastPage: Math.max(1, data?.lastPage ?? 1),
  };
}
