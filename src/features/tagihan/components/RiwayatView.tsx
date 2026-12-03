import { useEffect, useState, type ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { AppShell } from '@/features/account';
import { RiwayatMetrics } from '@/features/tagihan/components/RiwayatMetrics';
import { RiwayatTable } from '@/features/tagihan/components/RiwayatTable';
import { RiwayatToolbar } from '@/features/tagihan/components/RiwayatToolbar';
import { RiwayatPagination } from '@/features/tagihan/components/RiwayatPagination';
import { RiwayatFilterModal } from '@/features/tagihan/components/RiwayatFilterModal';
import { exportRiwayatCsv } from '@/features/tagihan/components/riwayat-export';
import { usePrintKuitansi } from '@/features/tagihan/hooks/usePrintKuitansi';
import { useRiwayatFilters } from '@/features/tagihan/hooks/useRiwayatFilters';
import type { Tagihan } from '@/features/tagihan/types/tagihan.type';

export function RiwayatView() {
  const r = useRiwayatFilters();
  const { isPending, isError, error, refetch, isRefetching, isPlaceholderData } = r.query;
  const kuitansi = usePrintKuitansi();
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    document.title = 'Riwayat Pembayaran | HuniYuk';
  }, []);

  const onDownload = (t: Tagihan) => kuitansi.print(t.id);

  let content: ReactNode;
  if (isPending) {
    content = (
      <div role="status" aria-label="Memuat riwayat" className="flex flex-col gap-3">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-16 animate-pulse rounded-xl bg-surface-mid" />
        ))}
      </div>
    );
  } else if (isError) {
    content = (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <Icon icon="material-symbols:cloud-off-outline" className="size-10 text-brand" aria-hidden="true" />
        <p className="text-sm font-semibold text-ink">Gagal memuat riwayat pembayaran</p>
        <p className="text-2xs text-body">{getErrorMessage(error)}</p>
        <Button variant="brand" onClick={() => void refetch()} disabled={isRefetching}>
          {isRefetching ? 'Memuat…' : 'Coba Lagi'}
        </Button>
      </div>
    );
  } else if (r.visible.length === 0) {
    content = (
      <div className="flex flex-col items-center gap-2 py-12 text-center">
        <Icon icon="material-symbols:receipt-long-outline" className="size-10 text-subtle" aria-hidden="true" />
        <p className="text-sm font-semibold text-ink">{r.filtered ? 'Tidak ada transaksi yang cocok dengan filter' : 'Belum ada riwayat pembayaran'}</p>
        <p className="text-2xs text-body">Transaksi yang sudah dibayar akan tercatat otomatis di sini.</p>
      </div>
    );
  } else {
    content = (
      <div className={cn('transition-opacity', isPlaceholderData && 'opacity-60')}>
        <RiwayatTable items={r.visible} onDownload={onDownload} downloadingId={kuitansi.pendingId} />
      </div>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1296px] flex-col gap-8 px-4 py-8 sm:px-8 lg:py-10">
        <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.tenant }, { label: 'Tagihan & Pembayaran', to: PATHS.tenantBilling }, { label: 'Riwayat Transaksi & Kuitansi' }]} />

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-[692px] flex-col gap-3">
            <span className="flex w-fit items-center gap-1.5 rounded-full bg-mint-bright/40 px-3 py-1 text-2xs font-semibold tracking-label text-brand-green">
              <Icon icon="material-symbols:verified-outline" className="size-3.5" aria-hidden="true" />
              DOKUMEN KEUANGAN SAH &amp; TERVERIFIKASI
            </span>
            <h1 className="text-2xl leading-tight font-extrabold text-ink sm:text-[32px]">Riwayat Transaksi &amp; Kuitansi Pembayaran</h1>
            <p className="text-sm leading-6 text-body">
              Arsip lengkap bukti pembayaran sewa kos, kuitansi digital berkode QR resmi, dan visualisasi pengeluaran hunian Anda secara terpadu.
            </p>
          </div>
          <Button variant="brand" onClick={() => exportRiwayatCsv(r.visible, r.filters.tahun)} disabled={r.visible.length === 0}>
            <Icon icon="material-symbols:download" className="size-5" aria-hidden="true" />
            Unduh Rekap Tahunan (PDF/Excel)
          </Button>
        </div>

        <RiwayatMetrics year={r.filters.tahun} {...r.metrics} loading={isPending} />

        <Card className="flex flex-col gap-5 p-5 sm:p-6">
          <RiwayatToolbar
            filters={r.filters}
            onChange={r.update}
            searchInput={r.searchInput}
            onSearchInput={r.setSearchInput}
            counts={r.counts}
            activeFilterCount={r.activeFilterCount}
            onOpenFilter={() => setFilterOpen(true)}
          />
          {content}
        </Card>

        {!isPending && !isError && r.lastPage > 1 && <RiwayatPagination page={r.page} lastPage={r.lastPage} onPage={(page) => r.update({ page })} />}
      </div>

      <RiwayatFilterModal key={filterOpen ? 'open' : 'closed'} open={filterOpen} filters={r.filters} onClose={() => setFilterOpen(false)} onApply={r.update} />
    </AppShell>
  );
}