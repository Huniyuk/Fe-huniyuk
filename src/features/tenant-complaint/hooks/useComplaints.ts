import { useMemo } from 'react';
import { useLaporanList } from '@/features/laporan-kerusakan';
import { toComplaint, toCounts } from '@/features/tenant-complaint/api/complaint.mapper';

export function useComplaints() {
  const query = useLaporanList();
  const complaints = useMemo(() => (query.data?.items ?? []).map(toComplaint), [query.data]);
  const counts = query.data ? toCounts(query.data.counters) : null;
  return { ...query, complaints, counts };
}
