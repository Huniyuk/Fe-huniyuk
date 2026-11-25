import { Link, useParams } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { PATHS } from '@/shared/config/paths';
import { formatRupiah } from '@/shared/utils/format-currency';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { useRoomDetail } from '@/features/owner-rooms/hooks/useRooms';
import { RoomTicketCard } from '@/features/owner-rooms/components/RoomTicketCard';
import { RoomTenantPanel } from '@/features/owner-rooms/components/RoomTenantPanel';

export function RoomDetailView() {
  const { roomId = '' } = useParams();
  const { data: room, isPending, error } = useRoomDetail(roomId);

  if (isPending || error || !room) {
    return (
      <AppShell>
        <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
          {isPending ? <div role="status" aria-label="Memuat detail kamar" className="h-96 animate-pulse rounded-2xl bg-white" /> : <p className="rounded-2xl bg-white p-10 text-center text-sm text-danger">{getErrorMessage(error)}</p>}
        </div>
      </AppShell>
    );
  }

  const specs = [
    { label: 'Luas Kamar', value: `${room.size} m²` },
    { label: 'Kapasitas', value: room.capacity },
    { label: 'Lantai & Gedung', value: `Lantai ${room.floor} • ${room.building}` },
    { label: 'Kondisi Fisik', value: room.condition },
  ];

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Breadcrumb items={[{ label: 'Dashboard Owner', to: PATHS.owner }, { label: 'Total kamar', to: PATHS.ownerRooms }, { label: `Detail ${room.name}` }]} />
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-xs sm:p-6">
          <Link to={PATHS.ownerRooms} className="flex items-center gap-1 self-start text-xs font-semibold text-brand hover:underline">
            <Icon icon="material-symbols:arrow-back" className="size-4" aria-hidden="true" />
            Kembali ke Daftar Kamar
          </Link>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold text-ink">{room.name}</h1>
              <p className="text-xs text-body">
                ID Unit: {room.unitCode} • {room.address}
              </p>
              <p className="mt-1 text-sm font-semibold text-brand">Tarif Sewa: {formatRupiah(room.price)} / bulan</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {room.ticket && <span className="rounded-full bg-danger-soft px-3 py-1 text-xs font-semibold text-danger-ink">1 Tiket Perbaikan</span>}
              <span className="rounded-full bg-mint-bright/60 px-3 py-1 text-xs font-semibold text-on-mint">{room.tenant ? 'Terisi Aktif' : 'Siap Huni'}</span>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="flex flex-col gap-6">
            <section aria-labelledby="gallery-title" className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-xs">
              <h2 id="gallery-title" className="font-bold text-ink">
                Galeri Fisik Kamar
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {room.photos.map((p, i) => (
                  <figure key={p.label} className={i === 0 ? 'col-span-2 sm:row-span-2' : undefined}>
                    <img src={p.url} alt={`${room.name} – ${p.label}`} loading="lazy" className="aspect-4/3 size-full rounded-xl object-cover" />
                    <figcaption className="mt-1 text-2xs font-semibold text-body">{p.label}</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            {room.ticket && <RoomTicketCard ticket={room.ticket} tenant={room.tenant?.name ?? null} />}

            <section aria-labelledby="spec-title" className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs">
              <h2 id="spec-title" className="font-bold text-ink">
                Spesifikasi Fisik & Fasilitas Kamar
              </h2>
              <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {specs.map((s) => (
                  <div key={s.label} className="rounded-xl bg-surface-low p-3">
                    <dt className="text-2xs text-muted">{s.label}</dt>
                    <dd className="text-sm font-bold text-ink">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-2xs font-bold tracking-label text-body">DAFTAR INVENTARIS LENGKAP</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {room.inventory.map((it) => (
                  <li key={it.name} className="flex gap-3 rounded-xl border border-line p-3">
                    <Icon icon={it.icon} className="size-6 shrink-0 text-brand" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-ink">{it.name}</p>
                      <p className="text-2xs text-body">{it.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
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
