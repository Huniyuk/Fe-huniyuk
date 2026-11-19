import { useEffect, type ReactNode } from 'react';
import { useAuthStore } from '@/shared/stores/auth.store';
import { AppShell } from '@/features/account';
import { LandingHeader, landingNavLinks } from '@/features/landing';
import { SiteFooter } from '@/features/info-pages/components/SiteFooter';

/**
 * Layout halaman info publik (Kontak, FAQ, Tentang Kami).
 * User login → header portal sesuai role (seperti di Figma); tamu → header landing.
 */
export function InfoLayout({ title, children }: { title: string; children: ReactNode }) {
  const loggedIn = useAuthStore((s) => Boolean(s.token && s.user));

  // SOP: SEO ringan via document.title untuk halaman publik.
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
