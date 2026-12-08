import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { waLink } from '@/shared/utils/whatsapp';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { initialsOf } from '@/shared/utils/initials';
import type { PaymentBadgeVariant, ReservationItem } from '@/features/owner-reservations/types/reservations.type';

const PAYMENT_BADGE_STYLE: Record<PaymentBadgeVariant, string> = {
  booking: 'bg-amber-50 text-amber-700 border border-amber-200',
  paid: 'bg-emerald-100/80 text-emerald-800 border border-emerald-200',
  va: 'bg-sky-50 text-sky-700 border border-sky-200',
};

const EXTRA_ICON_MAP = {
  mail: 'material-symbols:mail-outline',
  office: 'material-symbols:apartment',
  id: 'material-symbols:badge-outline',
} as const;

interface ReservationCardProps {
  item: ReservationItem;
  busy: boolean;
  onApprove: () => void;
  onReject: () => void;
  onDetail: () => void;
}

export function ReservationCard({ item, busy, onApprove, onReject, onDetail }: ReservationCardProps) {
  const lock = { disabled: busy || !item.hasServerId, title: item.hasServerId ? undefined : 'ID reservasi belum tersedia dari server' };
  return (
    <article
      className={cn(
        'flex flex-col gap-4 rounded-2xl border bg-white p-5 transition sm:p-6',
        item.isUrgent
          ? 'border-red-300 bg-red-50/15 shadow-xs'
          : 'border-slate-200/80 shadow-2xs hover:border-slate-300',
      )}
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div className="flex items-start gap-3.5">
          <div className="relative shrink-0">
            <SafeImage
              src={item.avatarUrl}
              alt={item.tenantName}
              className="size-12 rounded-xl object-cover ring-1 ring-slate-200"
              fallback={
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand/10 text-sm font-bold text-brand ring-1 ring-slate-200">{initialsOf(item.tenantName)}</span>
              }
            />
            <span
              className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full bg-brand text-white ring-2 ring-white"
              title="Calon Penghuni"
            >
              <Icon icon="material-symbols:verified-user-rounded" className="size-3" aria-hidden="true" />
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-ink">{item.tenantName}</h3>
              <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-2xs font-medium text-body">
                {item.profileTag}
              </span>
              <span className={cn('rounded-md px-2.5 py-0.5 text-2xs font-semibold', PAYMENT_BADGE_STYLE[item.paymentVariant])}>
                {item.paymentBadge}
              </span>
            </div>

            {(item.submittedAt || item.phone) && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                {item.submittedAt && (
                  <span className="flex items-center gap-1.5">
                    <Icon icon="material-symbols:schedule-outline" className="size-3.5 text-slate-400" aria-hidden="true" />
                    {item.submittedAt}
                  </span>
                )}
                {item.phone && (
                  <span className="flex items-center gap-1.5">
                    <Icon icon="material-symbols:call-outline" className="size-3.5 text-slate-400" aria-hidden="true" />
                    {item.phone}
                  </span>
                )}
              </div>
            )}

            {item.extraMetaText && item.extraMetaIcon && (
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <Icon icon={EXTRA_ICON_MAP[item.extraMetaIcon]} className="size-3.5 text-slate-400" aria-hidden="true" />
                <span>{item.extraMetaText}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col items-start gap-1.5 lg:items-end">
          <span
            className={cn(
              'text-[10px] font-bold tracking-wider uppercase',
              item.isUrgent ? 'text-red-600' : 'text-slate-400',
            )}
          >
            {item.isUrgent ? 'ESTIMASI CHECK-IN SEGERA' : 'JADWAL CHECK-IN'}
          </span>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold',
              item.isUrgent
                ? 'border-red-200 bg-red-50 text-red-600'
                : 'border-emerald-200 bg-emerald-50/80 text-emerald-700',
            )}
          >
            <Icon
              icon={item.isUrgent ? 'material-symbols:error-rounded' : 'material-symbols:calendar-today-outline'}
              className="size-3.5 shrink-0"
              aria-hidden="true"
            />
            {item.checkinSchedule}
          </span>
        </div>
      </div>

      <dl className="grid gap-4 rounded-xl border border-slate-100 bg-surface-low/60 p-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: 'Properti / Kost', value: item.roomName, sub: item.roomType },
          { label: 'Durasi Sewa', value: item.durationLabel, sub: item.durationPeriod },
          { label: 'Total Harga Sewa', value: item.totalPriceLabel, sub: 'Estimasi total tagihan', accent: true },
        ].map((c) => (
          <div key={c.label} className="flex flex-col gap-0.5">
            <dt className="text-2xs font-medium text-muted">{c.label}</dt>
            <dd className={cn('text-sm font-bold', c.accent ? 'text-brand' : 'text-ink')}>{c.value}</dd>
            {c.sub && c.sub !== c.value && <dd className="text-xs text-muted">{c.sub}</dd>}
          </div>
        ))}
      </dl>

      {item.note && (
        <div className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs text-body">
          <Icon icon="material-symbols:chat-bubble-outline" className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-ink">Catatan Calon:</strong> &ldquo;{item.note}&rdquo;
          </p>
        </div>
      )}

      {item.state === 'ditolak' && item.rejectionReason && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200/80 bg-red-50/60 px-3.5 py-2.5 text-xs text-red-700">
          <Icon icon="material-symbols:info-outline" className="mt-0.5 size-4 shrink-0 text-red-600" aria-hidden="true" />
          <p>
            <strong className="font-semibold">Alasan Penolakan:</strong> {item.rejectionReason}
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onDetail}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink transition hover:bg-slate-50"
          >
            <Icon icon="material-symbols:visibility-outline" className="size-4 text-brand" aria-hidden="true" />
            Lihat Detail
          </button>
          {item.phone && (
            <a
              href={waLink(item.phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink transition hover:bg-slate-50"
            >
              <Icon icon="ic:baseline-whatsapp" className="size-4 text-emerald-600" aria-hidden="true" />
              Chat WhatsApp
            </a>
          )}
        </div>

        {item.state === 'menunggu' ? (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              {...lock}
              onClick={onReject}
              className="rounded-lg border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Tolak Reservasi
            </button>
            <button
              type="button"
              {...lock}
              onClick={onApprove}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon icon="material-symbols:check-rounded" className="size-4" aria-hidden="true" />
              Terima &amp; Setujui
            </button>
          </div>
        ) : (
          <span
            className={cn(
              'rounded-full px-3 py-1 text-xs font-semibold',
              item.state === 'disetujui' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600',
            )}
          >
            {item.state === 'disetujui' ? 'Reservasi Disetujui' : 'Reservasi Ditolak'}
          </span>
        )}
      </div>
    </article>
  );
}