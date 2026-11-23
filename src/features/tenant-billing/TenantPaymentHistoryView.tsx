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
import { PaymentHistorySummary } from './components/PaymentHistorySummary';
import { PaymentHistoryTable } from './components/PaymentHistoryTable';

export function TenantPaymentHistoryView() {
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
          {/* Breadcrumb, Badge Legal & Judul Halaman */}
          <div>
            <nav className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
              <Link
                to={PATHS.tenant}
                className="inline-flex items-center gap-1 transition hover:text-[#1E293B]"
              >
                <Icon
                  icon="material-symbols:home-outline-rounded"
                  className="size-4"
                  aria-hidden="true"
                />
                <span>Dashboard</span>
              </Link>
              <span>›</span>
              <Link
                to={PATHS.tenantBilling}
                className="transition hover:text-[#1E293B]"
              >
                Tagihan & Pembayaran
              </Link>
              <span>›</span>
              <span className="font-semibold text-brand">
                Riwayat Transaksi & Kuitansi
              </span>
            </nav>

            <div className="mb-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A7F3D0]/70 px-3 py-1 text-[10px] font-bold tracking-wider text-[#064E3B] uppercase">
                <Icon
                  icon="material-symbols:verified-rounded"
                  className="size-3.5 text-brand"
                  aria-hidden="true"
                />
                Dokumen Keuangan Sah & Terverifikasi
              </span>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-[30px]">
                  Riwayat Transaksi & Kuitansi Pembayaran
                </h1>
                <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-500 sm:text-sm">
                  Arsip lengkap bukti pembayaran sewa kos, kuitansi digital
                  berkode QR resmi, dan visualisasi pengeluaran hunian Anda
                  secara terpadu.
                </p>
              </div>

              <button
                type="button"
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-90 sm:self-center"
              >
                <Icon
                  icon="material-symbols:download-rounded"
                  className="size-4"
                  aria-hidden="true"
                />
                <span>Unduh Rekap Tahunan (PDF/Excel)</span>
              </button>
            </div>
          </div>

          {/* 3 Kartu Statistik Riwayat Pembayaran */}
          <PaymentHistorySummary />

          {/* Filter & Tabel Riwayat Transaksi */}
          <PaymentHistoryTable />
        </div>
      </main>

      <Footer links={footerLinks} />
    </div>
  );
}