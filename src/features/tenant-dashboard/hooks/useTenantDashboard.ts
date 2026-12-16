import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLaporanSummary } from '@/features/laporan-kerusakan';
import { useRiwayatPembayaran, useTagihanAktif, type RiwayatFilters } from '@/features/tagihan';
import { useKosDetail } from '@/features/kos-detail';
import { tenantDashboardApi, tenantDashboardKeys } from '@/features/tenant-dashboard/api/tenant-dashboard.api';
import { buildActivities, buildBill, buildImportantInfo, buildRoom, buildStats } from '@/features/tenant-dashboard/api/dashboard.mapper';

const LAST_PAYMENTS: RiwayatFilters = { search: '', tahun: '', status: 'lunas', jenis: '', page: 1 };

export function useTenantDashboard() {
  const summaryQ = useQuery({
    queryKey: tenantDashboardKeys.summary(),
    queryFn: tenantDashboardApi.summary,
    meta: { silent: true },
  });
  const tagihanQ = useTagihanAktif({ silent: true });
  const laporanQ = useLaporanSummary();
  const riwayatQ = useRiwayatPembayaran(LAST_PAYMENTS);

  const summary = summaryQ.data ?? null;
  const tagihan = tagihanQ.data ?? null;
  const activeKosId = summary?.status_kamar.kost_id ?? tagihan?.kosId ?? undefined;
  const kosQ = useKosDetail(activeKosId);

  const kos = kosQ.data ?? null;
  const laporan = laporanQ.data;

  return useMemo(() => {
    const items = laporan?.items ?? [];
    const latestActive = items.find((l) => l.status === 'dalam_proses' || l.status === 'menunggu') ?? null;
    return {
      stats: buildStats(summary, tagihan, laporan?.counters ?? null, latestActive, kos),
      room: buildRoom(summary, tagihan, kos),
      bill: buildBill(tagihan),
      info: buildImportantInfo(kos),
      activities: buildActivities(items, riwayatQ.data?.items.slice(0, 3) ?? []),
      loading: summaryQ.isPending || tagihanQ.isPending || laporanQ.isPending,
    };
  }, [summary, tagihan, kos, laporan, riwayatQ.data, summaryQ.isPending, tagihanQ.isPending, laporanQ.isPending]);
}
