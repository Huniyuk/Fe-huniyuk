import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { Card, CardHeader } from '@/shared/components/ui/Card';
import { Badge } from '@/shared/components/ui/Badge';
import { cn } from '@/shared/utils/cn';
import { ActionButtons } from '@/features/owner-dashboard/components/ActionButtons';
import type { Movement } from '@/features/owner-dashboard/types/owner-dashboard.type';

export function MovementPanel({ movements, loading, className }: { movements: Movement[]; loading?: boolean; className?: string }) {
  return (
    <Card
      id="operasional"
      aria-labelledby="operasional-title"
      className={cn('flex scroll-mt-24 flex-col gap-6 rounded-2xl p-5 shadow-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] sm:p-7', className)}
    >
      <CardHeader
        titleId="operasional-title"
        icon="material-symbols:published-with-changes"
        tone="indigo"
        title="Aktivitas Check-in / Check-out"
        subtitle="Pergerakan hunian dan serah terima kunci"
        className="border-b border-surface-mid pb-1.5"
        action={
          <div className="flex items-center gap-3">
            <Link to={PATHS.ownerCheckin} className="text-2xs font-bold tracking-label text-brand hover:underline">
              Lihat Jadwal lengkap
            </Link>
          </div>
        }
      />

      {loading ? (
        <div role="status" aria-label="Memuat jadwal" className="h-40 animate-pulse rounded-xl bg-surface-low" />
      ) : movements.length === 0 ? (
        <p className="rounded-xl bg-surface-low p-6 text-center text-sm text-muted">Belum ada pengajuan sewa atau jadwal check-out.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {movements.map((m) => (
            <li key={m.id} className={cn('flex flex-col gap-3 rounded-xl bg-surface-low p-4', m.done && 'opacity-90')}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <Badge tone={m.tag.tone} icon={m.tag.icon} shape="pill" weight="bold" className="py-0.5">
                  {m.tag.label}
                </Badge>
                <span className={cn('text-2xs tracking-label', m.timeEmphasis ? 'font-bold text-brand-green' : 'font-medium text-muted')}>
                  {m.time}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold tracking-button text-ink">{m.name}</h3>
                  <p className="text-sm text-body">{m.room}</p>
                </div>
                {m.chip && (
                  <Badge tone={m.chip.tone} icon={m.chip.icon} shape="lg">
                    {m.chip.label}
                  </Badge>
                )}
                {m.note && <span className="text-2xs font-semibold tracking-label text-brand">{m.note}</span>}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-surface-mid pt-2">
                {m.footerNote && (
                  <span className="flex items-center gap-1 text-2xs font-medium tracking-label text-muted">
                    <Icon icon={m.footerNote.icon} className="size-3.5" aria-hidden="true" />
                    {m.footerNote.label}
                  </span>
                )}
                {m.actions && <ActionButtons actions={m.actions} />}
                {m.status && <span className="text-2xs font-bold tracking-label text-muted">{m.status}</span>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
