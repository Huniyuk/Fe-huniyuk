import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';

const arrow = 'flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-body transition hover:border-brand disabled:opacity-40';

function pageList(page: number, last: number): number[] {
  const start = Math.max(1, Math.min(page - 1, last - 2));
  return Array.from({ length: Math.min(3, last) }, (_, i) => start + i);
}

export function RiwayatPagination({ page, lastPage, onPage }: { page: number; lastPage: number; onPage: (page: number) => void }) {
  const pages = pageList(page, lastPage);
  const showLastShortcut = lastPage > 3 && !pages.includes(lastPage);

  return (
    <nav aria-label="Halaman riwayat" className="flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row">
      <p className="text-xs text-muted">
        Menampilkan {page} dari {lastPage} halaman
      </p>
      <div className="flex items-center gap-1.5">
        <button type="button" aria-label="Halaman sebelumnya" disabled={page <= 1} onClick={() => onPage(page - 1)} className={arrow}>
          <Icon icon="material-symbols:chevron-left" className="size-4.5" aria-hidden="true" />
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onPage(p)}
            className={cn(
              'size-9 rounded-lg text-xs font-semibold transition',
              p === page ? 'bg-mint-bright/50 text-brand-green' : 'border border-slate-200 bg-white text-body hover:border-brand',
            )}
          >
            {p}
          </button>
        ))}
        {showLastShortcut && (
          <>
            <span className="px-1 text-xs text-muted">...</span>
            <button
              type="button"
              onClick={() => onPage(lastPage)}
              className="size-9 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-body transition hover:border-brand"
            >
              {lastPage}
            </button>
          </>
        )}
        <button type="button" aria-label="Halaman berikutnya" disabled={page >= lastPage} onClick={() => onPage(page + 1)} className={arrow}>
          <Icon icon="material-symbols:chevron-right" className="size-4.5" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}