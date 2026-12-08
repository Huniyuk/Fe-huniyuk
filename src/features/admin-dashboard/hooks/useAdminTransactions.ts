import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/features/admin-dashboard/api/admin.api';
import { adminKeys } from '@/features/admin-dashboard/api/admin.keys';
import type { TxSummary } from '@/features/admin-dashboard/types/admin-transactions.type';

export function useAdminTransactions() {
  const list = useQuery({ queryKey: adminKeys.transactions(), queryFn: adminApi.transactions, staleTime: 60_000 });
  const summary = useQuery({ queryKey: adminKeys.transactionSummary(), queryFn: adminApi.transactionSummary, staleTime: 60_000 });

  const fallbackSummary = useMemo<TxSummary | null>(() => {
    if (!list.data) return null;
    const paid = list.data.filter((t) => t.status === 'lunas');
    const pending = list.data.filter((t) => t.status === 'pending');
    const failed = list.data.filter((t) => t.status === 'gagal');
    return {
      total: list.data.length,
      paidCount: paid.length,
      paidAmount: paid.reduce((s, t) => s + t.amount, 0),
      pendingCount: pending.length,
      pendingAmount: pending.reduce((s, t) => s + t.amount, 0),
      failedCount: failed.length,
    };
  }, [list.data]);

  return {
    transactions: list.data ?? [],
    summary: summary.data ?? (summary.isError ? fallbackSummary : null),
    isLoading: list.isPending,
    isFetching: list.isFetching || summary.isFetching,
    error: list.error,
    refetch: () => {
      void list.refetch();
      void summary.refetch();
    },
  };
}
