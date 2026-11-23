import { useEffect, type ReactNode } from 'react';
import { useAuthStore } from '@/shared/stores/auth.store';
import { AppShell } from '@/features/account';
import { LandingHeader, landingNavLinks } from '@/features/landing';
import { SiteFooter } from '@/features/info-pages/components/SiteFooter';

export function InfoLayout({ title, children }: { title: string; children: ReactNode }) {
  const loggedIn = useAuthStore((s) => Boolean(s.token && s.user));

  useEffect(() => {
    document.title = `${title} — HuniYuk`;
  }, [title]);

  if (loggedIn) return <AppShell footer={<SiteFooter />}>{children}</AppShell>;

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <LandingHeader links={landingNavLinks} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
