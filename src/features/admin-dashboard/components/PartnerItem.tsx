import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';
import { Badge } from '@/shared/components/ui/Badge';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { kosDetailPath } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import type { PartnerApplication, PartnerStatus } from '@/features/admin-dashboard/types/admin-dashboard.type';
import { MotionItem } from '@/shared/components/motion/MotionItem';

const STATUS_PILL: Record<PartnerStatus, { label: string; className: string }> = {
  menunggu: { label: 'Menunggu Verifikasi', className: 'bg-aqua text-on-aqua' },
  revisi: { label: 'Ditolak / Perlu Revisi', className: 'bg-danger-soft text-danger-ink' },
  terverifikasi: { label: 'Terverifikasi', className: 'bg-mint text-on-mint' },
};

const btn = 'rounded-lg px-3 py-2 text-xs leading-4 font-semibold transition disabled:opacity-50';

interface PartnerItemProps {
  p: PartnerApplication;
  index: number;
  busy: boolean;
  onReject: () => void;
  onApprove: () => void;
}

export function PartnerItem({ p, index, busy, onReject, onApprove }: PartnerItemProps) {
  const pill = STATUS_PILL[p.status];
  return (
    <MotionItem as="li" index={index} className="flex flex-col gap-4 rounded-xl bg-surface-low p-4 md:flex-row md:items-center">
      <div className="flex min-w-0 flex-1 gap-4">
        <SafeImage
          src={p.photo}
          alt={p.name}
          className="size-20 shrink-0 rounded-lg object-cover"
          loading="lazy"
          fallback={
            <span className="flex size-20 shrink-0 items-center justify-center rounded-lg bg-surface-mid text-body">
              <Icon icon="material-symbols:imagesmode-outline" className="size-7" aria-hidden="true" />
            </span>
          }
        />
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="min-w-0 text-lg leading-6 font-bold break-words text-ink">{p.name}</h3>
            <span className={cn('rounded-full px-2 py-0.5 text-2xs font-semibold tracking-label', pill.className)}>{pill.label}</span>
          </div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-body">
            <span className="flex items-center gap-1">
              <Icon icon="material-symbols:category-outline" className="size-4" aria-hidden="true" />
              {p.owner}
            </span>
            <span aria-hidden="true">•</span>
            <span className="flex items-center gap-1">
              <Icon icon="material-symbols:location-on-outline" className="size-4" aria-hidden="true" />
              {p.location}
            </span>
            {' '}
            <span aria-hidden="true">•</span>
            {' '}
            <span className="font-medium text-ink">{p.rooms} Kamar</span>
          </p>
          <ul className="flex flex-wrap gap-2 pt-1">
            {p.documents.map((d) => (
              <li key={d.label}>
                <Badge tone={d.ok ? 'neutral' : 'alert'} shape="md" weight={d.ok ? 'medium' : 'semibold'} icon={d.ok ? 'material-symbols:check-circle-outline' : 'material-symbols:warning-outline'}>
                  {d.label}
                </Badge>
              </li>
            ))}
          </ul>
          {p.note && <p className="pt-1 text-2xs text-muted">Catatan admin: {p.note}</p>}
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <Link to={kosDetailPath(p.id)} className={cn(btn, 'bg-white text-brand hover:bg-surface-mid')}>
          Lihat Kos
        </Link>
        {p.status !== 'revisi' && (
          <button type="button" onClick={onReject} disabled={busy} className={cn(btn, 'bg-surface-high text-body hover:bg-surface-highest')}>
            {p.status === 'terverifikasi' ? 'Cabut Verifikasi' : 'Tolak / Revisi'}
          </button>
        )}
        {p.status !== 'terverifikasi' && (
          <button type="button" onClick={onApprove} disabled={busy} className={cn(btn, 'bg-brand text-white hover:brightness-110')}>
            {p.status === 'revisi' ? 'Verifikasi Ulang' : 'Verifikasi & Setujui'}
          </button>
        )}
      </div>
    </MotionItem>
  );
}
