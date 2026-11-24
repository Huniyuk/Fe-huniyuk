import { useQuery } from '@tanstack/react-query';
import { kosDetailApi } from '@/features/kos-detail/api/kos-detail.api';
import { kosDetailKeys } from '@/features/kos-detail/api/kos-detail.keys';

export function useKosDetail(kosId: string | undefined) {
  return useQuery({
    queryKey: kosDetailKeys.detail(kosId ?? ''),
    queryFn: () => kosDetailApi.getById(kosId ?? ''),
    enabled: Boolean(kosId),
  });
}
