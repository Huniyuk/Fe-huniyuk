import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';

const arrow = 'flex size-10 items-center justify-center rounded-lg border border-line text-body hover:border-brand disabled:opacity-40';

function pageList(page: number, last: number): number[] {
  const start = Math.max(1, Math.min(page - 2, last - 4));
  return Array.from({ length: Math.min(5, last) }, (_, i) => start + i);
}

export function RiwayatPagination({ page, lastPage, onPage }: { page: number; lastPage: number; onPage: (page: number) => void }) {
  return (
    <nav aria-label="Halaman riwayat" className="flex flex-col items-center justify-between gap-3 border-t border-slate-200/70 pt-4 sm:flex-row">
      <p className="text-2xs text-muted">
        Menampilkan halaman {page} dari {lastPage}
      </p>
      <div className="flex items-center gap-1.5">
        <button type="button" aria-label="Halaman sebelumnya" disabled={page <= 1} onClick={() => onPage(page - 1)} className={arrow}>
          <Icon icon="material-symbols:chevron-left" className="size-5" aria-hidden="true" />
        </button>
        {pageList(page, lastPage).map((p) => (
          <button
            key={p}
            type="button"
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onPage(p)}
            className={cn('size-10 rounded-lg text-sm font-semibold', p === page ? 'bg-brand text-white' : 'border border-line text-body hover:border-brand')}
          >
            {p}
          </button>
        ))}
        <button type="button" aria-label="Halaman berikutnya" disabled={page >= lastPage} onClick={() => onPage(page + 1)} className={arrow}>
          <Icon icon="material-symbols:chevron-right" className="size-5" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
