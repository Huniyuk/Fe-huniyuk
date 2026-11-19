import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import type { ActionButton } from '@/features/owner-dashboard/types/owner-dashboard.type';

const VARIANT: Record<ActionButton['variant'], string> = {
  primary: 'bg-brand font-bold text-white hover:brightness-110',
  green: 'bg-brand-green font-bold text-white hover:brightness-110',
  secondary: 'bg-white font-semibold text-ink hover:bg-surface-mid',
  danger: 'bg-white font-bold text-danger hover:bg-danger-soft/50',
  sage: 'bg-white font-bold text-sage hover:bg-surface-mid',
};

interface ActionButtonsProps {
  actions: ActionButton[];
  onAction?: (action: ActionButton) => void;
}

/** Tombol aksi kecil (11px) di kartu laporan & check-in. */
export function ActionButtons({ actions, onAction }: ActionButtonsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {actions.map((a) => (
        <button
          key={a.label}
          type="button"
          onClick={() => onAction?.(a)}
          className={cn(
            'flex items-center gap-1 rounded-lg px-3 py-1 text-2xs tracking-label drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition',
            a.icon && 'py-1.5',
            VARIANT[a.variant],
          )}
        >
          {a.icon && <Icon icon={a.icon} className="size-3.5" aria-hidden="true" />}
          {a.label}
        </button>
      ))}
    </div>
  );
}
