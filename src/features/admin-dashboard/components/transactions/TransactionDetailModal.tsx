import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { formatRupiah } from '@/shared/utils/format-currency';
import { formatDateLong, formatTime } from '@/shared/utils/date';
import { TxStatusBadge } from '@/features/admin-dashboard/components/transactions/TxStatusBadge';
import type { AdminTransaction } from '@/features/admin-dashboard/types/admin-transactions.type';

const when = (v: string | null) => {
  const parts = [formatDateLong(v), formatTime(v)].filter(Boolean);
  return parts.length ? parts.join(', ') : '-';
};

function Section({ icon, title, rows }: { icon: string; title: string; rows: [string, ReactNode][] }) {
  return (
    <section className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5">
      <h3 className="flex items-center gap-2 border-b border-slate-100 pb-3 text-sm font-extrabold text-ink">
        <Icon icon={icon} className="size-5 text-brand-green" aria-hidden="true" />
        {title}
      </h3>
      <dl className="mt-3 flex flex-col gap-3 text-[13px]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-start justify-between gap-3">
            <dt className="shrink-0 text-muted">{k}</dt>
            <dd className="text-right font-semibold break-words text-ink">{v || '-'}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function TransactionDetailModal({ tx, onClose }: { tx: AdminTransaction | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (tx && !d.open) d.showModal();
    if (!tx && d.open) d.close();
  }, [tx]);

  if (!tx) return null;
  const start = formatDateLong(tx.periodStart);
  const end = formatDateLong(tx.periodEnd);
  const period = start && end ? `${start} – ${end}` : (start ?? end ?? null);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby={titleId}
      className="m-auto w-[820px] max-w-[calc(100%-2rem)] overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-0 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] backdrop:bg-slate-900/50 open:animate-[dialog-in_160ms_ease-out]"
    >
      <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
        <header className="flex items-start justify-between gap-4 px-7 pt-7 pb-5">
          <div className="min-w-0">
            <TxStatusBadge status={tx.status} />
            <h2 id={titleId} className="mt-2.5 text-[22px] font-extrabold text-ink">
              Rincian Transaksi
            </h2>
            <p className="mt-1 text-[13px] break-all text-muted">
              Order ID: <strong className="text-ink">{tx.orderId}</strong>
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => window.print()} aria-label="Cetak rincian transaksi" className="flex size-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100">
              <Icon icon="material-symbols:print-outline" className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={onClose} aria-label="Tutup" className="flex size-9 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100">
              <Icon icon="material-symbols:close" className="size-5" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="flex flex-col gap-5 overflow-y-auto border-t border-slate-100 px-7 py-6">
          <div className="flex flex-col gap-4 rounded-2xl border border-emerald-200/70 bg-[#F0FAF5] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-muted uppercase">Nominal Tagihan</p>
              <p className="mt-1 text-[26px] font-extrabold text-ink">{formatRupiah(tx.amount)}</p>
              <p className="mt-1 text-xs text-muted">Status Midtrans: {tx.rawStatus}</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:w-60">
              <p className="text-[11px] text-muted">Metode Pembayaran</p>
              <p className="mt-1 text-[13px] font-extrabold text-ink">{tx.method}</p>
              {tx.vaNumber && <p className="mt-1 font-mono text-xs break-all text-body">{['VA', tx.bank, tx.vaNumber].filter(Boolean).join(' ')}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
            <Section
              icon="material-symbols:person-outline"
              title="Penghuni & Tagihan"
              rows={[
                ['Nama', tx.tenantName],
                ['Email', tx.tenantEmail],
                ['No. HP', tx.tenantPhone],
                ['No. Tagihan', tx.invoiceNo],
                ['Kamar', tx.room],
                ['Periode Sewa', period],
              ]}
            />
            <Section
              icon="material-symbols:home-work-outline"
              title="Kos & Waktu"
              rows={[
                ['Kos', tx.kosName],
                ['Alamat', tx.kosAddress],
                ['Pemilik', tx.ownerName],
                ['Dibuat', when(tx.createdAt)],
                ['Batas Bayar', when(tx.expiresAt)],
                ['Dibayar', when(tx.paidAt)],
              ]}
            />
          </div>
        </div>

        <footer className="flex justify-end border-t border-slate-200/70 bg-surface-low/80 px-7 py-4">
          <button type="button" onClick={onClose} className="rounded-xl bg-slate-200/75 px-6 py-2.5 text-xs font-bold text-ink transition hover:bg-slate-300/80">
            Tutup
          </button>
        </footer>
      </div>
    </dialog>
  );
}
