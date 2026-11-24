import { Header } from '@/shared/components/layout/Header';
import { Footer } from '@/shared/components/layout/Footer';
import { WelcomeBanner } from '@/shared/components/layout/WelcomeBanner';
import type { HeaderUser } from '@/shared/components/layout/layout.type';
import { useAuthStore } from '@/shared/stores/auth.store';
import { useLogout } from '@/features/auth';
import { OwnerStatCards } from '@/features/owner-dashboard/components/OwnerStatCards';
import { IncidentPanel } from '@/features/owner-dashboard/components/IncidentPanel';
import { MovementPanel } from '@/features/owner-dashboard/components/MovementPanel';
import { BillingNotice } from '@/features/owner-dashboard/components/BillingNotice';
import { demoOwner, movements, ownerFooterLinks, ownerNav } from '@/features/owner-dashboard/data/owner-dashboard.mock';
import { useOwnerDashboard } from '@/features/owner-dashboard/hooks/useOwnerDashboard';

export function OwnerDashboardView() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const dashboard = useOwnerDashboard();

  const profile: HeaderUser = user
    ? { fullName: user.name, firstName: user.name.split(/\s+/)[0] ?? user.name, avatarUrl: user.avatarUrl, roleBadge: 'Owner' }
    : demoOwner;

  return (
    <div className="flex min-h-screen flex-col">
      <Header user={profile} navItems={ownerNav} portalLabel="Owner Portal" notificationCount={10} onLogout={() => logout.mutate()} />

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
            <IncidentPanel
              incidents={dashboard.incidents}
              total={dashboard.totalIncidents}
              loading={dashboard.laporanQ.isPending}
              error={dashboard.laporanQ.error}
              onRetry={() => void dashboard.laporanQ.refetch()}
            />
            <MovementPanel movements={movements} />
          </div>

          <BillingNotice dueCount={dashboard.dueCount} />
        </div>
      </main>

      <Footer links={ownerFooterLinks} />
    </div>
  );
}
