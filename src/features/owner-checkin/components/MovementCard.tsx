import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import type { MovementRequest } from '@/features/owner-checkin/types/checkin.type';
import { waLink } from '@/shared/utils/whatsapp';

const STATE = {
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
  return (
    <article className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={cn('flex items-center gap-1.5 rounded-full px-2.5 py-1 text-2xs font-semibold', isIn ? 'bg-aqua/60 text-on-aqua' : 'bg-danger-soft text-danger-ink')}>
          <Icon icon={isIn ? 'material-symbols:login' : 'material-symbols:logout'} className="size-3.5" aria-hidden="true" />
          {m.schedule}
        </span>
        {m.state === 'menunggu' ? (
          <span className="text-2xs font-semibold text-brand-green">{m.readiness}</span>
        ) : (
          <span className={cn('rounded-full px-2.5 py-0.5 text-2xs font-semibold', STATE[m.state].className)}>{STATE[m.state].label}</span>
        )}
      </div>

      <div>
        <p className="flex flex-wrap items-center gap-2">
          <span className="text-lg font-bold text-ink">{m.tenant}</span>
          <span className="rounded-full bg-surface-high px-2 py-0.5 text-2xs font-semibold text-brand">{m.gender}</span>
        </p>
        <p className="text-xs text-body">
          Kamar {m.room} • Lantai {m.floor} • {m.roomType}
        </p>
        <p className="text-2xs text-muted">{m.contract}</p>
      </div>

      <ul className="grid gap-2 sm:grid-cols-2">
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

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-surface-mid pt-3">
        <a href={waLink(m.phone)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs font-semibold text-brand-green hover:underline">
          <Icon icon="ic:baseline-whatsapp" className="size-4" aria-hidden="true" />
          WhatsApp
        </a>
        {m.state === 'menunggu' && (
          <div className="flex gap-2">
            <button type="button" disabled={busy} onClick={onReject} className="rounded-lg bg-danger-soft px-3.5 py-2 text-xs font-semibold text-danger-ink hover:brightness-95 disabled:opacity-50">
              Tolak
            </button>
            <button type="button" disabled={busy} onClick={onApprove} className="rounded-lg bg-brand px-3.5 py-2 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-50">
              {isIn ? 'Terima & Setujui Check-in' : 'Setujui Check-out & Deposit'}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
