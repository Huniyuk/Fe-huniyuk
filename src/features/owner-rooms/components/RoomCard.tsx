import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import { roomDetailPath } from '@/shared/config/paths';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { ROOM_STATUS } from '@/features/owner-rooms/components/room-status';
import type { Room, RoomTenant } from '@/features/owner-rooms/types/room.type';

const SHORT_MONTH_YEAR = new Intl.DateTimeFormat('id-ID', { month: 'short', year: 'numeric' });

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return name.trim().slice(0, 2).toUpperCase() || 'PN';
}

function leaseText(tenant: RoomTenant): string {
  const end = tenant.leaseEnd ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(tenant.leaseEnd) ? `${tenant.leaseEnd}T00:00:00` : tenant.leaseEnd) : null;
  const formatted = end && !Number.isNaN(end.getTime()) ? `Hingga ${SHORT_MONTH_YEAR.format(end)}` : 'Aktif';
  return tenant.months ? `${formatted} (${tenant.months} Bln)` : formatted;
}

export function RoomCard({ room }: { room: Room }) {
  const s = ROOM_STATUS[room.status];
  const hasTickets = room.tickets.length > 0;
  const meta = [room.floor && `Lantai ${room.floor}`, room.kosName, room.size, room.type].filter(Boolean).join(' • ');
  const unitBadge = room.number ? `Unit #${room.number.replace(/^#/, '')}` : `${room.unitsLeft}/${room.units} Unit`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-xs transition hover:shadow-md">
      <div className="relative h-52 w-full overflow-hidden bg-surface-mid">
        <SafeImage
          src={room.photo}
          alt={room.name}
          className="size-full object-cover"
          fallback={
            <div className="flex size-full items-center justify-center text-muted">
              <Icon icon="material-symbols:bed-outline" className="size-12" aria-hidden="true" />
            </div>
          }
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10"
        />

        <span className={cn('absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold shadow-xs', s.className)}>
          <span aria-hidden="true" className={cn('size-2 rounded-full', s.dot)} />
          {s.label}
        </span>

        {hasTickets && (
          <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-danger-soft px-2.5 py-1 text-xs font-bold text-danger-ink shadow-xs">
            <Icon icon="material-symbols:handyman-outline" className="size-3.5" aria-hidden="true" />
            {room.tickets.length} Tiket
          </span>
        )}

        <span className="absolute bottom-3.5 left-3.5 rounded-lg bg-white/90 px-3 py-1 text-xs font-extrabold tracking-wide text-ink shadow-xs backdrop-blur-md">
          {unitBadge}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3.5 p-5">
        <div className="flex flex-col gap-1">
          <span className="inline-flex w-fit items-center gap-1 rounded-md bg-surface-low px-2 py-0.5 text-[11px] font-semibold text-brand">
            <Icon icon="material-symbols:apartment" className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{room.kosName}</span>
          </span>
          <h3 className="line-clamp-1 text-lg font-bold text-ink">{room.name}</h3>
          <p className="line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm">{meta}</p>
        </div>

        {room.tickets[0] && (
          <div className="flex items-center gap-2 rounded-xl bg-danger-soft px-3.5 py-2.5 text-xs font-semibold text-danger-ink">
            <Icon icon="material-symbols:warning-outline-rounded" className="size-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {room.tickets.length} Tiket: {room.tickets[0].title}
            </span>
          </div>
        )}

        {room.tenant ? (
          <div className="flex flex-col gap-2 rounded-xl bg-surface-low p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                    hasTickets ? 'bg-mint-bright text-on-mint-bright' : 'bg-aqua text-[#00201d]',
                  )}
                >
                  {initialsOf(room.tenant.name)}
                </span>
                <span className="truncate text-xs font-bold text-ink sm:text-sm">{room.tenant.name}</span>
              </div>
              <span
                className={cn(
                  'shrink-0 rounded-full px-2.5 py-0.5 text-2xs font-semibold',
                  room.tenant.paid ? 'bg-mint-bright text-on-mint-bright' : 'bg-danger-soft text-danger-ink',
                )}
              >
                {room.tenant.paymentLabel}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 pt-0.5 text-xs">
              <span className="font-medium text-muted">Masa Sewa:</span>
              <span className="truncate font-medium text-body">{leaseText(room.tenant)}</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2 rounded-xl bg-surface-low p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-aqua text-brand">
                  <Icon icon="material-symbols:meeting-room-outline" className="size-4" />
                </span>
                <span className="truncate text-xs font-bold text-ink">
                  {room.unitsLeft} dari {room.units} unit tersedia
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-aqua/70 px-2.5 py-0.5 text-2xs font-semibold text-[#00201d]">
                {room.unitsLeft > 0 ? 'Siap Huni' : 'Penuh'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 pt-0.5 text-xs">
              <span className="font-medium text-muted">Kapasitas:</span>
              <span className="truncate font-medium text-body">
                Maks. {room.capacity} orang{room.facilities.length > 0 ? ` • ${room.facilities.slice(0, 2).join(', ')}` : ''}
              </span>
            </div>
          </div>
        )}

        <div className="mt-auto flex items-baseline justify-between gap-3 pt-1">
          <span className="text-xs font-medium text-muted">Tarif Kamar</span>
          <p className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold text-brand">{formatRupiah(room.price)}</span>
            <span className="text-xs font-medium text-muted">/bln</span>
          </p>
        </div>

        <Link
          to={roomDetailPath(room.id)}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-surface-low py-3 text-xs font-bold text-brand transition hover:bg-surface-mid sm:text-sm"
        >
          Lihat Detail Kamar
          <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
