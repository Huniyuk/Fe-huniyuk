import { useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ownerApi, type UpdateLaporanPayload } from '@/features/owner-dashboard/api/owner.api';
import { ownerKeys } from '@/features/owner-dashboard/api/owner.keys';
import { buildOwnerStats, dueSoonCount, toIncident } from '@/features/owner-dashboard/api/owner.mapper';
import { toReportCard } from '@/features/owner-dashboard/api/report.mapper';

export function useOwnerDashboard() {
  const laporanQ = useQuery({ queryKey: ownerKeys.laporan(), queryFn: ownerApi.laporan });
  const tagihanQ = useQuery({ queryKey: ownerKeys.tagihan(), queryFn: ownerApi.tagihan, meta: { silent: true } });

  return useMemo(() => {
    const laporan = laporanQ.data?.items ?? [];
    const tagihan = tagihanQ.data ?? [];
    return {
      stats: buildOwnerStats(tagihan, laporan),
      incidents: laporan.slice(0, 5).map(toIncident),
      reports: laporan.slice(0, 5).map(toReportCard),
      totalIncidents: laporanQ.data?.total ?? 0,
      dueCount: dueSoonCount(tagihan),
      laporanQ,
      loadingStats: laporanQ.isPending || tagihanQ.isPending,
    };
  }, [laporanQ, tagihanQ.data, tagihanQ.isPending]);
}

export function useUpdateLaporanStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...payload }: UpdateLaporanPayload & { id: string }) => ownerApi.updateLaporanStatus(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ownerKeys.laporan() }),
  });
}
