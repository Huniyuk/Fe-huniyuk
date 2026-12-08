import type { ReactNode } from 'react';
import { Header } from '@/shared/components/layout/Header';
import { Footer } from '@/shared/components/layout/Footer';
import { useRoleNav } from '@/shared/hooks/useRoleNav';
import { useAuthStore } from '@/shared/stores/auth.store';
import { toHeaderUser } from '@/shared/utils/header-user';
import { useLogout } from '@/features/auth';
import { useUnreadNotifications } from '@/features/notifications/hooks/useNotifications';

const FOOTER_LINKS = [
  { label: 'Kebijakan Hunian', href: '/faq' },
  { label: 'Pusat Bantuan', href: '/faq' },
  { label: 'Kontak Darurat Kos', href: '/kontak' },
];

export function AppShell({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const unread = useUnreadNotifications();
  const nav = useRoleNav();

  const profile = toHeaderUser(user, nav.roleBadge);

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Header user={profile} navItems={nav.items} homeHref={nav.homeHref} portalLabel={nav.portalLabel} notificationCount={unread} onLogout={() => logout.mutate()} />
      <main className="flex-1 pt-16 xl:pt-20">{children}</main>
      {footer ?? <Footer links={FOOTER_LINKS} />}
    </div>
  );
}
