import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import type { EscrowStatus } from '@/features/admin-dashboard/types/admin-transactions.type';

const STATUS_STYLE: Record<EscrowStatus, { label: string; badgeClass: string; icon?: string; dot?: boolean }> = {
  siap_cair: {
    label: 'Siap Cair',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    dot: true,
  },
  escrow_ditahan: {
    label: 'Escrow Ditahan (H+1)',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    dot: true,
  },
  dicairkan: {
    label: 'Dana Dicairkan ke Owner',
    badgeClass: 'bg-teal-50 text-brand-green border-teal-200/80',
    icon: 'material-symbols:check-circle-outline',
  },
  menunggu_verifikasi: {
    label: 'Menunggu Verifikasi Bank',
    badgeClass: 'bg-emerald-50/70 text-teal-800 border-teal-200/70',
    icon: 'material-symbols:sync',
  },
  kendala: {
    label: 'Kendala / Refund',
    badgeClass: 'bg-danger-soft/70 text-danger border-danger/20',
    icon: 'material-symbols:error-outline',
  },
};

export function EscrowStatusBadge({ status, className }: { status: EscrowStatus; className?: string }) {
  const cfg = STATUS_STYLE[status];
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold', cfg.badgeClass, className)}>
      {cfg.dot && <span className="size-1.5 shrink-0 rounded-full bg-current" />}
      {cfg.icon && <Icon icon={cfg.icon} className="size-3.5 shrink-0" aria-hidden="true" />}
      <span>{cfg.label}</span>
    </span>
  );
}