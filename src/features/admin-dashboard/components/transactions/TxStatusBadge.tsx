import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import type { TxStatus } from '@/features/admin-dashboard/types/admin-transactions.type';

const TX_STATUS: Record<TxStatus, { label: string; className: string; icon: string }> = {
  pending: { label: 'Menunggu Pembayaran', className: 'border-amber-200/80 bg-amber-50 text-amber-800', icon: 'material-symbols:schedule-outline' },
  lunas: { label: 'Lunas', className: 'border-teal-200/80 bg-teal-50 text-brand-green', icon: 'material-symbols:check-circle-outline' },
  gagal: { label: 'Kedaluwarsa / Batal', className: 'border-danger/20 bg-danger-soft/70 text-danger', icon: 'material-symbols:error-outline' },
};

export function TxStatusBadge({ status, className }: { status: TxStatus; className?: string }) {
  const s = TX_STATUS[status];
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold', s.className, className)}>
      <Icon icon={s.icon} className="size-3.5 shrink-0" aria-hidden="true" />
      {s.label}
    </span>
  );
}
