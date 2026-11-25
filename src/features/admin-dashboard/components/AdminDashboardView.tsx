import { Icon } from '@iconify/react';
import { Header } from '@/shared/components/layout/Header';
import { WelcomeBanner } from '@/shared/components/layout/WelcomeBanner';
import type { HeaderUser } from '@/shared/components/layout/layout.type';
import { useAuthStore } from '@/shared/stores/auth.store';
import { useLogout } from '@/features/auth';
import { useRoleNav } from '@/shared/hooks/useRoleNav';
import { ROLES } from '@/shared/types/role.type';
import { AdminMetricCards } from '@/features/admin-dashboard/components/AdminMetricCards';
import { PartnerPanel } from '@/features/admin-dashboard/components/PartnerPanel';
import { EscrowPanel } from '@/features/admin-dashboard/components/EscrowPanel';
import { AccountPanel } from '@/features/admin-dashboard/components/AccountPanel';
import { SystemHealthPanel } from '@/features/admin-dashboard/components/SystemHealthPanel';
import { ticketMetric } from '@/features/admin-dashboard/data/admin-dashboard.mock';
import { buildMetrics } from '@/features/admin-dashboard/api/admin.mapper';
import { useAdminKos, useUserCounts } from '@/features/admin-dashboard/hooks/useAdminDashboard';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { useUnreadNotifications } from '@/features/notifications/hooks/useNotifications';

const DEMO_ADMIN: HeaderUser = { fullName: 'Satriya kumara R R', firstName: 'Satriya', avatarUrl: '/images/avatar-satriya.png' };

const footerLinks = ['Dokumentasi API', 'Kebijakan Escrow', 'Support Desk NOC'];

function AdminFooter() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-4 py-6 text-sm sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-body">
          <span className="font-semibold text-ink">KosPedia Platform Engine</span>
          <span aria-hidden="true">•</span>
          <span>v2.8.4-core</span>
          <span aria-hidden="true">•</span>
          <span className="flex items-center gap-1 font-semibold text-brand">
            <Icon icon="material-symbols:verified-user-outline" className="size-4" aria-hidden="true" />
            ISO 27001 Data Security Verified
          </span>
        </p>
        <nav aria-label="Tautan footer" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-body">
          {footerLinks.map((l) => (
            <a key={l} href="#" className="hover:text-brand">
              {l}
            </a>
          ))}
          <span className="font-medium text-ink">© 2024 PT KosPedia Digital Nusantara</span>
        </nav>
      </div>
    </footer>
  );
}

export function AdminDashboardView() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const unread = useUnreadNotifications();
  const nav = useRoleNav(ROLES.ADMIN);
  const kos = useAdminKos();
  const users = useUserCounts();
  const metrics = buildMetrics(kos.data?.partners ?? null, users.data ?? null, ticketMetric);

  const profile: HeaderUser = user
    ? { fullName: user.name, firstName: user.name.split(/\s+/)[0] ?? user.name, avatarUrl: user.avatarUrl }
    : DEMO_ADMIN;

  return (
    <div className="flex min-h-screen flex-col">
      <Header user={profile} navItems={nav.items} homeHref={nav.homeHref} portalLabel={nav.portalLabel} notificationCount={unread} onLogout={() => logout.mutate()} />

      <main className="flex-1 pt-16 xl:pt-20">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:gap-10 lg:px-8 lg:py-6">
          <WelcomeBanner
            title={`Halo Admin, ${profile.fullName}`}
            description="Kelola data properti, pantau ketersediaan kamar, atur informasi penghuni, serta kendalikan operasional kos dengan mudah untuk menciptakan pengelolaan yang lebih efisien, nyaman, dan terorganisir."
          />
          <AdminMetricCards metrics={metrics} />

          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
            <div className="flex min-w-0 flex-col gap-6 xl:col-span-8">
              <MotionItem index={0}>
                <PartnerPanel />
              </MotionItem>
              <MotionItem index={1}>
                <EscrowPanel />
              </MotionItem>
            </div>
            <div className="flex min-w-0 flex-col gap-6 xl:col-span-4">
              <MotionItem index={1}>
                <AccountPanel />
              </MotionItem>
              <MotionItem index={2}>
                <SystemHealthPanel />
              </MotionItem>
            </div>
          </div>
        </div>
      </main>

      <AdminFooter />
    </div>
  );
}
