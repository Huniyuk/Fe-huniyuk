import { Header } from '@/shared/components/layout/Header';
import { Footer } from '@/shared/components/layout/Footer';
import { WelcomeBanner } from '@/shared/components/layout/WelcomeBanner';
import type { HeaderUser } from '@/shared/components/layout/layout.type';
import { useAuthStore } from '@/shared/stores/auth.store';
import { useLogout } from '@/features/auth';
import { useRoleNav } from '@/shared/hooks/useRoleNav';
import { ROLES } from '@/shared/types/role.type';
import { OwnerStatCards } from '@/features/owner-dashboard/components/OwnerStatCards';
import { IncidentPanel } from '@/features/owner-dashboard/components/IncidentPanel';
import { MovementPanel } from '@/features/owner-dashboard/components/MovementPanel';
import { BillingNotice } from '@/features/owner-dashboard/components/BillingNotice';
import { demoOwner, movements, ownerFooterLinks } from '@/features/owner-dashboard/data/owner-dashboard.mock';
import { useOwnerDashboard } from '@/features/owner-dashboard/hooks/useOwnerDashboard';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { useUnreadNotifications } from '@/features/notifications/hooks/useNotifications';

export function OwnerDashboardView() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const unread = useUnreadNotifications();
  const nav = useRoleNav(ROLES.OWNER);
  const dashboard = useOwnerDashboard();

  const profile: HeaderUser = user
    ? { fullName: user.name, firstName: user.name.split(/\s+/)[0] ?? user.name, avatarUrl: user.avatarUrl, roleBadge: 'Owner' }
    : demoOwner;

  return (
    <div className="flex min-h-screen flex-col">
      <Header user={profile} navItems={nav.items} homeHref={nav.homeHref} portalLabel={nav.portalLabel} notificationCount={unread} onLogout={() => logout.mutate()} />

      <main className="flex-1 pt-16 xl:pt-20">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:gap-8 lg:px-12 lg:py-8">
          <WelcomeBanner
            title={`Halo Owner, ${profile.fullName}`}
            description={
              <>
                Pantau kondisi properti, kelola ketersediaan kamar, dan atur kebutuhan <br className="hidden xl:inline" />
                penghuni dengan mudah untuk menciptakan lingkungan kos yang nyaman dan terorganisir.
              </>
            }
          />
          <OwnerStatCards stats={dashboard.stats} loading={dashboard.loadingStats} />

          <div className="grid grid-cols-1 items-start gap-6 lg:gap-8 xl:grid-cols-2 [&>*]:min-w-0">
            <MotionItem index={0}>
              <IncidentPanel
                incidents={dashboard.incidents}
                reports={dashboard.reports}
                total={dashboard.totalIncidents}
                loading={dashboard.laporanQ.isPending}
                error={dashboard.laporanQ.error}
                onRetry={() => void dashboard.laporanQ.refetch()}
              />
            </MotionItem>
            <MotionItem index={1}>
              <MovementPanel movements={movements} />
            </MotionItem>
          </div>

          <MotionItem>
            <BillingNotice dueCount={dashboard.dueCount} />
          </MotionItem>
        </div>
      </main>

      <Footer links={ownerFooterLinks} />
    </div>
  );
}
