import { Header } from '@/shared/components/layout/Header';
import { Footer } from '@/shared/components/layout/Footer';
import type { HeaderUser } from '@/shared/components/layout/layout.type';
import { useAuthStore } from '@/shared/stores/auth.store';
import { useLogout } from '@/features/auth';
import { WelcomeBanner } from '@/features/tenant-dashboard/components/WelcomeBanner';
import { StatCards } from '@/features/tenant-dashboard/components/StatCards';
import { RoomDetailCard } from '@/features/tenant-dashboard/components/RoomDetailCard';
import { ActivityCard } from '@/features/tenant-dashboard/components/ActivityCard';
import { BillCard } from '@/features/tenant-dashboard/components/BillCard';
import { ImportantInfoCard } from '@/features/tenant-dashboard/components/ImportantInfoCard';
import {
  activities,
  bill,
  demoTenant,
  footerLinks,
  importantInfo,
  navItems,
  notificationCount,
  room,
  stats,
} from '@/features/tenant-dashboard/data/tenant-dashboard.mock';

export function TenantDashboardView() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();

  // Nama & avatar dari akun yang login; data dashboard lain masih contoh (data/*.mock.ts).
  const profile: HeaderUser = user
    ? { fullName: user.name, firstName: user.name.split(/\s+/)[0] ?? user.name, avatarUrl: user.avatarUrl }
    : demoTenant;

  return (
    <div className="flex min-h-screen flex-col">
      <Header user={profile} navItems={navItems} notificationCount={notificationCount} onLogout={() => logout.mutate()} />

      <main className="flex-1 pt-16 xl:pt-20">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:gap-8 lg:px-12 lg:py-8">
          <WelcomeBanner name={profile.fullName} />
          <StatCards stats={stats} />

          {/*
            Desktop (xl): 2 kolom (8/4 dari 12) seperti Figma. Di bawah xl: satu kolom
            dengan urutan Detail Hunian → Rincian Tagihan → Aktivitas → Informasi
            (sesuai frame mobile). Kolom memakai `display: contents` di layar kecil
            agar `order` bisa mengatur urutan kartu.
          */}
          <div className="flex flex-col gap-6 lg:gap-8 xl:grid xl:grid-cols-12 xl:items-start">
            <div className="contents xl:col-span-8 xl:flex xl:flex-col xl:gap-8">
              <RoomDetailCard room={room} className="order-1 xl:order-none" />
              <ActivityCard activities={activities} className="order-3 xl:order-none" />
            </div>
            <div className="contents xl:col-span-4 xl:flex xl:flex-col xl:gap-8">
              <BillCard bill={bill} className="order-2 xl:order-none" />
              <ImportantInfoCard info={importantInfo} className="order-4 xl:order-none" />
            </div>
          </div>
        </div>
      </main>

      <Footer links={footerLinks} />
    </div>
  );
}
