import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import type { MovementRequest } from '@/features/owner-checkin/types/checkin.type';

const STATE = {
  menunggu: { label: 'Menunggu Persetujuan', className: 'bg-amber-100 text-amber-800' },
  terjadwal: { label: 'Terjadwal', className: 'bg-aqua/60 text-on-aqua' },
  disetujui: { label: 'Disetujui', className: 'bg-mint-bright/60 text-on-mint' },
  ditolak: { label: 'Ditolak', className: 'bg-surface-high text-body' },
} as const;

interface MovementCardProps {
  m: MovementRequest;
  busy: boolean;
  onApprove: () => void;
  onReject: () => void;
}

export function MovementCard({ m, busy, onApprove, onReject }: MovementCardProps) {
  const isIn = m.kind === 'checkin';
  const roomLine = [m.room && `Kamar ${m.room}`, m.roomType, m.kosName].filter(Boolean).join(' • ');

  return (
    <article className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={cn('flex items-center gap-1.5 rounded-full px-2.5 py-1 text-2xs font-semibold', isIn ? 'bg-aqua/60 text-on-aqua' : 'bg-danger-soft text-danger-ink')}>
          <Icon icon={isIn ? 'material-symbols:login' : 'material-symbols:logout'} className="size-3.5" aria-hidden="true" />
          {m.schedule}
        </span>
        <span className={cn('rounded-full px-2.5 py-0.5 text-2xs font-semibold', STATE[m.state].className)}>{STATE[m.state].label}</span>
      </div>

      <div>
        <p className="text-lg font-bold text-ink">{m.tenant}</p>
        <p className="text-xs text-body">{roomLine}</p>
        <p className="text-2xs text-muted">{m.contract}</p>
      </div>

      <ul className="grid gap-2 sm:grid-cols-3">
        {m.checks.map((c) => (
          <li key={c.label} className={cn('flex items-start gap-2 rounded-xl p-3', c.ok ? 'bg-surface-low' : 'bg-danger-soft/50')}>
            <Icon icon={c.ok ? 'material-symbols:check-circle' : 'material-symbols:error-outline'} className={cn('mt-0.5 size-4 shrink-0', c.ok ? 'text-brand-green' : 'text-danger')} aria-hidden="true" />
            <div>
              <p className="text-2xs text-muted">{c.label}</p>
              <p className="text-xs font-semibold text-ink">{c.value}</p>
            </div>
          </li>
        ))}
      </ul>
      {m.note && <p className="text-xs text-body italic">{m.note}</p>}

      {m.state === 'menunggu' && (
        <div className="flex flex-wrap justify-end gap-2 border-t border-surface-mid pt-3">
          <button type="button" disabled={busy} onClick={onReject} className="rounded-lg bg-danger-soft px-3.5 py-2 text-xs font-semibold text-danger-ink hover:brightness-95 disabled:opacity-50">
            Tolak
          </button>
          <button type="button" disabled={busy} onClick={onApprove} className="rounded-lg bg-brand px-3.5 py-2 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-50">
            Terima &amp; Setujui Check-in
          </button>
        </div>
      )}
    </article>
  );
}
