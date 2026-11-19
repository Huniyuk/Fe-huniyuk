import type { ReactNode } from 'react';
import { Header } from '@/shared/components/layout/Header';
import { Footer } from '@/shared/components/layout/Footer';
import type { HeaderUser } from '@/shared/components/layout/layout.type';
import { ROLE_NAV } from '@/shared/config/role-nav';
import { useAuthStore } from '@/shared/stores/auth.store';
import { ROLES } from '@/shared/types/role.type';
import { useLogout } from '@/features/auth';

const FOOTER_LINKS = [
  { label: 'Kebijakan Hunian', href: '#' },
  { label: 'Pusat Bantuan', href: '/faq' },
  { label: 'Kontak Darurat Kos', href: '/kontak' },
];

/** Kerangka halaman untuk user login: header sesuai role + konten + footer. */
export function AppShell({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const nav = ROLE_NAV[user?.role ?? ROLES.USER];

  const profile: HeaderUser = {
    fullName: user?.name ?? 'Pengguna',
    firstName: user?.name.split(/\s+/)[0] ?? 'Pengguna',
    avatarUrl: user?.avatarUrl ?? null,
    roleBadge: nav.roleBadge,
  };

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Header user={profile} navItems={nav.items} portalLabel={nav.portalLabel} notificationCount={10} onLogout={() => logout.mutate()} />
      <main className="flex-1 pt-16 xl:pt-20">{children}</main>
      {footer ?? <Footer links={FOOTER_LINKS} />}
    </div>
  );
}
