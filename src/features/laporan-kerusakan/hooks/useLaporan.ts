import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { laporanApi } from '@/features/laporan-kerusakan/api/laporan.api';
import { laporanKeys } from '@/features/laporan-kerusakan/api/laporan.keys';
import type { CreateLaporanPayload } from '@/features/laporan-kerusakan/types/laporan.type';

export function useLaporanList() {
  return useQuery({ queryKey: laporanKeys.list(), queryFn: laporanApi.list });
}

export function useLaporanSummary() {
  return useQuery({ queryKey: laporanKeys.summary(), queryFn: laporanApi.dashboardSummary, meta: { silent: true } });
}

export function useKosOptions() {
  return useQuery({ queryKey: laporanKeys.kosOptions(), queryFn: laporanApi.kosOptions, staleTime: 5 * 60_000 });
}

export function useCreateLaporan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ payload, files }: { payload: CreateLaporanPayload; files: File[] }) => laporanApi.create(payload, files),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: laporanKeys.all }),
  });
}
