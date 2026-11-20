import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

import { Header } from '@/shared/components/layout/Header';
import { Footer } from '@/shared/components/layout/Footer';
import type { HeaderUser } from '@/shared/components/layout/layout.type';

import { useAuthStore } from '@/shared/stores/auth.store';
import { useLogout } from '@/features/auth';

import {
  demoTenant,
  footerLinks,
  navItems,
  notificationCount,
} from '@/features/tenant-dashboard/data/tenant-dashboard.mock';

import { PATHS } from '@/shared/config/paths';

import { ComplaintSummary } from './components/ComplaintSummary';
import { ComplaintHistory } from './components/ComplaintHistory';

export function TenantComplaintsView() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();

  // Mengambil profil dari akun yang sedang login.
  const profile: HeaderUser = user
    ? {
        fullName: user.name,
        firstName: user.name.split(/\s+/)[0] ?? user.name,
        avatarUrl: user.avatarUrl,
      }
    : demoTenant;

  // Menandai menu Laporan & Keluhan sebagai menu aktif.
  const activeNavItems = navItems.map((item) => ({
    ...item,
    active: item.href === PATHS.tenantComplaints,
  }));

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        user={profile}
        navItems={activeNavItems}
        notificationCount={notificationCount}
        onLogout={() => logout.mutate()}
      />

      <main className="flex-1 pt-16 xl:pt-20">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:gap-7 lg:px-12 lg:py-8">
          {/* Breadcrumb & Header halaman */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <nav className="mb-2.5 flex items-center gap-1.5 text-xs text-muted">
                <Link
                  to={PATHS.tenant}
                  className="inline-flex items-center gap-1 transition hover:text-ink"
                >
                  <Icon
                    icon="material-symbols:home-outline-rounded"
                    className="size-4"
                    aria-hidden="true"
                  />
                  <span>Dashboard</span>
                </Link>
                <span>/</span>
                <span className="font-semibold text-brand">
                  Laporan & Keluhan
                </span>
              </nav>

              <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-[30px]">
                Laporan & Keluhan Kamar
              </h1>

              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-muted sm:text-sm">
                Sampaikan kendala fasilitas kamar atau area hunian kos Anda. Tim
                teknisi dan pengelola siap menangani laporan Anda secara tanggap,
                transparan, dan bergaransi penuh.
              </p>
            </div>

            <button
              type="button"
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-xl bg-brand px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90 sm:self-center sm:text-sm"
            >
              <Icon
                icon="material-symbols:add-circle-rounded"
                className="size-5"
                aria-hidden="true"
              />
              <span>Buat Laporan Baru</span>
            </button>
          </div>

          {/* Ringkasan 3 kartu statistik */}
          <ComplaintSummary />

          {/* Filter & daftar riwayat laporan */}
          <ComplaintHistory />
        </div>
      </main>

      <Footer links={footerLinks} />
    </div>
  );
}