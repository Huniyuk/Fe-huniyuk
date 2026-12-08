import type { TxPeriod } from '@/features/admin-dashboard/types/admin-transactions.type';

export function inPeriod(iso: string | null, period: TxPeriod, now = new Date()): boolean {
  if (period === 'semua') return true;
  const date = iso ? new Date(iso) : null;
  if (!date || Number.isNaN(date.getTime())) return false;
  if (period === 'bulan_ini') return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
  const from = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (period === '7_hari' ? 6 : 0));
  return date >= from;
}
