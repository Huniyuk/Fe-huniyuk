import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { Header } from '@/shared/components/layout/Header';
import { Footer } from '@/shared/components/layout/Footer';
import type { HeaderUser } from '@/shared/components/layout/layout.type';
import { PATHS } from '@/shared/config/paths';
import { useAuthStore } from '@/shared/stores/auth.store';
import { useLogout } from '@/features/auth';
import {
  demoTenant,
  footerLinks,
  navItems,
  notificationCount,
} from '@/features/tenant-dashboard/data/tenant-dashboard.mock';
import { ActiveBillCard } from './components/ActiveBillCard';
import { PaymentChannelsSection } from './components/PaymentChannelsSection';
import { BillingInfoCards } from './components/BillingInfoCards';

export function TenantBillingView() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();

  const profile: HeaderUser = user
    ? {
        fullName: user.name,
        firstName: user.name.split(/\s+/)[0] ?? user.name,
        avatarUrl: user.avatarUrl,
      }
    : demoTenant;

  const activeNavItems = navItems.map((item) => ({
    ...item,
    active: item.href === PATHS.tenantBilling,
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
          {/* Breadcrumb & Escrow Badge */}
          <div>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <nav className="flex items-center gap-1.5 text-xs text-muted">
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
                  Tagihan & Pembayaran
                </span>
              </nav>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6EE7B7]/45 px-3 py-1 text-[11px] font-semibold text-[#059669]">
                <Icon
                  icon="material-symbols:verified-user-outline-rounded"
                  className="size-3.5"
                  aria-hidden="true"
                />
                Pembayaran Terproteksi Escrow 100%
              </span>
            </div>

            {/* Judul Halaman & Tombol Aksi */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-[30px]">
                  Tagihan Sewa & Pembayaran Kamar
                </h1>
                <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-muted sm:text-sm">
                  Kelola tagihan sewa berjalan, perpanjangan masa sewa, dan
                  konfirmasi metode pembayaran otomatis Anda secara transparan.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5 self-start sm:self-center">
                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-surface-high px-4 py-2.5 text-xs font-semibold text-ink/80 transition hover:bg-border"
                >
                  <Icon
                    icon="material-symbols:help-outline-rounded"
                    className="size-4"
                    aria-hidden="true"
                  />
                  <span>Pusat Bantuan</span>
                </button>

                <Link
                  to={PATHS.tenantBillingHistory}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
                >
                  <span>Riwayat Pembayaran</span>
                  <Icon
                    icon="material-symbols:arrow-forward-rounded"
                    className="size-4"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Kartu Tagihan Aktif & Ringkasan */}
          <ActiveBillCard />

          {/* Pilihan Kanal Pembayaran & Auto-Debit */}
          <PaymentChannelsSection />

          {/* 3 Kartu Info & Banner Arsip */}
          <BillingInfoCards />
        </div>
      </main>

      <Footer links={footerLinks} />
    </div>
  );
}