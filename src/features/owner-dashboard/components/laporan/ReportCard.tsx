import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { REPORT_STATUS } from '@/features/owner-dashboard/api/report.mapper';
import type { ReportCardData } from '@/features/owner-dashboard/types/owner-report.type';
import { waLink } from '@/shared/utils/whatsapp';
import { ReportPhotos } from '@/features/owner-dashboard/components/laporan/ReportPhotos';

const btn = 'flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition disabled:opacity-50';

interface ReportCardProps {
  r: ReportCardData;
  busy: boolean;
  onReject: () => void;
  onAssign: () => void;
  onComplete: () => void;
}

export function ReportCard({ r, busy, onReject, onAssign, onComplete }: ReportCardProps) {
  const status = REPORT_STATUS[r.status];

  return (
    <article className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-xs sm:p-5">
      <div className={cn('flex flex-wrap items-center justify-between gap-3 rounded-xl px-3 py-2.5 sm:px-4', status.header)}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 min-w-10 shrink-0 items-center justify-center rounded-lg bg-mint-bright px-1.5 text-base font-extrabold text-on-mint-bright">
            {r.room || <Icon icon="material-symbols:apartment" className="size-5" aria-hidden="true" />}
          </span>
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-x-2 text-sm">
              <span className="font-bold text-ink">{r.roomLabel}</span>
              <span className="text-xs text-body">• {r.tenant}</span>
            </p>
            <p className="flex flex-wrap items-center gap-x-2 text-2xs text-muted">
              <span className="flex items-center gap-1">
                <Icon icon={r.meta.icon} className="size-3" aria-hidden="true" />
                {r.meta.text}
              </span>
              {r.priorityHigh && r.status !== 'selesai' && <span className="rounded bg-danger-soft px-1.5 font-semibold text-danger-ink">{r.priorityLabel}</span>}
            </p>
          </div>
        </div>
        <span className={cn('flex items-center gap-1 rounded-full px-2.5 py-1 text-2xs font-semibold', status.pill)}>
          <Icon icon={status.icon} className={r.status === 'menunggu' ? 'size-2' : 'size-3.5'} aria-hidden="true" />
          {status.label}
        </span>
      </div>

      <div className="flex flex-col gap-1.5 px-1">
        <p className="flex items-center gap-1.5 text-2xs font-bold tracking-label text-brand-green">
          <Icon icon={r.categoryIcon} className="size-3.5" aria-hidden="true" />
          {r.categoryLabel}
        </p>
        <h3 className="text-lg leading-6 font-bold text-ink">{r.title}</h3>
        <p className="text-sm text-body">
          {r.status === 'dalam_proses' && r.note ? `Catatan Pengerjaan: “${r.note}”` : r.status === 'selesai' && r.note ? r.note : `“${r.description}”`}
        </p>
        {r.status === 'ditolak' && r.note && <p className="rounded-lg bg-surface-low px-3 py-2 text-xs text-body">Alasan penolakan: {r.note}</p>}
      </div>

      {r.status === 'dalam_proses' && r.technician && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface-low px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-brand-green text-xs font-bold text-white">
              {r.technician.split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('')}
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">{r.technician}</p>
              {r.schedule && <p className="text-2xs text-body">Jadwal: {r.schedule}</p>}
            </div>
          </div>
          {r.tenantPhone && (
            <a href={waLink(r.tenantPhone)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-2xs font-semibold text-brand shadow-xs">
              <Icon icon="material-symbols:call-outline" className="size-3.5" aria-hidden="true" />
              Hubungi Penghuni
            </a>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <ReportPhotos photos={r.photos} />
        <span className="text-2xs text-muted">ID Tiket: #{r.ticket}</span>
      </div>

      {(r.status === 'menunggu' || r.status === 'dalam_proses') && (
        <div className="flex flex-wrap justify-end gap-2 rounded-xl bg-surface-low/70 p-2.5">
          <button type="button" onClick={onReject} disabled={busy} className={cn(btn, r.status === 'menunggu' ? 'bg-danger-soft text-danger-ink hover:brightness-95' : 'bg-white text-body hover:bg-surface-mid')}>
            <Icon icon={r.status === 'menunggu' ? 'material-symbols:close' : 'material-symbols:cancel-outline'} className="size-4" aria-hidden="true" />
            {r.status === 'menunggu' ? 'Tolak Laporan' : 'Batalkan / Tolak'}
          </button>
          {r.status === 'menunggu' && (
            <button type="button" onClick={onAssign} disabled={busy} className={cn(btn, 'bg-aqua/70 text-on-aqua hover:brightness-95')}>
              <Icon icon="material-symbols:bolt-outline" className="size-4" aria-hidden="true" />
              Tugaskan Teknisi (On Progress)
            </button>
          )}
          <button type="button" onClick={onComplete} disabled={busy} className={cn(btn, 'bg-brand text-white hover:brightness-110')}>
            <Icon icon={r.status === 'menunggu' ? 'material-symbols:check' : 'material-symbols:check-circle-outline'} className="size-4" aria-hidden="true" />
            {r.status === 'menunggu' ? 'Tandai Selesai' : 'Selesaikan & Konfirmasi Selesai'}
          </button>
        </div>
      )}
    </article>
  );
}
