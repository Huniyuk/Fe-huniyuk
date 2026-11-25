import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { Card, CardHeader } from '@/shared/components/ui/Card';
import { Badge } from '@/shared/components/ui/Badge';
import { cn } from '@/shared/utils/cn';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { ActionButtons } from '@/features/owner-dashboard/components/ActionButtons';
import { ReportDialogs } from '@/features/owner-dashboard/components/laporan/ReportDialogs';
import type { ActionButton, Incident } from '@/features/owner-dashboard/types/owner-dashboard.type';
import type { ReportCardData, ReportDialog } from '@/features/owner-dashboard/types/owner-report.type';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

interface IncidentPanelProps {
  incidents: Incident[];
  reports: ReportCardData[];
  total: number;
  loading: boolean;
  error: unknown;
  onRetry: () => void;
  className?: string;
}

export function IncidentPanel({ incidents, reports, total, loading, error, onRetry, className }: IncidentPanelProps) {
  const [dialog, setDialog] = useState<ReportDialog>(null);
  const pending = incidents.filter((i) => !i.done).length;

  const handleAction = (incident: Incident, action: ActionButton) => {
    const report = reports.find((r) => r.id === incident.id);
    if (report && action.intent) setDialog({ kind: action.intent, report });
  };

  let body;
  if (loading) {
    body = (
      <div role="status" aria-label="Memuat laporan" className="flex flex-col gap-4">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-xl bg-surface-low" />
        ))}
      </div>
    );
  } else if (error) {
    body = (
      <div className="flex flex-col items-center gap-2 rounded-xl bg-surface-low p-6 text-center">
        <p className="text-sm font-semibold text-ink">Gagal memuat laporan</p>
        <p className="text-2xs text-muted">{getErrorMessage(error)}</p>
        <button type="button" onClick={onRetry} className="text-sm font-semibold text-brand hover:underline">
          Coba Lagi
        </button>
      </div>
    );
  } else if (incidents.length === 0) {
    body = <p className="rounded-xl bg-surface-low p-6 text-center text-sm text-muted">Tidak ada laporan kerusakan.</p>;
  } else {
    body = (
      <MotionGroup as="ul" className="flex flex-col gap-4">
        {incidents.map((i, idx) => (
          <MotionItem as="li" index={idx} key={i.id} className={cn('flex flex-col gap-3 rounded-xl bg-surface-low p-4', i.done && 'opacity-90')}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-full', i.iconClass)}>
                  <Icon icon={i.icon} className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-x-2">
                    <span className="text-sm font-bold tracking-button text-ink">{i.room}</span>
                    <span className="text-2xs font-medium tracking-label text-muted">• {i.tenant}</span>
                  </p>
                  <h3 className={cn('pt-0.5 text-sm', i.done ? 'text-body' : 'font-medium text-ink')}>“{i.title}”</h3>
                </div>
              </div>
              <span className="shrink-0 text-2xs font-medium tracking-label text-muted">{i.time}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-surface-mid pt-2">
              <Badge tone={i.status.tone} dot={i.status.dot} icon={i.status.icon} shape="pill" weight={i.done ? 'semibold' : 'bold'} wrap>
                {i.status.label}
              </Badge>
              {i.actions && <ActionButtons actions={i.actions} onAction={(a) => handleAction(i, a)} />}
              {i.footnote && <span className="text-2xs font-medium tracking-label text-muted">{i.footnote}</span>}
            </div>
          </MotionItem>
        ))}
      </MotionGroup>
    );
  }

  return (
    <Card
      id="laporan"
      aria-labelledby="laporan-title"
      className={cn('flex scroll-mt-24 flex-col gap-6 rounded-2xl p-5 shadow-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] sm:p-7', className)}
    >
      <CardHeader
        titleId="laporan-title"
        icon="material-symbols:build-circle-outline"
        tone="indigo"
        title="Laporan Kerusakan Terbaru"
        subtitle="Kelola perbaikan fasilitas dan teknisi"
        className="border-b border-surface-mid pb-1.5"
        action={
          <div className="flex items-center gap-3">
            <Badge tone="danger" shape="pill" weight="bold" className="py-0.5">
              {pending} Perlu Tindakan
            </Badge>
            <Link to={PATHS.ownerReports} className="text-2xs font-bold tracking-label text-brand hover:underline">
              Lihat Semua ({total})
            </Link>
          </div>
        }
      />

      {body}

      <ReportDialogs dialog={dialog} onClose={() => setDialog(null)} />
    </Card>
  );
}
