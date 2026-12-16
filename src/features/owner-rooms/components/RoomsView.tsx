import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { WelcomeBanner, bannerActionClass } from '@/shared/components/layout/WelcomeBanner';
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

  let body;
  if (r.query.isPending) {
    body = (
      <div role="status" aria-label="Memuat kamar" className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-[460px] animate-pulse rounded-[20px] bg-white" />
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
      <MotionGroup className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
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
        <div className="flex flex-col gap-3">
          <Breadcrumb items={[{ label: 'Dashboard Owner', to: PATHS.owner }, { label: `Katalog Kamar (${r.total} Tipe • ${r.totalUnits} Unit)` }]} />
          <WelcomeBanner
            title="Katalog & Inventaris Kamar"
            titleBadge={
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-mint-bright px-2.5 py-0.5 text-[11px] font-bold text-on-mint-bright">
                  {r.total} Tipe • {r.totalUnits} Total Unit
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-aqua px-2.5 py-0.5 text-[11px] font-semibold text-[#00201D]">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                  Gedung Aktif
                </span>
              </div>
            }
            description="Kelola status ketersediaan, pemeliharaan fisik, dan monitoring seluruh kamar kos secara terpusat."
            actions={
              <>
                <Link to={PATHS.ownerPropertyCreate} className={bannerActionClass.light}>
                  <Icon icon="material-symbols:domain-add-outline" className="size-4" aria-hidden="true" />
                  Daftarkan Kos Baru
                </Link>
                <button type="button" onClick={() => setAdding(true)} className={bannerActionClass.primary}>
                  <Icon icon="material-symbols:add" className="size-4" aria-hidden="true" />
                  Tambah Kamar
                </button>
              </>
            }
          />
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

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-5 py-3 shadow-xs">
          <p className="text-sm text-muted">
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
