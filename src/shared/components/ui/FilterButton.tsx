import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';

interface FilterButtonProps {
  onClick: () => void;
  activeCount?: number;
  label?: string;
  className?: string;
}

/** Tombol "Filter" yang membuka FilterModalShell, dengan badge jumlah filter aktif. */
export function FilterButton({ onClick, activeCount = 0, label = 'Filter', className }: FilterButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      className={cn(
        'inline-flex h-10.5 items-center justify-between gap-3 rounded-xl border px-4 text-xs font-semibold transition sm:min-w-[120px]',
        activeCount > 0
          ? 'border-[#0D9488] bg-[#F0FDFA] text-[#0F766E]'
          : 'border-slate-200 bg-surface-low/60 text-ink hover:border-slate-300 hover:bg-white',
        className,
      )}
    >
      <span className="flex items-center gap-2">
        <span>{label}</span>
        {activeCount > 0 && (
          <span className="inline-flex size-4.5 items-center justify-center rounded-full bg-[#0D9488] text-[10px] font-bold text-white">
            {activeCount}
          </span>
        )}
      </span>
      <Icon icon="material-symbols:keyboard-arrow-down" className="size-4.5 text-slate-500" aria-hidden="true" />
    </button>
  );
}
