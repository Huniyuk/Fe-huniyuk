import { Icon } from '@iconify/react';
import type { ReportCardData } from '@/features/owner-dashboard/types/owner-report.type';

export const fieldLabel = 'text-2xs font-bold tracking-label text-body';
export const fieldBox =
  'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-subtle focus:border-brand focus:ring-2 focus:ring-brand/20 aria-invalid:border-danger';
export const fieldError = 'text-2xs font-medium text-danger';

export function ReportSubject({ r }: { r: ReportCardData }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-surface-low/60 p-4">
      <span className="flex h-10 min-w-10 shrink-0 items-center justify-center rounded-lg border border-mint-bright bg-white px-1.5 text-sm font-bold text-brand">
        {r.room || <Icon icon="material-symbols:apartment" className="size-5" aria-hidden="true" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-x-2 text-sm">
          <span className="text-xs font-semibold text-ink">{r.roomLabel}</span>
          <span className="text-xs font-semibold text-ink">• {r.tenant}</span>
        </p>
        <p className="mt-0.5 text-xs text-body">
          <span className="text-muted">Masalah:</span> {r.title}
        </p>
      </div>
      {r.priorityHigh && (
        <span className="shrink-0 self-start rounded-full border border-danger/30 bg-danger-soft/60 px-2.5 py-0.5 text-2xs font-medium text-danger-ink">{r.priorityLabel}</span>
      )}
    </div>
  );
}
