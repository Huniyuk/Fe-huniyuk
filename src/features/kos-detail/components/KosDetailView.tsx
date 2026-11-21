import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { useAuthStore } from '@/shared/stores/auth.store';
import { AppShell } from '@/features/account';
import { LandingHeader, landingNavLinks } from '@/features/landing';
import { KosDetailFooter } from '@/features/kos-detail/components/KosDetailFooter';
import { PhotoGallery } from '@/features/kos-detail/components/PhotoGallery';
import { KosSummaryCard } from '@/features/kos-detail/components/KosSummaryCard';
import { OwnerCard } from '@/features/kos-detail/components/OwnerCard';
import { FacilityList, HouseRules, RoomSpecs } from '@/features/kos-detail/components/RoomSections';
import { LocationSection } from '@/features/kos-detail/components/LocationSection';
import { BookingCard } from '@/features/kos-detail/components/booking/BookingCard';
import { MobileBookingBar } from '@/features/kos-detail/components/booking/MobileBookingBar';
import { kosDetailMock } from '@/features/kos-detail/data/kos-detail.mock';

/** Footer + spacer setinggi bar harga mobile agar footer tidak tertutup. */
const footer = (
  <>
    <KosDetailFooter />
    <div aria-hidden="true" className="h-20 lg:hidden" />
  </>
);

/** Tamu → header landing; sudah login → header portal sesuai role (sama seperti halaman info). */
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

/**
 * Halaman Detail Kamar Kos (Figma 1324:66).
 * Sementara semua id kos memakai data contoh — ganti dengan query API katalog saat endpoint tersedia.
 */
export function KosDetailView() {
  const kos = kosDetailMock;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(kos.location.mapQuery)}`;

  useEffect(() => {
    document.title = `${kos.roomName} – ${kos.name} | HuniYuk`;
  }, [kos.roomName, kos.name]);

  return (
    <DetailLayout>
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-4 pt-6 pb-16 sm:px-6 lg:gap-7 lg:px-0 lg:pt-10 lg:pb-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-body">
            <li className="flex items-center gap-1">
              <Icon icon="material-symbols:home-outline" className="size-3.5" aria-hidden="true" />
              <Link to={PATHS.home} className="hover:text-brand">Beranda</Link>
            </li>
            {kos.breadcrumb.map((crumb, i) => {
              const last = i === kos.breadcrumb.length - 1;
              return (
                <li key={crumb} className="flex items-center gap-1">
                  <Icon icon="material-symbols:chevron-right" className="size-3.5" aria-hidden="true" />
                  {last ? (
                    <span aria-current="page" className="font-semibold text-ink">{crumb}</span>
                  ) : (
                    <Link to={`${PATHS.home}#rekomendasi`} className="hover:text-brand">{crumb}</Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <PhotoGallery photos={kos.photos} totalPhotos={kos.totalPhotos} />

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_345px] lg:gap-10">
          <div className="flex flex-col gap-6 lg:gap-7">
            <KosSummaryCard {...kos} mapUrl={mapUrl} />
            <OwnerCard owner={kos.owner} kosName={kos.name} />
            <RoomSpecs specs={kos.specs} />
            <FacilityList facilities={kos.facilities} />
            <HouseRules rules={kos.rules} />
            <LocationSection name={kos.name} location={kos.location} mapUrl={mapUrl} />
          </div>
          <div className="lg:self-stretch">
            <BookingCard pricing={kos.pricing} owner={kos.owner} kosName={kos.name} />
          </div>
        </div>
      </div>
      <MobileBookingBar monthly={kos.pricing.monthly} original={kos.pricing.original} />
    </DetailLayout>
  );
}
