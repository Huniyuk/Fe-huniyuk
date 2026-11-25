import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ownerApi } from '@/features/owner-dashboard/api/owner.api';
import { ownerKeys } from '@/features/owner-dashboard/api/owner.keys';
import { toReportCard } from '@/features/owner-dashboard/api/report.mapper';
import type { ReportTab } from '@/features/owner-dashboard/types/owner-report.type';

export const REPORTS_PER_PAGE = 10;

export function useOwnerReports() {
  const query = useQuery({ queryKey: ownerKeys.laporan(), queryFn: ownerApi.laporan });
  const [tab, setTab] = useState<ReportTab>('semua');
  const [kategori, setKategori] = useState('');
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

  const cards = useMemo(() => (query.data?.items ?? []).map(toReportCard), [query.data]);
  const base = useMemo(() => cards.filter((c) => (!kategori || c.category === kategori) && (!search || c.searchText.includes(search))), [cards, kategori, search]);
  const visible = useMemo(() => (tab === 'semua' ? base : base.filter((c) => c.status === tab)), [base, tab]);

  const counts: Record<ReportTab, number> = {
    semua: base.length,
    menunggu: base.filter((c) => c.status === 'menunggu').length,
    dalam_proses: base.filter((c) => c.status === 'dalam_proses').length,
    selesai: base.filter((c) => c.status === 'selesai').length,
    ditolak: base.filter((c) => c.status === 'ditolak').length,
  };

  const lastPage = Math.max(1, Math.ceil(visible.length / REPORTS_PER_PAGE));
  const current = Math.min(page, lastPage);

  return {
    query,
    tab,
    setTab: (t: ReportTab) => {
      setTab(t);
      setPage(1);
    },
    kategori,
    setKategori: (k: string) => {
      setKategori(k);
      setPage(1);
    },
    searchInput,
    setSearchInput,
    counts,
    total: cards.length,
    pageItems: visible.slice((current - 1) * REPORTS_PER_PAGE, current * REPORTS_PER_PAGE),
    page: current,
    lastPage,
    setPage,
  };
}
