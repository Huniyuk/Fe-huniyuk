import { Link, useParams } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { WelcomeBanner } from '@/shared/components/layout/WelcomeBanner';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { PATHS } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import { facilityIcon } from '@/shared/utils/facility-icon';
import { formatRupiah } from '@/shared/utils/format-currency';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { useRoomDetail } from '@/features/owner-rooms/hooks/useRooms';
import { ROOM_STATUS } from '@/features/owner-rooms/components/room-status';
import { RoomTicketCard } from '@/features/owner-rooms/components/RoomTicketCard';
import { RoomTenantPanel } from '@/features/owner-rooms/components/RoomTenantPanel';

export function RoomDetailView() {
  const { roomId = '' } = useParams();
  const { data: room, isPending, error } = useRoomDetail(roomId);

  if (isPending || error || !room) {
    return (
      <AppShell>
        <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
          {isPending ? (
            <div role="status" aria-label="Memuat detail kamar" className="h-96 animate-pulse rounded-2xl bg-white" />
          ) : (
            <p className="rounded-2xl bg-white p-10 text-center text-sm text-danger">{getErrorMessage(error)}</p>
          )}
        </div>
      </AppShell>
    );
  }

  const s = ROOM_STATUS[room.status];
  const specs = [
    { label: 'Ukuran Kamar', value: room.size },
    { label: 'Kapasitas', value: `${room.capacity} orang` },
    { label: 'Lantai', value: room.floor },
    { label: 'Unit Tersedia', value: `${room.unitsLeft} dari ${room.units}` },
  ];

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-3">
          <Breadcrumb items={[{ label: 'Dashboard Owner', to: PATHS.owner }, { label: 'Total kamar', to: PATHS.ownerRooms }, { label: `Detail ${room.name}` }]} />
          <WelcomeBanner
            actionsStack
            eyebrow={
              <Link
                to={PATHS.ownerRooms}
                className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-body shadow-xs transition hover:text-brand"
              >
                <Icon icon="material-symbols:arrow-back" className="size-3.5" aria-hidden="true" />
                Kembali ke Daftar Kamar
              </Link>
            }
            title={room.name}
            description={[room.number && `No. ${room.number}`, room.type, room.kosName, room.address].filter(Boolean).join(' • ')}
            meta={<p className="text-xs font-bold text-mint-bright sm:text-sm">Tarif Sewa: {formatRupiah(room.price)} / bulan</p>}
            actions={
              <>
                <span className={cn('rounded-full px-3 py-1 text-xs font-semibold shadow-xs', s.className)}>{s.label}</span>
                {room.tickets.length > 0 && (
                  <span className="rounded-full bg-danger-soft px-3 py-1 text-xs font-bold text-danger-ink shadow-xs">
                    {room.tickets.length} Tiket Perbaikan
                  </span>
                )}
              </>
            }
          />
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="flex flex-col gap-6">
            <section aria-labelledby="gallery-title" className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-xs">
              <h2 id="gallery-title" className="font-bold text-ink">
                Galeri Foto Kamar
              </h2>
              {room.photos.length ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {room.photos.map((url, i) => (
                    <div key={url} className={cn('overflow-hidden rounded-xl bg-surface-mid', i === 0 && 'col-span-2 sm:row-span-2')}>
                      <SafeImage src={url} alt={`${room.name} – foto ${i + 1}`} loading="lazy" className="aspect-4/3 size-full object-cover" />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl bg-surface-low p-6 text-center text-sm text-muted">Belum ada foto kamar.</p>
              )}
            </section>

            {room.tickets.map((t) => (
              <RoomTicketCard key={t.id} ticket={t} />
            ))}

            <section aria-labelledby="spec-title" className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs">
              <h2 id="spec-title" className="font-bold text-ink">
                Spesifikasi & Fasilitas Kamar
              </h2>
              <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {specs.map((sp) => (
                  <div key={sp.label} className="rounded-xl bg-surface-low p-3">
                    <dt className="text-2xs text-muted">{sp.label}</dt>
                    <dd className={cn('text-sm font-bold', sp.value ? 'text-ink' : 'text-muted')}>{sp.value ?? 'Belum diisi'}</dd>
                  </div>
                ))}
              </dl>
              {room.description && <p className="text-sm text-body">{room.description}</p>}
              {room.facilities.length ? (
                <ul className="flex flex-wrap gap-2">
                  {room.facilities.map((f) => (
                    <li key={f} className="inline-flex items-center gap-1.5 rounded-lg bg-surface-low px-2.5 py-1.5 text-xs font-semibold text-ink">
                      <Icon icon={facilityIcon(f)} className="size-4 text-brand" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-muted">Fasilitas kamar belum diisi.</p>
              )}
            </section>
          </div>
          <div className="flex flex-col gap-6 lg:sticky lg:top-24">
            <RoomTenantPanel room={room} />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
