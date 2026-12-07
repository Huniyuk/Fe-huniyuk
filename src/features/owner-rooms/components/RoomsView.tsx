import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { Pagination } from '@/shared/components/ui/Pagination';
import { PATHS } from '@/shared/config/paths';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { useCreateRoom, useRooms } from '@/features/owner-rooms/hooks/useRooms';
import { RoomCard } from '@/features/owner-rooms/components/RoomCard';
import { RoomsToolbar } from '@/features/owner-rooms/components/RoomsToolbar';
import { RoomUnitDialog } from '@/features/owner-rooms/components/RoomUnitDialog';

export function RoomsView() {
  const r = useRooms();
  const create = useCreateRoom();
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    document.title = 'Katalog & Inventaris Kamar | HuniYuk';
  }, []);

  let body;
  if (r.query.isPending) {
    body = (
      <div role="status" aria-label="Memuat kamar" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-96 animate-pulse rounded-2xl bg-white" />
        ))}
      </div>
    );
  } else if (r.query.error) {
    body = <p className="rounded-2xl bg-white p-10 text-center text-sm text-danger">{getErrorMessage(r.query.error)}</p>;
  } else if (r.pageItems.length === 0) {
    body = (
      <p className="rounded-2xl bg-white p-10 text-center text-sm text-muted">
        {r.total === 0 ? 'Belum ada kamar. Klik "Tambah Kamar" untuk membuat kamar pertama di kos Anda.' : 'Tidak ada kamar yang cocok dengan filter ini.'}
      </p>
    );
  } else {
    body = (
      <MotionGroup className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {r.pageItems.map((room, i) => (
          <MotionItem key={room.id} index={i} hover>
            <RoomCard room={room} />
          </MotionItem>
        ))}
      </MotionGroup>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <Breadcrumb items={[{ label: 'Dashboard Owner', to: PATHS.owner }, { label: `Total Kamar (${r.totalUnits} Unit)` }]} />
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-extrabold text-ink sm:text-title">Katalog & Inventaris Kamar</h1>
              <span className="rounded-full bg-mint-bright/70 px-3 py-1 text-xs font-bold text-on-mint">
                {r.totalUnits} Total Unit
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-aqua/60 px-3 py-1 text-xs font-bold text-on-aqua">
                <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
                Gedung Aktif
              </span>
            </div>
            <p className="max-w-2xl text-sm text-body">
              Kelola status ketersediaan, pemeliharaan fisik, dan monitoring seluruh kamar kos secara terpusat.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to={PATHS.ownerPropertyCreate}
              className="flex items-center gap-2 rounded-xl border border-surface-mid bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-xs transition hover:bg-surface-low"
            >
              <Icon icon="material-symbols:domain-add-outline" className="size-5" aria-hidden="true" />
              Daftarkan Kos Baru
            </Link>
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:brightness-110"
            >
              <Icon icon="material-symbols:add" className="size-5" aria-hidden="true" />
              Tambah Kamar
            </button>
          </div>
        </div>

        <RoomsToolbar
          total={r.total}
          floors={r.floors}
          floorCount={r.floorCount}
          floor={r.floor}
          onFloor={r.setFloor}
          search={r.search}
          onSearch={r.setSearch}
          sort={r.sort}
          onSort={r.setSort}
          status={r.status}
          onStatus={r.setStatus}
          counts={r.statusCounts}
        />

        {body}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-surface-mid/70 bg-white px-5 py-3.5 shadow-xs">
          <p className="text-xs font-medium text-body">
            Menampilkan {r.page} dari {r.lastPage} halaman
          </p>
          <Pagination page={r.page} lastPage={r.lastPage} onChange={r.setPage} label="Halaman kamar" />
        </div>
      </div>

      {adding && (
        <RoomUnitDialog
          loading={create.isPending}
          onClose={() => setAdding(false)}
          onSubmit={(payload) =>
            create.mutate(payload, {
              onSuccess: (room) => {
                setAdding(false);
                toast.success(`${room.name} berhasil ditambahkan.`);
              },
              onError: (e) => toast.error(getErrorMessage(e)),
            })
          }
        />
      )}
    </AppShell>
  );
}