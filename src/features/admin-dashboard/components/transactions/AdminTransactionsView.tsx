import { useMemo, useState } from 'react';
import { Icon } from '@iconify/react';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { WelcomeBanner, bannerActionClass } from '@/shared/components/layout/WelcomeBanner';
import { Pagination } from '@/shared/components/ui/Pagination';
import { PATHS } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { useAdminTransactions } from '@/features/admin-dashboard/hooks/useAdminTransactions';
import { TransactionTable } from '@/features/admin-dashboard/components/transactions/TransactionTable';
import { TransactionDetailModal } from '@/features/admin-dashboard/components/transactions/TransactionDetailModal';
import { TransactionFilterModal } from '@/features/admin-dashboard/components/transactions/TransactionFilterModal';
import { inPeriod } from '@/features/admin-dashboard/utils/tx-period';
import type { AdminTransaction, TxFilters, TxTab } from '@/features/admin-dashboard/types/admin-transactions.type';

const PER_PAGE = 10;
const n = new Intl.NumberFormat('id-ID');

const TABS: { key: TxTab; label: string }[] = [
  { key: 'semua', label: 'Semua Transaksi' },
  { key: 'pending', label: 'Menunggu Pembayaran' },
  { key: 'lunas', label: 'Lunas' },
  { key: 'gagal', label: 'Kedaluwarsa / Batal' },
];

export function AdminTransactionsView() {
  const { transactions, summary, isLoading, isFetching, error, refetch } = useAdminTransactions();
  const [tab, setTab] = useState<TxTab>('semua');
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<TxFilters>({ period: 'semua', method: 'semua' });
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<AdminTransaction | null>(null);

  const methods = useMemo(() => [...new Set(transactions.map((t) => t.method))].sort(), [transactions]);
  const counts = useMemo(
    () => ({
      semua: transactions.length,
      pending: transactions.filter((t) => t.status === 'pending').length,
      lunas: transactions.filter((t) => t.status === 'lunas').length,
      gagal: transactions.filter((t) => t.status === 'gagal').length,
    }),
    [transactions],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter(
      (t) =>
        (tab === 'semua' || t.status === tab) &&
        (filters.method === 'semua' || t.method === filters.method) &&
        inPeriod(t.createdAt, filters.period) &&
        (!q || `${t.orderId} ${t.tenantName} ${t.kosName} ${t.ownerName ?? ''} ${t.invoiceNo ?? ''} ${t.vaNumber ?? ''}`.toLowerCase().includes(q)),
    );
  }, [transactions, tab, filters, search]);
  const activeFilters = Number(filters.period !== 'semua') + Number(filters.method !== 'semua');

  const lastPage = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, lastPage);
  const rows = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const reset = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setPage(1);
  };

  const cards = [
    { icon: 'material-symbols:receipt-long-outline', label: 'Total Transaksi', value: n.format(summary?.total ?? 0), note: 'Semua instruksi bayar yang dibuat' },
    { icon: 'material-symbols:check-circle-outline', label: 'Lunas', value: formatRupiah(summary?.paidAmount ?? 0), note: `${n.format(summary?.paidCount ?? 0)} transaksi lunas` },
    { icon: 'material-symbols:schedule-outline', label: 'Menunggu Pembayaran', value: formatRupiah(summary?.pendingAmount ?? 0), note: `${n.format(summary?.pendingCount ?? 0)} transaksi` },
    { icon: 'material-symbols:error-outline', label: 'Kedaluwarsa / Batal', value: n.format(summary?.failedCount ?? 0), note: 'Perlu dibuat ulang oleh penghuni' },
  ];

  return (
    <AppShell>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-3">
          <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.admin }, { label: 'Monitoring Transaksi' }]} />
          <WelcomeBanner
            eyebrow={
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-aqua px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-on-aqua uppercase">
                  ESCROW LEDGER HUB
                </span>
                <span className="text-[11px] font-medium text-white/85">• ID Lisensi Escrow: ESC-HY-2025-JKT</span>
              </div>
            }
            title="Monitoring Transaksi & Rekening Bersama (Escrow)"
            description="Pantau arus kas sewa kos masuk, verifikasi pencairan dana ke pemilik kos, dan rekonsiliasi pembayaran otomatis secara real-time."
            actions={
              <button
                type="button"
                disabled={filtered.length === 0}
                onClick={() => {
                  const csv = [
                    ['Order ID', 'Tanggal', 'Penghuni', 'Kos', 'Pemilik', 'Nominal', 'Metode', 'Status'],
                    ...filtered.map((t) => [t.orderId, t.createdAt ?? '-', t.tenantName, t.kosName, t.ownerName ?? '-', String(t.amount), t.method, t.status]),
                  ]
                    .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
                    .join('\n');
                  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
                  const a = Object.assign(document.createElement('a'), { href: url, download: 'transaksi-huniyuk.csv' });
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className={bannerActionClass.primary}
              >
                <Icon icon="material-symbols:download" className="size-4" aria-hidden="true" />
                Unduh Laporan Keuangan (CSV)
              </button>
            }
          />
        </div>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((c) => (
            <div key={c.label} className="relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 shadow-xs">
              <span className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-brand-green">
                <Icon icon={c.icon} className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-xs font-medium text-muted">{c.label}</p>
              {summary ? <p className="mt-1 text-2xl font-extrabold tracking-tight text-ink">{c.value}</p> : <div className="mt-1.5 h-8 w-32 animate-pulse rounded-lg bg-surface-mid" />}
              <p className="mt-2 text-[11px] text-muted">{c.note}</p>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-brand-green" />
            </div>
          ))}
        </section>

        <div className="flex flex-wrap items-center gap-2">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              aria-pressed={tab === t.key}
              onClick={() => reset(setTab)(t.key)}
              className={cn('rounded-full px-4 py-2 text-xs font-bold transition', tab === t.key ? 'bg-brand-green text-white shadow-xs' : 'border border-slate-200/80 bg-white text-body hover:bg-slate-50')}
            >
              {t.label} ({counts[t.key]})
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-xs lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Cari transaksi</span>
            <Icon icon="material-symbols:search" className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => reset(setSearch)(e.target.value)}
              placeholder="Cari order ID, penghuni, kos, nomor tagihan, atau nomor VA..."
              className="w-full rounded-xl border border-slate-200 bg-surface-low/60 py-2.5 pr-4 pl-10 text-xs text-ink outline-none placeholder:text-muted focus:border-brand focus:bg-white"
            />
          </label>
          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-ink transition hover:bg-slate-50"
          >
            <Icon icon="material-symbols:tune" className="size-4 text-brand-green" aria-hidden="true" />
            Filter{activeFilters > 0 && ` (${activeFilters})`}
          </button>
          <button type="button" onClick={refetch} aria-label="Muat ulang data transaksi" className="flex size-9 items-center justify-center self-end rounded-xl border border-slate-200 bg-white text-body transition hover:bg-slate-50 lg:self-auto">
            <Icon icon="material-symbols:refresh" className={cn('size-4.5', isFetching && 'animate-spin text-brand-green')} aria-hidden="true" />
          </button>
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-xs">
          <TransactionTable
            rows={rows}
            loading={isLoading}
            emptyText={error ? getErrorMessage(error) : 'Tidak ada transaksi yang sesuai dengan filter.'}
            onOpen={setSelected}
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 px-5 py-3.5">
            <p className="text-xs text-muted">
              Menampilkan <strong className="text-ink">{rows.length}</strong> dari <strong className="text-ink">{filtered.length}</strong> transaksi
            </p>
            <Pagination page={current} lastPage={lastPage} onChange={setPage} label="Halaman transaksi" />
          </div>
        </section>
      </div>

      <TransactionDetailModal tx={selected} onClose={() => setSelected(null)} />
      {filterOpen && <TransactionFilterModal values={filters} methods={methods} onClose={() => setFilterOpen(false)} onApply={reset(setFilters)} />}
    </AppShell>
  );
}
