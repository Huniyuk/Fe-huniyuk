import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/features/admin-dashboard/api/admin.api';
import { adminKeys } from '@/features/admin-dashboard/api/admin.keys';
import { buildEscrowSummaryMetrics, mapAdminTransactions } from '@/features/admin-dashboard/api/transaction.mapper';
import { useAdminSummary } from '@/features/admin-dashboard/hooks/useAdminDashboard';

export function useAdminTransactions() {
  const summaryQuery = useAdminSummary();

  const trxQuery = useQuery({
    queryKey: adminKeys.transactions(),
    queryFn: adminApi.transactions,
    staleTime: 60_000,
  });

  const transactions = mapAdminTransactions(trxQuery.data);
  const metrics = buildEscrowSummaryMetrics(summaryQuery.data);

  return {
    transactions,
    metrics,
    isLoading: trxQuery.isPending || summaryQuery.isPending,
    isFetching: trxQuery.isFetching || summaryQuery.isFetching,
    refetch: () => {
      void trxQuery.refetch();
      void summaryQuery.refetch();
    },
  };
}