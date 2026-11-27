import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import { roomDetailPath } from '@/shared/config/paths';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { ROOM_STATUS } from '@/features/owner-rooms/components/room-status';
import type { Room } from '@/features/owner-rooms/types/room.type';

export function RoomCard({ room }: { room: Room }) {
  const s = ROOM_STATUS[room.status];
  const meta = [room.kosName, room.floor && `Lantai ${room.floor}`, room.size, room.type].filter(Boolean).join(' • ');

  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs">
      <div className="h-36 overflow-hidden rounded-xl bg-surface-mid">
        <SafeImage
          src={room.photo}
          alt={room.name}
          className="size-full object-cover"
          fallback={
            <div className="flex size-full items-center justify-center text-muted">
              <Icon icon="material-symbols:bed-outline" className="size-10" aria-hidden="true" />
            </div>
          }
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className={cn('rounded-full px-2.5 py-0.5 text-2xs font-semibold', s.className)}>{s.label}</span>
        {room.tickets.length > 0 && (
          <span className="rounded-full bg-danger-soft px-2.5 py-0.5 text-2xs font-semibold text-danger-ink">{room.tickets.length} Tiket</span>
        )}
        {room.number && <span className="ml-auto text-2xs font-semibold text-muted">No. {room.number}</span>}
      </div>
      <div>
        <h3 className="text-lg font-bold text-ink">{room.name}</h3>
        <p className="text-xs text-body">{meta}</p>
      </div>
      {room.tickets[0] && <p className="rounded-lg bg-danger-soft/50 px-3 py-2 text-xs font-medium text-danger-ink">Tiket aktif: {room.tickets[0].title}</p>}
      <div className="flex items-center gap-2 rounded-xl bg-surface-low p-3 text-xs text-body">
        <Icon icon="material-symbols:meeting-room-outline" className="size-5 shrink-0 text-brand" aria-hidden="true" />
        <span>
          <b className="text-ink">{room.unitsLeft}</b> dari {room.units} unit tersedia • Maks. {room.capacity} orang
          {room.facilities.length > 0 && ` • ${room.facilities.slice(0, 3).join(', ')}`}
        </span>
      </div>
      <div className="mt-auto flex items-end justify-between gap-3 border-t border-surface-mid pt-3">
        <p>
          <span className="block text-2xs text-muted">Tarif Kamar</span>
          <span className="font-bold text-ink">{formatRupiah(room.price)}</span>
          <span className="text-xs text-muted">/bln</span>
        </p>
        <Link to={roomDetailPath(room.id)} className="flex items-center gap-1 rounded-lg bg-surface-low px-3 py-2 text-xs font-semibold text-brand transition hover:bg-surface-mid">
          Lihat Detail Kamar
          <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
