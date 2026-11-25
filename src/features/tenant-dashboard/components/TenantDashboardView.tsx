import { Header } from '@/shared/components/layout/Header';
import { Footer } from '@/shared/components/layout/Footer';
import type { HeaderUser } from '@/shared/components/layout/layout.type';
import { useAuthStore } from '@/shared/stores/auth.store';
import { useLogout } from '@/features/auth';
import { useRoleNav } from '@/shared/hooks/useRoleNav';
import { ROLES } from '@/shared/types/role.type';
import { WelcomeBanner } from '@/features/tenant-dashboard/components/WelcomeBanner';
import { StatCards } from '@/features/tenant-dashboard/components/StatCards';
import { RoomDetailCard } from '@/features/tenant-dashboard/components/RoomDetailCard';
import { ActivityCard } from '@/features/tenant-dashboard/components/ActivityCard';
import { BillCard } from '@/features/tenant-dashboard/components/BillCard';
import { ImportantInfoCard } from '@/features/tenant-dashboard/components/ImportantInfoCard';
import { demoTenant, footerLinks, importantInfo } from '@/features/tenant-dashboard/data/tenant-dashboard.mock';
import { useTenantDashboard } from '@/features/tenant-dashboard/hooks/useTenantDashboard';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { useUnreadNotifications } from '@/features/notifications/hooks/useNotifications';

export function TenantDashboardView() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const unread = useUnreadNotifications();
  const nav = useRoleNav(ROLES.USER);
  const { stats, room, bill, activities } = useTenantDashboard();

  const profile: HeaderUser = user
    ? { fullName: user.name, firstName: user.name.split(/\s+/)[0] ?? user.name, avatarUrl: user.avatarUrl }
    : demoTenant;

  return (
    <div className="flex min-h-screen flex-col">
      <Header user={profile} navItems={nav.items} homeHref={nav.homeHref} portalLabel={nav.portalLabel} notificationCount={unread} onLogout={() => logout.mutate()} />

      <main className="flex-1 pt-16 xl:pt-20">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:gap-8 lg:px-12 lg:py-8">
          <WelcomeBanner name={profile.fullName} />
          <StatCards stats={stats} />

          <div className="flex flex-col gap-6 lg:gap-8 xl:grid xl:grid-cols-12 xl:items-start">
            <div className="contents xl:col-span-8 xl:flex xl:flex-col xl:gap-8">
              <MotionItem index={0} className="order-1 xl:order-none">
                <RoomDetailCard room={room} />
              </MotionItem>
              <MotionItem index={2} className="order-3 xl:order-none">
                <ActivityCard activities={activities} />
              </MotionItem>
            </div>
            <div className="contents xl:col-span-4 xl:flex xl:flex-col xl:gap-8">
              <MotionItem index={1} className="order-2 xl:order-none">
                <BillCard bill={bill} />
              </MotionItem>
              <MotionItem index={3} className="order-4 xl:order-none">
                <ImportantInfoCard info={importantInfo} />
              </MotionItem>
            </div>
          </div>
        </div>
      </main>

      <Footer links={footerLinks} />
    </div>
  );
}
