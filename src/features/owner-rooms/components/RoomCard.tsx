import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import { formatMonthYear } from '@/shared/utils/date';
import { roomDetailPath } from '@/shared/config/paths';
import type { Room } from '@/features/owner-rooms/types/room.type';

const STATUS = {
  terisi: { label: 'Terisi', className: 'bg-mint-bright/60 text-on-mint' },
  kosong: { label: 'Kosong / Siap Huni', className: 'bg-aqua/60 text-on-aqua' },
  perbaikan: { label: 'Terisi', className: 'bg-mint-bright/60 text-on-mint' },
} as const;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

const monthsLeft = (end: string | null) => {
  if (!end) return 0;
  const d = new Date(end);
  const now = new Date();
  return Math.max(0, (d.getFullYear() - now.getFullYear()) * 12 + d.getMonth() - now.getMonth());
};

export function RoomCard({ room }: { room: Room }) {
  const s = STATUS[room.status];
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center gap-2">
        <span className={cn('rounded-full px-2.5 py-0.5 text-2xs font-semibold', s.className)}>{s.label}</span>
        {room.ticket && <span className="rounded-full bg-danger-soft px-2.5 py-0.5 text-2xs font-semibold text-danger-ink">1 Tiket</span>}
        <span className="ml-auto text-2xs font-semibold text-muted">Unit #{room.number}</span>
      </div>
      <div>
        <h3 className="text-lg font-bold text-ink">{room.name}</h3>
        <p className="text-xs text-body">
          Lantai {room.floor} • {room.building} • {room.size} m² • {room.feature}
        </p>
      </div>
      {room.ticket && <p className="rounded-lg bg-danger-soft/50 px-3 py-2 text-xs font-medium text-danger-ink">⚠️ 1 Tiket: {room.ticket.title}</p>}
      {room.tenant ? (
        <div className="flex items-center gap-3 rounded-xl bg-surface-low p-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{initials(room.tenant.name)}</span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-ink">{room.tenant.name}</p>
            <p className="text-2xs text-body">
              Masa Sewa: Hingga {formatMonthYear(room.leaseEnd)} ({monthsLeft(room.leaseEnd)} Bln)
            </p>
          </div>
          <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-2xs font-semibold', room.tenant.paid ? 'bg-mint-bright/60 text-on-mint' : 'bg-danger-soft text-danger-ink')}>
            {room.tenant.paid ? 'Lunas Bulan Ini' : 'Belum Bayar'}
          </span>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-xl border border-dashed border-line p-3 text-xs text-body">
          <Icon icon="material-symbols:meeting-room-outline" className="size-5 text-brand" aria-hidden="true" />
          Siap dihuni • {room.facilities.join(', ')}
        </div>
      )}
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
