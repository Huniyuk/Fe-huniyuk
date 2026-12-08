import { Header } from '@/shared/components/layout/Header';
import { Footer } from '@/shared/components/layout/Footer';
import { WelcomeBanner } from '@/shared/components/layout/WelcomeBanner';
import { useAuthStore } from '@/shared/stores/auth.store';
import { useLogout } from '@/features/auth';
import { useRoleNav } from '@/shared/hooks/useRoleNav';
import { ROLES } from '@/shared/types/role.type';
import { FOOTER_LINKS } from '@/shared/config/footer-links';
import { toHeaderUser } from '@/shared/utils/header-user';
import { AdminMetricCards } from '@/features/admin-dashboard/components/AdminMetricCards';
import { PartnerPanel } from '@/features/admin-dashboard/components/PartnerPanel';
import { TransactionPanel } from '@/features/admin-dashboard/components/TransactionPanel';
import { AccountPanel } from '@/features/admin-dashboard/components/AccountPanel';
import { VerificationPanel } from '@/features/admin-dashboard/components/VerificationPanel';
import { buildMetrics } from '@/features/admin-dashboard/api/admin.mapper';
import { useAdminKos, useAdminSummary, useUserCounts } from '@/features/admin-dashboard/hooks/useAdminDashboard';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { useUnreadNotifications } from '@/features/notifications/hooks/useNotifications';

export function AdminDashboardView() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const unread = useUnreadNotifications();
  const nav = useRoleNav(ROLES.ADMIN);
  const kos = useAdminKos();
  const users = useUserCounts();
  const summary = useAdminSummary();
  const metrics = buildMetrics(kos.data?.partners ?? null, users.data ?? null, summary.data ?? null, Boolean(summary.error));
  const fallbackKos = kos.data?.raw
    ? {
        total: kos.data.raw.length,
        pending: kos.data.partners.filter((p) => p.status === 'menunggu').length,
        verified: kos.data.partners.filter((p) => p.status === 'terverifikasi').length,
        rejected: kos.data.raw.filter((r) => (r.status_verifikasi ?? '').toLowerCase() === 'ditolak').length,
        revision: kos.data.raw.filter((r) => (r.status_verifikasi ?? '').toLowerCase() === 'perlu_revisi').length,
        rooms: null,
        roomsAvailable: null,
      }
    : null;
  const profile = toHeaderUser(user);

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
                <TransactionPanel summary={summary.data ?? null} loading={summary.isPending} error={summary.error} />
              </MotionItem>
            </div>
            <div className="flex min-w-0 flex-col gap-6 xl:col-span-4">
              <MotionItem index={1}>
                <AccountPanel />
              </MotionItem>
              <MotionItem index={2}>
                <VerificationPanel summary={summary.data ?? null} loading={summary.isPending} error={summary.error} fallbackKos={fallbackKos} />
              </MotionItem>
            </div>
          </div>
        </div>
      </main>

      <Footer links={FOOTER_LINKS} />
    </div>
  );
}
