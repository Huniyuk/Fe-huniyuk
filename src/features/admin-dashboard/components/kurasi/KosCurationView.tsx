import { useState } from 'react';
import { Icon } from '@iconify/react';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { ResultDialog } from '@/shared/components/feedback/dialogs';
import { Pagination } from '@/shared/components/ui/Pagination';
import { PATHS } from '@/shared/config/paths';
import { getErrorMessage, notifyApiError } from '@/shared/utils/error-handler';
import { curationCsv } from '@/features/admin-dashboard/api/curation.mapper';
import { useKosCuration } from '@/features/admin-dashboard/hooks/useKosCuration';
import { useVerifyKos } from '@/features/admin-dashboard/hooks/useAdminDashboard';
import { CurationToolbar } from '@/features/admin-dashboard/components/kurasi/CurationToolbar';
import { CurationRow } from '@/features/admin-dashboard/components/kurasi/CurationRow';
import { CurationReviewDialog } from '@/features/admin-dashboard/components/kurasi/CurationReviewDialog';
import type { CurationDecision, CurationRowData } from '@/features/admin-dashboard/types/admin-curation.type';

const RESULT: Record<CurationDecision, { title: string; text: string; variant: 'secured' | 'saved' | 'deleted' }> = {
  terverifikasi: { title: 'Kos Terverifikasi!', text: 'Listing sudah tampil di katalog publik HuniYuk.', variant: 'secured' },
  perlu_revisi: { title: 'Permintaan Revisi Terkirim', text: 'Pemilik kos akan melengkapi data sesuai catatan Anda.', variant: 'saved' },
  ditolak: { title: 'Listing Ditolak', text: 'Status listing diperbarui menjadi ditolak.', variant: 'deleted' },
};

const clock = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' });

function downloadCsv(content: string) {
  const url = URL.createObjectURL(new Blob(['﻿', content], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `listing-kos-${new Date().toISOString().slice(0, 10)}.csv` });
  a.click();
  URL.revokeObjectURL(url);
}

export function KosCurationView() {
  const c = useKosCuration();
  const verify = useVerifyKos();
  const [review, setReview] = useState<CurationRowData | null>(null);
  const [done, setDone] = useState<CurationDecision | null>(null);

  const decide = (decision: CurationDecision, note: string) => {
    const kos = c.raw.find((k) => k.id === review?.id);
    if (!kos) return;
    verify.mutate(
      { kos, status: decision, catatan: note },
      {
        onSuccess: () => {
          setReview(null);
          setDone(decision);
        },
        onError: notifyApiError,
      },
    );
  };

  let body;
  if (c.query.isPending) {
    body = <div role="status" aria-label="Memuat listing" className="h-72 animate-pulse rounded-xl bg-surface-low" />;
  } else if (c.query.error) {
    body = (
      <div className="flex flex-col items-center gap-2 rounded-xl bg-surface-low p-10 text-center">
        <p className="font-semibold text-ink">Gagal memuat listing kos</p>
        <p className="text-xs text-muted">{getErrorMessage(c.query.error)}</p>
        <button type="button" onClick={() => void c.query.refetch()} className="text-sm font-semibold text-brand hover:underline">
          Coba Lagi
        </button>
      </div>
    );
  } else if (c.pageItems.length === 0) {
    body = <p className="rounded-xl bg-surface-low p-10 text-center text-sm text-muted">Tidak ada listing kos pada status atau filter ini.</p>;
  } else {
    body = (
      <div className="-mx-5 overflow-x-auto sm:mx-0">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-surface-low text-xs font-semibold text-ink">
            <tr>
              <th scope="col" className="rounded-l-xl py-4 pr-4 pl-4">Properti & Detail Kos</th>
              <th scope="col" className="py-4 pr-4">Pemilik (Owner)</th>
              <th scope="col" className="py-4 pr-4">Kelengkapan Dokumen & Foto</th>
              <th scope="col" className="py-4 pr-4">Status Kurasi</th>
              <th scope="col" className="rounded-r-xl py-4 pr-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {c.pageItems.map((r) => (
              <CurationRow key={r.id} r={r} onReview={() => setReview(r)} />
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-3xl flex-col gap-2">
            <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.admin }, { label: 'Manajemen Kemitraan', to: `${PATHS.admin}#kemitraan` }, { label: 'Verifikasi Properti Kos' }]} />
            <h1 className="text-2xl font-extrabold text-ink sm:text-title">Verifikasi & Kurasi Properti Kos</h1>
            <p className="text-sm text-body">
              Tinjau pendaftaran listing kos baru, periksa keabsahan bukti kepemilikan bangunan/sertifikat, foto kamar, serta kelayakan fasilitas sebelum dipublikasikan di platform HuniYuk.
            </p>
          </div>
          <button
            type="button"
            disabled={c.visible.length === 0}
            onClick={() => downloadCsv(curationCsv(c.visible))}
            className="flex items-center justify-center gap-2 self-start rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-xs transition hover:bg-surface-low disabled:opacity-50 lg:self-auto"
          >
            <Icon icon="material-symbols:download" className="size-5" aria-hidden="true" />
            Ekspor Data Listing (CSV)
          </button>
        </div>

        <section aria-labelledby="kurasi-title" className="flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="kurasi-title" className="text-lg font-bold text-ink sm:text-xl">
              Daftar Antrean Kurasi & Verifikasi Properti Kos
            </h2>
            {c.query.dataUpdatedAt > 0 && <p className="text-2xs text-muted">Pembaruan real-time • {clock.format(c.query.dataUpdatedAt)} WIB</p>}
          </div>
          <CurationToolbar
            tab={c.tab}
            onTab={c.setTab}
            counts={c.counts}
            search={c.searchInput}
            onSearch={c.setSearchInput}
            filters={c.filters}
            onFilter={c.setFilter}
            options={c.options}
          />
          {body}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-body">
              Menampilkan {c.page} dari {c.lastPage} halaman
            </p>
            <Pagination page={c.page} lastPage={c.lastPage} onChange={c.setPage} label="Halaman listing kos" />
          </div>
        </section>
      </div>

      {review && <CurationReviewDialog key={review.id} row={review} loading={verify.isPending} onClose={() => setReview(null)} onSubmit={decide} />}
      {done && <ResultDialog open onClose={() => setDone(null)} variant={RESULT[done].variant} title={RESULT[done].title} description={RESULT[done].text} />}
    </AppShell>
  );
}
