import { useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ownerApi, type OwnerLaporanStatus } from '@/features/owner-dashboard/api/owner.api';
import { ownerKeys } from '@/features/owner-dashboard/api/owner.keys';
import { buildOwnerStats, dueSoonCount, toIncident } from '@/features/owner-dashboard/api/owner.mapper';

export function useOwnerDashboard() {
  const laporanQ = useQuery({ queryKey: ownerKeys.laporan(), queryFn: ownerApi.laporan });
  const tagihanQ = useQuery({ queryKey: ownerKeys.tagihan(), queryFn: ownerApi.tagihan, meta: { silent: true } });

  return useMemo(() => {
    const laporan = laporanQ.data?.items ?? [];
    const tagihan = tagihanQ.data ?? [];
    return {
      stats: buildOwnerStats(tagihan, laporan),
      incidents: laporan.slice(0, 5).map(toIncident),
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
    mutationFn: ({ id, status }: { id: string; status: OwnerLaporanStatus }) => ownerApi.updateLaporanStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ownerKeys.laporan() }),
  });
}
