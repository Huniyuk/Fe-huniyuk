import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { adminKosDetailPath } from '@/shared/config/paths';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { CURATION_STATUS } from '@/features/admin-dashboard/api/curation.mapper';
import type { CurationRowData } from '@/features/admin-dashboard/types/admin-curation.type';

export function CurationStatusPill({ status, className }: { status: CurationRowData['status']; className?: string }) {
  const s = CURATION_STATUS[status];
  return (
    <span className={cn('inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-2xs font-semibold whitespace-nowrap', s.pill, className)}>
      <span className={cn('size-1.5 rounded-full', s.dot)} aria-hidden="true" />
      {s.label}
    </span>
  );
}

export function CurationChecks({ checks }: { checks: CurationRowData['checks'] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {checks.map((c) => (
        <li key={c.label} className={cn('rounded px-1.5 py-0.5 text-2xs font-medium', c.ok ? 'bg-mint-bright/50 text-on-mint' : 'bg-danger-soft text-danger-ink')}>
          {c.ok ? '✓' : '⚠'} {c.label}
        </li>
      ))}
    </ul>
  );
}

export function CurationRow({ r }: { r: CurationRowData; onReview?: () => void }) {
  return (
    <tr className="border-b border-surface-mid align-top last:border-0">
      <td className="py-4 pr-4 pl-4">
        <div className="flex gap-3">
          <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-surface-mid">
            <SafeImage
              src={r.photo}
              alt={r.name}
              className="size-full object-cover"
              fallback={<Icon icon="material-symbols:apartment" className="m-auto size-full p-4 text-subtle" aria-hidden="true" />}
            />
            {r.photo && (
              <span className="absolute right-1 bottom-1 inline-flex items-center gap-0.5 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                <Icon icon="material-symbols:photo-camera-outline" className="size-3" aria-hidden="true" />
                {r.rooms > 0 ? Math.min(r.rooms, 12) : 8}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <p className="font-bold text-ink">{r.name}</p>
            <span className="mt-1 inline-block rounded-full bg-mint-bright/50 px-2 py-0.5 text-2xs font-medium text-on-mint">
              {r.type} • {r.rooms} Kamar
            </span>
            <p className="mt-1 flex items-start gap-1 text-xs text-body">
              <Icon icon="material-symbols:location-on-outline" className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              {r.address}
            </p>
          </div>
        </div>
      </td>
      <td className="py-4 pr-4">
        <p className="font-semibold text-ink">{r.owner}</p>
        <p className="text-2xs text-muted">{r.ownerNote}</p>
      </td>
      <td className="py-4 pr-4">
        <CurationChecks checks={r.checks} />
      </td>
      <td className="py-4 pr-4">
        <CurationStatusPill status={r.status} />
      </td>
      <td className="py-4 pr-4 text-center">
        <Link
          to={adminKosDetailPath(r.id)}
          aria-label={`Tinjau detail ${r.name}`}
          className="inline-flex size-9 items-center justify-center rounded-lg bg-aqua/50 text-brand transition hover:bg-aqua"
        >
          <Icon icon="material-symbols:visibility-outline" className="size-5" aria-hidden="true" />
        </Link>
      </td>
    </tr>
  );
}