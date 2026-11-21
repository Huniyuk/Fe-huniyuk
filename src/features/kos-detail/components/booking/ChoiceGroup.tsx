import { cn } from '@/shared/utils/cn';

export interface Choice {
  value: number;
  label: string;
  /** Teks tambahan hijau, mis. "(-5%)". */
  extra?: string;
}

interface ChoiceGroupProps {
  label: string;
  choices: Choice[];
  value: number;
  onChange: (value: number) => void;
  size?: 'sm' | 'md';
}

/** Grup tombol pilihan tunggal (durasi sewa, jumlah penghuni) — role radiogroup. */
export function ChoiceGroup({ label, choices, value, onChange, size = 'sm' }: ChoiceGroupProps) {
  return (
    <div role="radiogroup" aria-label={label} className="grid grid-cols-2 gap-2">
      {choices.map((c) => {
        const selected = c.value === value;
        return (
          <button
            key={c.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(c.value)}
            className={cn(
              'rounded-lg text-xs font-medium transition',
              size === 'sm' ? 'h-9' : 'h-11',
              selected ? 'bg-brand text-white shadow-sm' : 'bg-surface-low text-ink hover:bg-surface-mid',
            )}
          >
            {c.label}
            {c.extra && <span className={cn('text-[10px] font-semibold', selected ? 'text-white/85' : 'text-brand-green')}>{c.extra}</span>}
          </button>
        );
      })}
    </div>
  );
}
