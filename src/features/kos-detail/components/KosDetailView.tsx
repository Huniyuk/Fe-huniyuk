import { useEffect, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { useAuthStore } from '@/shared/stores/auth.store';
import { cn } from '@/shared/utils/cn';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { AppShell } from '@/features/account';
import { LandingHeader, landingNavLinks } from '@/features/landing';
import { KosDetailFooter } from '@/features/kos-detail/components/KosDetailFooter';
import { PhotoGallery } from '@/features/kos-detail/components/PhotoGallery';
import { KosSummaryCard } from '@/features/kos-detail/components/KosSummaryCard';
import { OwnerCard } from '@/features/kos-detail/components/OwnerCard';
import { FacilityList, HouseRules, KosDescription, RoomSpecs } from '@/features/kos-detail/components/RoomSections';
import { LocationSection } from '@/features/kos-detail/components/LocationSection';
import { BookingCard } from '@/features/kos-detail/components/booking/BookingCard';
import { MobileBookingBar } from '@/features/kos-detail/components/booking/MobileBookingBar';
import { useKosDetail } from '@/features/kos-detail/hooks/useKosDetail';
import type { KosDetail } from '@/features/kos-detail/types/kos-detail.type';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

const footer = (
  <>
    <KosDetailFooter />
    <div aria-hidden="true" className="h-20 lg:hidden" />
  </>
);

function DetailLayout({ children }: { children: ReactNode }) {
  const loggedIn = useAuthStore((s) => Boolean(s.token && s.user));
  if (loggedIn) return <AppShell footer={footer}>{children}</AppShell>;
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <LandingHeader links={landingNavLinks} />
      <main className="flex-1">{children}</main>
      {footer}
    </div>
  );
}

const container = 'mx-auto flex max-w-[1120px] flex-col gap-6 px-4 pt-6 pb-16 sm:px-6 lg:gap-7 lg:px-0 lg:pt-10 lg:pb-24';

function StatusMessage({ icon, title, description, action }: { icon: string; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-24 text-center">
      <Icon icon={icon} className="size-12 text-brand" aria-hidden="true" />
      <h1 className="text-xl font-bold text-ink">{title}</h1>
      <p className="text-sm text-body">{description}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {action}
        <Link to={PATHS.home} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-low">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}

function DetailSkeleton() {
  const block = 'animate-pulse rounded-2xl bg-surface-mid';
  return (
    <div className={container} role="status" aria-label="Memuat detail kos">
      <div className={cn(block, 'h-4 w-64')} />
      <div className={cn(block, 'h-60 sm:h-80 lg:h-[481px]')} />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_345px] lg:gap-10">
        <div className="flex flex-col gap-6">
          <div className={cn(block, 'h-48')} />
          <div className={cn(block, 'h-32')} />
          <div className={cn(block, 'h-48')} />
        </div>
        <div className={cn(block, 'h-96')} />
      </div>
    </div>
  );
}

function DetailContent({ kos }: { kos: KosDetail }) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(kos.location.mapQuery)}`;

  return (
    <>
      <div className={container}>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-body">
            <li className="flex items-center gap-1">
              <Icon icon="material-symbols:home-outline" className="size-3.5" aria-hidden="true" />
              <Link to={PATHS.home} className="hover:text-brand">Beranda</Link>
            </li>
            <li className="flex items-center gap-1">
              <Icon icon="material-symbols:chevron-right" className="size-3.5" aria-hidden="true" />
              <Link to={`${PATHS.home}#rekomendasi`} className="hover:text-brand">Cari Kos</Link>
            </li>
            <li className="flex items-center gap-1">
              <Icon icon="material-symbols:chevron-right" className="size-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-semibold text-ink">{kos.name}</span>
            </li>
          </ol>
        </nav>

        <MotionItem distance={16}>
          <PhotoGallery photos={kos.photos} />
        </MotionItem>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_345px] lg:gap-10">
          <MotionGroup className="flex flex-col gap-6 lg:gap-7">
            <MotionItem index={0}>
              <KosSummaryCard chips={kos.chips} name={kos.name} address={kos.address} verified={kos.verified} mapUrl={mapUrl} />
            </MotionItem>
            {kos.owner && (
              <MotionItem index={1}>
                <OwnerCard owner={kos.owner} kosName={kos.name} />
              </MotionItem>
            )}
            {kos.description && (
              <MotionItem index={1}>
                <KosDescription description={kos.description} />
              </MotionItem>
            )}
            {kos.specs.length > 0 && (
              <MotionItem index={2}>
                <RoomSpecs specs={kos.specs} />
              </MotionItem>
            )}
            <MotionItem index={3}>
              <FacilityList facilities={kos.facilities} />
            </MotionItem>
            {kos.rules.length > 0 && (
              <MotionItem index={4}>
                <HouseRules rules={kos.rules} />
              </MotionItem>
            )}
            <MotionItem index={4}>
              <LocationSection name={kos.name} address={kos.address} location={kos.location} mapUrl={mapUrl} />
            </MotionItem>
          </MotionGroup>
          <MotionItem index={1} className="lg:self-stretch">
            <BookingCard pricing={kos.pricing} owner={kos.owner} kosName={kos.name} />
          </MotionItem>
        </div>
      </div>
      <MobileBookingBar monthly={kos.pricing.monthly} original={kos.pricing.original} />
    </>
  );
}

export function KosDetailView() {
  const { kosId } = useParams<{ kosId: string }>();
  const { data: kos, isPending, isError, error, refetch, isRefetching } = useKosDetail(kosId);

  useEffect(() => {
    document.title = kos ? `${kos.name} | HuniYuk` : 'Detail Kos | HuniYuk';
  }, [kos]);

  let body: ReactNode;
  if (isPending) {
    body = <DetailSkeleton />;
  } else if (isError) {
    body = (
      <StatusMessage
        icon="material-symbols:cloud-off-outline"
        title="Gagal memuat detail kos"
        description={getErrorMessage(error)}
        action={
          <button
            type="button"
            onClick={() => void refetch()}
            disabled={isRefetching}
            className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white hover:brightness-110 disabled:opacity-60"
          >
            {isRefetching ? 'Memuat…' : 'Coba Lagi'}
          </button>
        }
      />
    );
  } else if (!kos) {
    body = (
      <StatusMessage
        icon="material-symbols:search-off"
        title="Kos tidak ditemukan"
        description="Kos yang Anda cari tidak tersedia atau sudah dihapus pemiliknya."
      />
    );
  } else {
    body = <DetailContent kos={kos} />;
  }

  return <DetailLayout>{body}</DetailLayout>;
}
