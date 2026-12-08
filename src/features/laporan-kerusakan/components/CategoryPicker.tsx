import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { KATEGORI_OPTIONS } from '@/features/laporan-kerusakan/schemas/laporan.schema';
import type { KategoriKerusakan } from '@/features/laporan-kerusakan/types/laporan.type';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

interface CategoryPickerProps {
  value: KategoriKerusakan | undefined;
  onChange: (value: KategoriKerusakan) => void;
  invalid?: boolean;
}

export function CategoryPicker({ value, onChange, invalid }: CategoryPickerProps) {
  return (
    <MotionGroup immediate role="radiogroup" aria-label="Kategori fasilitas" aria-invalid={invalid} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {KATEGORI_OPTIONS.map((opt, i) => {
        const selected = opt.value === value;
        return (
          <MotionItem key={opt.value} index={i} hover className="h-full">
            <button
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(opt.value)}
              className={cn(
                'relative flex h-full w-full flex-col items-start gap-2 rounded-xl border p-4 text-left transition focus-visible:ring-3 focus-visible:ring-brand/30 focus-visible:outline-none',
                selected ? 'border-brand bg-teal-50 shadow-sm' : 'border-line bg-white hover:border-brand/50 hover:bg-surface-low',
                invalid && !value && 'border-danger/50',
              )}
            >
              <span className={cn('flex size-9 items-center justify-center rounded-lg', selected ? 'bg-brand text-white' : 'bg-surface-mid text-brand')}>
                <Icon icon={opt.icon} className="size-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-ink">{opt.label}</span>
              <span className="text-2xs text-body">{opt.hint}</span>
              {selected && (
                <Icon icon="material-symbols:check-circle" className="absolute top-3 right-3 size-5 text-brand" aria-hidden="true" />
              )}
            </button>
          </MotionItem>
        );
      })}
    </MotionGroup>
  );
}
