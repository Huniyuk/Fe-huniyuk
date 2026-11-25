import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';

function pageList(page: number, last: number): (number | 'gap')[] {
  if (last <= 7) return Array.from({ length: last }, (_, i) => i + 1);
  const set = new Set([1, last, page - 1, page, page + 1].filter((p) => p >= 1 && p <= last));
  const sorted = [...set].sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push('gap');
    out.push(p);
  });
  return out;
}

const box = 'flex size-10 items-center justify-center rounded-lg border text-sm font-semibold transition';

interface PaginationProps {
  page: number;
  lastPage: number;
  onChange: (page: number) => void;
  label?: string;
  className?: string;
}

export function Pagination({ page, lastPage, onChange, label = 'Navigasi halaman', className }: PaginationProps) {
  if (lastPage <= 1) return null;
  return (
    <nav aria-label={label} className={cn('flex flex-wrap items-center gap-2 print:hidden', className)}>
      <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Halaman sebelumnya" className={cn(box, 'border-slate-200 bg-white text-ink disabled:opacity-40')}>
        <Icon icon="material-symbols:chevron-left" className="size-5" aria-hidden="true" />
      </button>
      {pageList(page, lastPage).map((p, i) =>
        p === 'gap' ? (
          <span key={`gap-${i}`} className="w-6 text-center text-sm text-muted">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
            className={cn(box, p === page ? 'border-brand bg-aqua/60 text-brand' : 'border-slate-200 bg-white text-ink hover:bg-surface-low')}
          >
            {p}
          </button>
        ),
      )}
      <button type="button" disabled={page >= lastPage} onClick={() => onChange(page + 1)} aria-label="Halaman berikutnya" className={cn(box, 'border-slate-200 bg-white text-ink disabled:opacity-40')}>
        <Icon icon="material-symbols:chevron-right" className="size-5" aria-hidden="true" />
      </button>
    </nav>
  );
}
