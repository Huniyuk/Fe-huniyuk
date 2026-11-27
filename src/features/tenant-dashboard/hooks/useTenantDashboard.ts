import { useMemo } from 'react';
import { useLaporanSummary } from '@/features/laporan-kerusakan';
import { useRiwayatPembayaran, useTagihanAktif, type RiwayatFilters } from '@/features/tagihan';
import { useKosDetail } from '@/features/kos-detail';
import { buildActivities, buildBill, buildImportantInfo, buildRoom, buildStats } from '@/features/tenant-dashboard/api/dashboard.mapper';

const LAST_PAYMENTS: RiwayatFilters = { search: '', tahun: '', status: 'lunas', jenis: '', page: 1 };

export function useTenantDashboard() {
  const tagihanQ = useTagihanAktif({ silent: true });
  const laporanQ = useLaporanSummary();
  const riwayatQ = useRiwayatPembayaran(LAST_PAYMENTS);
  const kosQ = useKosDetail(tagihanQ.data?.kosId ?? undefined);

  const tagihan = tagihanQ.data ?? null;
  const kos = kosQ.data ?? null;
  const laporan = laporanQ.data;

  return useMemo(() => {
    const items = laporan?.items ?? [];
    const latestActive = items.find((l) => l.status === 'dalam_proses' || l.status === 'menunggu') ?? null;
    return {
      stats: buildStats(tagihan, laporan?.counters ?? null, latestActive, kos),
      room: buildRoom(tagihan, kos),
      bill: buildBill(tagihan),
      info: buildImportantInfo(kos),
      activities: buildActivities(items, riwayatQ.data?.items.slice(0, 3) ?? []),
      loading: tagihanQ.isPending || laporanQ.isPending,
    };
  }, [tagihan, kos, laporan, riwayatQ.data, tagihanQ.isPending, laporanQ.isPending]);
}
