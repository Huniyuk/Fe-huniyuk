import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { laporanApi } from '@/features/laporan-kerusakan/api/laporan.api';
import { laporanKeys } from '@/features/laporan-kerusakan/api/laporan.keys';
import type { CreateLaporanPayload } from '@/features/laporan-kerusakan/types/laporan.type';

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
