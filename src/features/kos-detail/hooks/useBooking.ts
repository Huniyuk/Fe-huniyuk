import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query';
import { kosDetailApi, type RentPayload } from '@/features/kos-detail/api/kos-detail.api';
import { kosDetailKeys } from '@/features/kos-detail/api/kos-detail.keys';

export function usePriceSimulation(kosId: string, months: number, people: number) {
  return useQuery({
    queryKey: kosDetailKeys.simulation(kosId, months, people),
    queryFn: () => kosDetailApi.simulate(kosId, months, people),
    enabled: Boolean(kosId),
    placeholderData: keepPreviousData,
    meta: { background: true, silent: true },
  });
}

export function useRentKos(kosId: string) {
  return useMutation({ mutationFn: (payload: RentPayload) => kosDetailApi.rent(kosId, payload) });
}
