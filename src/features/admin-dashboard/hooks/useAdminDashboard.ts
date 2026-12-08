import { useEffect, useState } from 'react';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminApi, type VerifikasiStatus } from '@/features/admin-dashboard/api/admin.api';
import { adminKeys } from '@/features/admin-dashboard/api/admin.keys';
import { toPartner } from '@/features/admin-dashboard/api/admin.mapper';
import type { AdminKosApi } from '@/features/admin-dashboard/types/admin-api.type';

export function useAdminKos() {
  return useQuery({
    queryKey: adminKeys.kos(),
    queryFn: adminApi.kos,
    select: (raw) => ({ raw, partners: raw.map(toPartner) }),
  });
}

export function useUserCounts() {
  return useQuery({ queryKey: adminKeys.userCounts(), queryFn: adminApi.userCounts });
}

export function useAdminSummary() {
  return useQuery({ queryKey: adminKeys.summary(), queryFn: adminApi.dashboardSummary });
}

export function useAdminKosDetail(id: string) {
  return useQuery({ queryKey: adminKeys.kosDetail(id), queryFn: () => adminApi.kosDetail(id), enabled: Boolean(id) });
}

export function useSaveCurationNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, catatan }: { id: string; catatan: string }) => adminApi.saveNote(id, catatan),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: adminKeys.kos() }),
  });
}

export function useVerifyKos() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ kos, status, catatan }: { kos: AdminKosApi; status: VerifikasiStatus; catatan: string }) => adminApi.verifyKos(kos, status, catatan),
    onSuccess: () => Promise.all([queryClient.invalidateQueries({ queryKey: adminKeys.kos() }), queryClient.invalidateQueries({ queryKey: adminKeys.summary() })]),
  });
}

export function useUserSearch() {
  const [input, setInput] = useState('');
  const [term, setTerm] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setTerm(input.trim()), 400);
    return () => clearTimeout(t);
  }, [input]);

  const query = useQuery({
    queryKey: adminKeys.userSearch(term),
    queryFn: () => adminApi.searchUsers(term),
    enabled: term.length >= 2,
    placeholderData: keepPreviousData,
  });

  return { input, setInput, term, query };
}
