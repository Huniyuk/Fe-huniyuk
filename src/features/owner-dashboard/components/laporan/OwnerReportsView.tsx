import { useState } from 'react';
import { Icon } from '@iconify/react';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { Pagination } from '@/shared/components/ui/Pagination';
import { PATHS } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { useOwnerReports } from '@/features/owner-dashboard/hooks/useOwnerReports';
import { ReportCard } from '@/features/owner-dashboard/components/laporan/ReportCard';
import { ReportToolbar } from '@/features/owner-dashboard/components/laporan/ReportToolbar';
import { ReportFilterModal } from '@/features/owner-dashboard/components/laporan/ReportFilterModal';
import { ReportDialogs } from '@/features/owner-dashboard/components/laporan/ReportDialogs';
import type { ReportDialog } from '@/features/owner-dashboard/types/owner-report.type';

const headBtn = 'flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition';

export function OwnerReportsView() {
  const r = useOwnerReports();
  const [dialog, setDialog] = useState<ReportDialog>(null);
  const [filterOpen, setFilterOpen] = useState(false);

  let body;
  if (r.query.isPending) {
    body = (
      <div role="status" aria-label="Memuat laporan" className="flex flex-col gap-4">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-56 animate-pulse rounded-2xl bg-white" />
        ))}
      </div>
    );
  } else if (r.query.error) {
    body = (
      <div className="flex flex-col items-center gap-2 rounded-2xl bg-white p-10 text-center">
        <p className="font-semibold text-ink">Gagal memuat laporan</p>
        <p className="text-xs text-muted">{getErrorMessage(r.query.error)}</p>
        <button type="button" onClick={() => void r.query.refetch()} className="text-sm font-semibold text-brand hover:underline">
          Coba Lagi
        </button>
      </div>
    );
  } else if (r.pageItems.length === 0) {
    body = (
      <div className="flex flex-col items-center gap-2 rounded-2xl bg-white p-10 text-center">
        <Icon icon="material-symbols:inbox-outline" className="size-10 text-subtle" aria-hidden="true" />
        <p className="font-semibold text-ink">{r.total === 0 ? 'Belum ada laporan kerusakan' : 'Tidak ada laporan yang cocok'}</p>
        <p className="text-xs text-muted">{r.total === 0 ? 'Laporan dari penghuni akan muncul di sini.' : 'Coba ubah tab, kategori, atau kata kunci pencarian.'}</p>
      </div>
    );
  } else {
    body = (
      <MotionGroup className="flex flex-col gap-4">
        {r.pageItems.map((item, i) => (
          <MotionItem key={item.id} index={i}>
            <ReportCard
              r={item}
              busy={dialog?.report.id === item.id}
              onReject={() => setDialog({ kind: 'reject', report: item })}
              onAssign={() => setDialog({ kind: 'assign', report: item })}
              onComplete={() => setDialog({ kind: 'complete', report: item })}
            />
          </MotionItem>
        ))}
      </MotionGroup>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1080px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.owner }, { label: 'Laporan Kerusakan' }]} />
            <h1 className="text-2xl font-extrabold text-ink sm:text-title">Manajemen & Penanganan Laporan Kerusakan</h1>
            <p className="max-w-2xl text-sm text-body">Tinjau keluhan penghuni, tugaskan teknisi, dan pantau proses perbaikan fasilitas kos hingga tuntas.</p>
          </div>
          <div className="flex flex-wrap gap-2 print:hidden">
            <button type="button" onClick={() => window.print()} className={cn(headBtn, 'bg-white text-ink shadow-xs hover:bg-surface-low')}>
              <Icon icon="material-symbols:print-outline" className="size-5" aria-hidden="true" />
              Cetak Rekap Laporan
            </button>
            <button type="button" onClick={() => setFilterOpen(true)} className={cn(headBtn, 'bg-brand text-white hover:brightness-110')}>
              <Icon icon="material-symbols:filter-list" className="size-5" aria-hidden="true" />
              Filter Kategori Kerusakan
            </button>
          </div>
        </div>

        <ReportToolbar
          tab={r.tab}
          onTab={r.setTab}
          counts={r.counts}
          search={r.searchInput}
          onSearch={r.setSearchInput}
          kategori={r.kategori}
          onOpenFilter={() => setFilterOpen(true)}
        />

        {body}

        <Pagination page={r.page} lastPage={r.lastPage} onChange={r.setPage} label="Halaman laporan" className="justify-center" />
      </div>
      <ReportDialogs dialog={dialog} onClose={() => setDialog(null)} />
      <ReportFilterModal key={filterOpen ? 'open' : 'closed'} open={filterOpen} kategori={r.kategori} onClose={() => setFilterOpen(false)} onApply={r.setKategori} />
    </AppShell>
  );
}
