import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { tagihanApi } from '@/features/tagihan/api/tagihan.api';
import { tagihanKeys } from '@/features/tagihan/api/tagihan.keys';
import type { MetodePembayaran, RiwayatFilters } from '@/features/tagihan/types/tagihan.type';

export function useTagihanAktif({ silent = false }: { silent?: boolean } = {}) {
  return useQuery({ queryKey: tagihanKeys.aktif(), queryFn: tagihanApi.aktif, meta: { silent } });
}

export function useRiwayatPembayaran(filters: RiwayatFilters) {
  return useQuery({
    queryKey: tagihanKeys.riwayat(filters),
    queryFn: () => tagihanApi.riwayat(filters),
    placeholderData: keepPreviousData,
  });
}

export function useCheckoutTagihan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, metode }: { id: string; metode: MetodePembayaran }) => tagihanApi.checkout(id, metode),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tagihanKeys.aktif() }),
  });
}

export function useCekStatusTagihan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => tagihanApi.status(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tagihanKeys.all }),
  });
}

export function useToggleAutoDebit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, active }: { id: string; active: boolean }) => tagihanApi.toggleAutoDebit(id, active),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tagihanKeys.aktif() }),
  });
}

export function useKuitansi() {
  return useMutation({ mutationFn: (id: string) => tagihanApi.kuitansi(id) });
}
