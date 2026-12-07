import { useEffect, useMemo, useState } from 'react';
import { Icon } from '@iconify/react';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { Pagination } from '@/shared/components/ui/Pagination';
import { PATHS } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import { useAdminTransactions } from '@/features/admin-dashboard/hooks/useAdminTransactions';
import { EscrowStatusBadge } from '@/features/admin-dashboard/components/transactions/EscrowStatusBadge';
import { EscrowDetailModal } from '@/features/admin-dashboard/components/transactions/EscrowDetailModal';
import {
  TransactionFilterModal,
  type TransactionFilterValues,
} from '@/features/admin-dashboard/components/transactions/TransactionFilterModal';
import type { EscrowTransaction, TransactionTabKey } from '@/features/admin-dashboard/types/admin-transactions.type';

const ITEMS_PER_PAGE = 6;

const INITIAL_FILTERS: TransactionFilterValues = {
  period: 'semua',
  status: 'semua',
  method: 'semua',
  type: 'semua',
};

export function AdminTransactionsView() {
 const { transactions, metrics, isLoading, refetch } = useAdminTransactions();

  const [activeTab, setActiveTab] = useState<TransactionTabKey>('semua');
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<TransactionFilterValues>(INITIAL_FILTERS);
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedTrx, setSelectedTrx] = useState<EscrowTransaction | null>(null);

  useEffect(() => {
    document.title = 'Monitoring Transaksi & Escrow | HuniYuk';
  }, []);

  const activeFilterCount =
    (filters.period !== 'semua' ? 1 : 0) +
    (filters.status !== 'semua' ? 1 : 0) +
    (filters.method !== 'semua' ? 1 : 0) +
    (filters.type !== 'semua' ? 1 : 0);

  const statusTabs: { key: TransactionTabKey; label: string; count: number }[] = [
    { key: 'semua', label: 'Semua Transaksi', count: metrics.totalCount },
    { key: 'menunggu_pencairan', label: 'Menunggu Pencairan Owner', count: 12 },
    { key: 'escrow_ditampung', label: 'Escrow Ditampung', count: 48 },
    { key: 'berhasil_ditransfer', label: 'Berhasil Ditransfer', count: 120 },
    { key: 'kendala', label: 'Kendala / Refund', count: 4 },
  ];

  const metricCards = [
    {
      icon: 'material-symbols:payments-outline',
      badge: '↗ +14.8%',
      badgeClass: 'bg-emerald-50 text-emerald-700',
      label: 'Total Volume Transaksi Bulan Ini',
      value: metrics.monthlyVolume,
      valueClass: 'text-ink',
      footer: (
        <span>
          Vs bln lalu: Rp 420.2M • <strong className="font-bold text-brand-green">Target 102%</strong>
        </span>
      ),
    },
    {
      icon: 'material-symbols:lock-outline',
      badge: 'Tersimpan Aman',
      badgeClass: 'bg-slate-100 text-slate-600',
      label: 'Dana Ditampung di Escrow',
      value: 'Rp 124.800.000',
      valueClass: 'text-brand-green',
      footer: <span>Menunggu check-in terverifikasi penghuni</span>,
    },
    {
      icon: 'material-symbols:account-balance-wallet-outline',
      badge: '12 Antrean',
      badgeClass: 'bg-emerald-50 text-emerald-700',
      label: 'Siap Dicairkan ke Owner',
      value: 'Rp 38.650.000',
      valueClass: 'text-brand-green',
      footer: <span>Check-in tervalidasi &amp; verifikasi akun aman</span>,
    },
    {
      icon: 'material-symbols:verified-outline',
      badge: 'SLA 100%',
      badgeClass: 'bg-teal-900 text-white',
      label: 'Transaksi Sukses Hari Ini',
      value: `${metrics.safeTransactions} Transaksi`,
      valueClass: 'text-ink',
      footer: (
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Gateway berjalan lancar tanpa kendala
        </span>
      ),
    },
  ];

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter((item) => {
      if (activeTab === 'menunggu_pencairan' && item.status !== 'siap_cair') return false;
      if (activeTab === 'escrow_ditampung' && item.status !== 'escrow_ditahan' && item.status !== 'menunggu_verifikasi') return false;
      if (activeTab === 'berhasil_ditransfer' && item.status !== 'dicairkan') return false;
      if (activeTab === 'kendala' && item.status !== 'kendala') return false;

      if (filters.method !== 'semua' && item.paymentMethod !== filters.method) return false;
      if (filters.status !== 'semua' && item.status !== filters.status) return false;

      if (filters.type !== 'semua') {
        const dur = item.rentalDuration.toLowerCase();
        if (filters.type === 'perpanjangan' && !dur.includes('perpanjang')) return false;
        if (filters.type === 'deposit' && !dur.includes('deposit')) return false;
        if (filters.type === 'sewa_baru' && (dur.includes('perpanjang') || dur.includes('deposit'))) return false;
      }

      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.tenantName.toLowerCase().includes(q) ||
        item.kosName.toLowerCase().includes(q) ||
        item.accountNumber.includes(q)
      );
    });
  }, [transactions, activeTab, search, filters]);

  const lastPage = Math.max(1, Math.ceil(filteredRows.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, lastPage);
  const pageItems = filteredRows.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleResetAndRefetch = () => {
    setActiveTab('semua');
    setSearch('');
    setFilters(INITIAL_FILTERS);
    setPage(1);
    refetch();
  };

  return (
    <AppShell>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.admin }, { label: 'Monitoring Transaksi & Escrow' }]} />
          <span className="inline-flex items-center gap-2 rounded-full bg-[#6CF8BB]/30 px-3.5 py-1 text-[11px] font-bold text-teal-900">
            <span className="size-1.5 rounded-full bg-emerald-600" />
            Rekonsiliasi Bank Otomatis Aktif (H2H Virtual Account)
          </span>
        </div>

        <section className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md bg-[#6CF8BB]/45 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-teal-950 uppercase">
                  ESCROW LEDGER HUB
                </span>
                <span className="text-[11px] font-medium text-muted">• ID Lisensi Escrow: ESC-KP-2025-JKT</span>
              </div>
              <h1 className="mt-2.5 text-2xl leading-tight font-extrabold tracking-tight text-ink sm:text-[32px]">
                Monitoring Transaksi &amp; Rekening Bersama (Escrow)
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-body">
                Pantau arus kas sewa kos masuk, verifikasi pencairan dana ke pemilik kos, dan rekonsiliasi pembayaran otomatis secara real-time.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 text-xs font-bold text-ink transition hover:bg-slate-100"
              >
                <Icon icon="material-symbols:account-balance-outline" className="size-4 text-brand-green" aria-hidden="true" />
                <span>Audit Rekonsiliasi Bank</span>
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-green px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-teal-900"
              >
                <Icon icon="material-symbols:download" className="size-4" aria-hidden="true" />
                <span>Unduh Laporan Keuangan (CSV/PDF)</span>
              </button>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metricCards.map((card) => (
            <div key={card.label} className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 shadow-xs">
              <div className="flex items-start justify-between gap-2">
                <span className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-brand-green">
                  <Icon icon={card.icon} className="size-5" aria-hidden="true" />
                </span>
                <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-bold', card.badgeClass)}>{card.badge}</span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-muted">{card.label}</p>
                {isLoading ? (
                  <div className="mt-1.5 h-8 w-40 animate-pulse rounded-lg bg-surface-mid" />
                ) : (
                  <p className={cn('mt-1 text-2xl font-extrabold tracking-tight', card.valueClass)}>{card.value}</p>
                )}
              </div>

              <div className="mt-3 text-[11px] text-muted">{card.footer}</div>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-brand-green" />
            </div>
          ))}
        </section>

        <div className="flex flex-wrap items-center gap-2">
          {statusTabs.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  setPage(1);
                }}
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-bold transition',
                  active ? 'bg-brand-green text-white shadow-xs' : 'border border-slate-200/80 bg-white text-body hover:bg-slate-50',
                )}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        {/* Bar Search & Tombol Filter */}
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Icon
              icon="material-symbols:search"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Cari ID Transaksi, nama penghuni, nama kos, nomor rekening..."
              className="w-full rounded-xl border border-slate-200 bg-surface-low/60 py-2.5 pr-4 pl-10 text-xs text-ink outline-none placeholder:text-muted focus:border-brand focus:bg-white"
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={handleResetAndRefetch}
                className="rounded-xl px-3 py-2 text-xs font-semibold text-muted transition hover:bg-slate-100 hover:text-ink"
              >
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              className={cn(
                'inline-flex items-center justify-between gap-4 rounded-xl border px-4 py-2.5 text-xs font-bold transition',
                activeFilterCount > 0
                  ? 'border-brand-green bg-teal-50/70 text-brand-green'
                  : 'border-slate-200 bg-white text-ink hover:bg-slate-50',
              )}
            >
              <span className="inline-flex items-center gap-2">
                <span>Filter</span>
                {activeFilterCount > 0 && (
                  <span className="flex size-4.5 items-center justify-center rounded-full bg-brand-green text-[10px] font-extrabold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </span>
              <Icon icon="material-symbols:keyboard-arrow-down-rounded" className="size-4.5 text-muted" aria-hidden="true" />
            </button>
          </div>
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200/80 bg-surface-low/60 text-[10px] font-extrabold tracking-wider text-muted uppercase">
                  <th className="px-5 py-4">ID &amp; WAKTU TRANSAKSI</th>
                  <th className="px-4 py-4">PENGHUNI &amp; UNIT KOS</th>
                  <th className="px-4 py-4">PEMILIK KOS</th>
                  <th className="px-4 py-4">NOMINAL</th>
                  <th className="px-4 py-4">METODE BAYAR</th>
                  <th className="px-4 py-4">STATUS ESCROW</th>
                  <th className="px-5 py-4 text-right">AKSI CEPAT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {isLoading ? (
                  Array.from({ length: 4 }, (_, i) => (
                    <tr key={i}>
                      <td colSpan={7} className="px-5 py-4">
                        <div className="h-10 animate-pulse rounded-xl bg-surface-mid" />
                      </td>
                    </tr>
                  ))
                ) : pageItems.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-12 text-center text-sm text-muted">
                      Tidak ada transaksi escrow yang sesuai dengan filter pencarian.
                    </td>
                  </tr>
                ) : (
                  pageItems.map((trx) => (
                    <tr key={trx.id} className="transition hover:bg-slate-50/70">
                      <td className="px-5 py-4 align-top">
                        <button
                          type="button"
                          onClick={() => setSelectedTrx(trx)}
                          className="font-extrabold text-brand-green hover:underline"
                        >
                          {trx.id}
                        </button>
                        <p className="mt-1 text-[11px] text-muted">{trx.dateTime}</p>
                      </td>

                      <td className="px-4 py-4 align-top">
                        <p className="font-bold text-ink">{trx.tenantName}</p>
                        <p className="mt-1 flex items-center gap-1 text-[11px] text-muted">
                          <Icon icon="material-symbols:home-work-outline" className="size-3.5 shrink-0 text-brand-green" aria-hidden="true" />
                          <span>
                            {trx.kosName} - {trx.roomLabel}
                          </span>
                        </p>
                      </td>

                      <td className="px-4 py-4 align-top">
                        <p className="font-semibold text-ink">{trx.ownerName}</p>
                        <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-extrabold text-slate-600">{trx.bankCode}</span>
                          <span>{trx.accountNumber}</span>
                        </p>
                      </td>

                      <td className="px-4 py-4 align-top">
                        <p className="font-extrabold text-ink">{formatRupiah(trx.rentAmount)}</p>
                        <p className="mt-1 text-[11px] font-medium text-emerald-700">Fee: {formatRupiah(trx.adminFee)}</p>
                      </td>

                      <td className="px-4 py-4 align-top">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-2.5 py-1.5 text-[11px] font-semibold text-ink">
                          <Icon
                            icon={trx.paymentMethod === 'QRIS Dinamis' ? 'material-symbols:qr-code-2' : 'material-symbols:account-balance-outline'}
                            className="size-3.5 text-brand-green"
                            aria-hidden="true"
                          />
                          {trx.paymentMethod}
                        </span>
                      </td>

                      <td className="px-4 py-4 align-top">
                        <EscrowStatusBadge status={trx.status} />
                        <p className="mt-1 text-[11px] text-muted">{trx.statusNote}</p>
                      </td>

                      <td className="px-5 py-4 text-right align-top">
                        <button
                          type="button"
                          onClick={() => setSelectedTrx(trx)}
                          aria-label={`Lihat rincian ${trx.id}`}
                          className="inline-flex size-8 items-center justify-center rounded-lg bg-sky-50 text-sky-600 transition hover:bg-sky-100"
                        >
                          <Icon icon="material-symbols:visibility-outline" className="size-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 px-5 py-3.5">
            <p className="text-xs text-muted">
              Menampilkan <strong className="font-bold text-ink">{filteredRows.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1} - {Math.min(currentPage * ITEMS_PER_PAGE, filteredRows.length)}</strong> dari{' '}
              <strong className="font-bold text-ink">{filteredRows.length}</strong> transaksi •{' '}
              <strong className="font-semibold text-body">Escrow Security: BI Regulated Sandbox</strong>
            </p>
            <Pagination page={currentPage} lastPage={lastPage} onChange={setPage} label="Halaman transaksi escrow" />
          </div>
        </section>
      </div>

      <TransactionFilterModal
        open={filterOpen}
        values={filters}
        onClose={() => setFilterOpen(false)}
        onApply={(next) => {
          setFilters(next);
          setPage(1);
        }}
      />

      <EscrowDetailModal transaction={selectedTrx} onClose={() => setSelectedTrx(null)} />
    </AppShell>
  );
}