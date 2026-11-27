import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import { formatDateLong } from '@/shared/utils/date';
import type { RoomDetail } from '@/features/owner-rooms/types/room.type';

export function RoomTenantPanel({ room }: { room: RoomDetail }) {
  if (room.tenants.length === 0) {
    return (
      <section className="flex flex-col items-center gap-2 rounded-2xl bg-white p-6 text-center shadow-xs">
        <Icon icon="material-symbols:meeting-room-outline" className="size-10 text-brand" aria-hidden="true" />
        <p className="font-semibold text-ink">Belum ada penghuni aktif</p>
        <p className="text-xs text-body">Penghuni muncul di sini setelah reservasi untuk kamar ini Anda setujui.</p>
        <Link to={PATHS.ownerReservations} className="mt-1 text-xs font-semibold text-brand hover:underline">
          Lihat Reservasi Masuk
        </Link>
      </section>
    );
  }

  return (
    <section aria-labelledby="tenant-title" className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs">
      <h2 id="tenant-title" className="font-bold text-ink">
        Penghuni Aktif ({room.tenants.length})
      </h2>
      <ul className="flex flex-col gap-3">
        {room.tenants.map((t) => (
          <li key={`${t.name}-${t.leaseStart}`} className="flex flex-col gap-2 rounded-xl bg-surface-low p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-semibold text-ink">{t.name}</p>
              <span className={cn('rounded-full px-2 py-0.5 text-2xs font-bold', t.paid ? 'bg-mint-bright/60 text-on-mint' : 'bg-danger-soft text-danger-ink')}>
                {t.paymentLabel}
              </span>
            </div>
            <p className="text-2xs text-body">
              {formatDateLong(t.leaseStart)} – {formatDateLong(t.leaseEnd)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
