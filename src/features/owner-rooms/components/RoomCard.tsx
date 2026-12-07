import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import { roomDetailPath } from '@/shared/config/paths';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import type { Room } from '@/features/owner-rooms/types/room.type';

const STATUS_BADGE = {
  tersedia: { label: 'Kosong', dot: 'bg-brand', className: 'bg-aqua/90 text-on-aqua' },
  terisi: { label: 'Terisi', dot: 'bg-on-mint', className: 'bg-mint-bright/95 text-on-mint' },
  maintenance: { label: 'Perbaikan', dot: 'bg-amber-700', className: 'bg-amber-100/95 text-amber-900' },
} as const;

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

function formatLeaseEnd(start: string | null, end: string | null) {
  if (!end) return 'Belum ditentukan';
  const endDate = new Date(end);
  if (Number.isNaN(endDate.getTime())) return end;
  const label = endDate.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' });
  if (!start) return `Hingga ${label}`;
  const startDate = new Date(start);
  if (Number.isNaN(startDate.getTime())) return `Hingga ${label}`;
  const months = Math.max(1, (endDate.getFullYear() - startDate.getFullYear()) * 12 + (endDate.getMonth() - startDate.getMonth()));
  return `Hingga ${label} (${months} Bln)`;
}

export function RoomCard({ room }: { room: Room }) {
  const s = STATUS_BADGE[room.status];
  const tenant = room.tenants[0];
  const title = room.number ? `Kamar ${room.number} - ${room.name}` : room.name;
  const meta = [
    room.floor && `Lantai ${room.floor}`,
    room.kosName,
    room.size,
    room.type || room.facilities[0],
  ]
    .filter(Boolean)
    .join(' • ');

  return (
    <article className="flex h-full flex-col gap-3.5 rounded-2xl border border-surface-mid/70 bg-white p-4 shadow-xs transition hover:shadow-md">
      {/* Foto Kamar + Floating Badges */}
      <div className="relative h-44 overflow-hidden rounded-xl bg-surface-mid">
        <SafeImage
          src={room.photo}
          alt={title}
          className="size-full object-cover"
          fallback={
            <div className="flex size-full items-center justify-center text-muted">
              <Icon icon="material-symbols:bed-outline" className="size-11" aria-hidden="true" />
            </div>
          }
        />

        {/* Status Pill Top-Left */}
        <span className={cn('absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-2xs font-bold shadow-xs backdrop-blur-xs', s.className)}>
          <span className={cn('size-1.5 rounded-full', s.dot)} aria-hidden="true" />
          {s.label}
        </span>

        {/* Ticket Badge Top-Right */}
        {room.tickets.length > 0 && (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-danger-soft/95 px-2.5 py-1 text-2xs font-bold text-danger-ink shadow-xs">
            <Icon icon="material-symbols:warning-rounded" className="size-3.5" aria-hidden="true" />
            {room.tickets.length} Tiket
          </span>
        )}

        {/* Unit Tag Bottom-Left */}
        <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/95 px-3 py-1 text-2xs font-bold text-ink shadow-xs">
          Unit #{room.number ?? room.id.slice(-3)}
        </span>
      </div>

      {/* Judul & Spesifikasi Singkat */}
      <div className="flex flex-col gap-1">
        <h3 className="line-clamp-1 text-base font-extrabold text-ink">{title}</h3>
        <p className="line-clamp-2 text-xs leading-relaxed text-body">{meta}</p>
      </div>

      {/* Banner Peringatan Tiket Kerusakan */}
      {room.tickets[0] && (
        <div className="flex items-center gap-2 rounded-xl border border-danger-soft bg-danger-soft/60 px-3 py-2 text-xs font-semibold text-danger-ink">
          <Icon icon="material-symbols:warning-outline-rounded" className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {room.tickets.length} Tiket: {room.tickets[0].title}
          </span>
        </div>
      )}

      {/* Kotak Penghuni Aktif / Kosong */}
      {tenant ? (
        <div className="flex flex-col gap-2.5 rounded-xl bg-surface-low p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-aqua/70 text-2xs font-extrabold text-on-aqua">
                {initials(tenant.name)}
              </span>
              <span className="truncate text-xs font-bold text-ink">{tenant.name}</span>
            </div>
            <span
              className={cn(
                'shrink-0 rounded-full px-2.5 py-0.5 text-2xs font-bold',
                tenant.paid ? 'bg-mint-bright/70 text-on-mint' : 'bg-danger-soft text-danger-ink',
              )}
            >
              {tenant.paymentLabel}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-surface-mid/70 pt-2 text-2xs">
            <span className="text-muted">Masa Sewa:</span>
            <span className="font-semibold text-ink">{formatLeaseEnd(tenant.leaseStart, tenant.leaseEnd)}</span>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-xl bg-surface-low p-3 text-xs">
          <span className="font-medium text-muted">Status Hunian</span>
          <span className="font-bold text-brand">
            {room.unitsLeft > 0 ? `Siap Huni (${room.unitsLeft}/${room.units} Unit)` : 'Belum ada penghuni aktif'}
          </span>
        </div>
      )}

      {/* Tarif Kamar + Tombol Full Width */}
      <div className="mt-auto flex flex-col gap-3 pt-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-2xs font-medium text-muted">Tarif Kamar</span>
          <p className="text-right">
            <span className="text-base font-extrabold text-brand">{formatRupiah(room.price)}</span>
            <span className="text-xs text-muted"> /bln</span>
          </p>
        </div>
        <Link
          to={roomDetailPath(room.id)}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-surface-low py-2.5 text-xs font-bold text-brand transition hover:bg-brand hover:text-white"
        >
          Lihat Detail Kamar
          <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}