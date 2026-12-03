import { useEffect, useId, useRef } from 'react';
import { Icon } from '@iconify/react';
import { formatRupiah } from '@/shared/utils/format-currency';
import { EscrowStatusBadge } from '@/features/admin-dashboard/components/transactions/EscrowStatusBadge';
import type { EscrowTransaction } from '@/features/admin-dashboard/types/admin-transactions.type';

interface EscrowDetailModalProps {
  transaction: EscrowTransaction | null;
  onClose: () => void;
}

export function EscrowDetailModal({ transaction, onClose }: EscrowDetailModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (transaction && !dialog.open) dialog.showModal();
    if (!transaction && dialog.open) dialog.close();
  }, [transaction]);

  if (!transaction) return null;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby={titleId}
      className="m-auto w-[860px] max-w-[calc(100%-2rem)] overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-0 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] backdrop:bg-slate-900/50 backdrop:backdrop-blur-[2px] open:animate-[dialog-in_160ms_ease-out]"
    >
      <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
        {/* Header Modal */}
        <header className="flex items-start justify-between gap-4 px-7 pt-7 pb-5 sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <EscrowStatusBadge status={transaction.status} />
              <span className="text-xs font-bold text-brand-green">• H2H Settlement</span>
            </div>
            <h2 id={titleId} className="mt-2.5 text-[22px] leading-tight font-extrabold tracking-tight text-ink">
              Rincian Transaksi Escrow
            </h2>
            <p className="mt-1 text-[13px] text-muted">
              ID Transaksi: <strong className="font-bold text-ink">{transaction.id}</strong> • {transaction.dateTime}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Cetak rincian transaksi"
              className="flex size-9 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 hover:text-ink"
            >
              <Icon icon="material-symbols:print-outline" className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal"
              className="flex size-9 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 hover:text-ink"
            >
              <Icon icon="material-symbols:close" className="size-5" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="border-t border-slate-100" />

        {/* Body Modal */}
        <div className="flex flex-col gap-6 overflow-y-auto px-7 py-6 sm:px-8">
          {/* Kartu Ringkasan Nominal & Metode Pembayaran */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-emerald-200/70 bg-gradient-to-r from-[#F0FAF5] via-[#F5FCF8] to-[#EEF9F3] p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold tracking-wider text-muted uppercase">TOTAL DIBAYAR PENGHUNI</p>
              <p className="mt-1.5 text-[26px] leading-none font-extrabold tracking-tight text-ink">{formatRupiah(transaction.totalPaid)}</p>
              <p className="mt-2 text-xs text-muted">
                Sewa Bulanan: <strong className="font-bold text-body">{formatRupiah(transaction.rentAmount)}</strong> •
              </p>
            </div>

            <div className="hidden h-16 w-px shrink-0 bg-emerald-200/80 sm:block" />

            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold tracking-wider text-brand-green uppercase">DANA DITAMPUNG DI ESCROW</p>
              <p className="mt-1.5 text-[26px] leading-none font-extrabold tracking-tight text-brand-green">{formatRupiah(transaction.rentAmount)}</p>
              <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-emerald-700">
                <Icon icon="material-symbols:check-circle-outline" className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span className="leading-snug">{transaction.escrowSubtitle}</span>
              </p>
            </div>

            <div className="w-full shrink-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs sm:w-[205px]">
              <p className="text-[11px] font-medium text-muted">Metode Pembayaran:</p>
              <p className="mt-2 flex items-center gap-2 text-[13px] font-extrabold text-ink">
                <Icon
                  icon={transaction.paymentMethod === 'QRIS Dinamis' ? 'material-symbols:qr-code-2' : 'material-symbols:account-balance-outline'}
                  className="size-4.5 shrink-0 text-brand-green"
                  aria-hidden="true"
                />
                <span>{transaction.paymentMethod}</span>
              </p>
              <p className="mt-2.5 text-[11px] leading-relaxed text-muted">Ref: {transaction.paymentRef}</p>
            </div>
          </div>

          {/* Grid 2 Kolom: Data Penyewa & Penerima Dana */}
          <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
            {/* Kartu Kiri: Data Penyewa */}
            <section className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <h3 className="flex items-center gap-2 whitespace-nowrap text-[14px] font-extrabold text-ink">
                  <Icon icon="material-symbols:person-outline" className="size-5 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>Data Penyewa / Penghuni</span>
                </h3>
                <span className="shrink-0 whitespace-nowrap rounded-lg bg-emerald-100/75 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                  KTP Verified
                </span>
              </div>

              <dl className="mt-4 flex flex-col gap-4 text-[13px]">
                <div className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 whitespace-nowrap text-muted">Nama Lengkap:</dt>
                  <dd className="text-right font-bold text-ink">{transaction.tenantName}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 whitespace-nowrap text-muted">Properti &amp; Unit:</dt>
                  <dd className="text-right">
                    <span className="block font-bold text-ink">{transaction.kosName}</span>
                    <span className="mt-0.5 block text-[11.5px] text-muted">{transaction.roomType}</span>
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 whitespace-nowrap text-muted">Durasi Sewa:</dt>
                  <dd className="text-right whitespace-nowrap font-bold text-ink">{transaction.rentalDuration}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 whitespace-nowrap text-muted">Status Check-in:</dt>
                  <dd className="text-right">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap font-bold text-emerald-700">
                      <Icon icon="material-symbols:check-circle-outline" className="size-4 shrink-0" aria-hidden="true" />
                      {transaction.checkinStatus}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] text-muted">{transaction.checkinTime}</span>
                  </dd>
                </div>
              </dl>
            </section>

            {/* Kartu Kanan: Penerima Dana (Pemilik Kos) */}
            <section className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <h3 className="flex items-center gap-2 whitespace-nowrap text-[14px] font-extrabold text-ink">
                  <Icon icon="material-symbols:account-balance-outline" className="size-5 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>Penerima Dana (Pemilik Kos)</span>
                </h3>
                <span className="shrink-0 whitespace-nowrap rounded-lg bg-[#6CF8BB]/50 px-2.5 py-1 text-[11px] font-bold text-teal-950">
                  Mitra Prioritas
                </span>
              </div>

              <dl className="mt-4 flex flex-col gap-4 text-[13px]">
                <div className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 whitespace-nowrap text-muted">Nama Pemilik:</dt>
                  <dd className="text-right whitespace-nowrap font-bold text-ink">{transaction.ownerName}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 whitespace-nowrap text-muted">Rekening Tujuan:</dt>
                  <dd className="text-right">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-extrabold text-brand-green">
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-extrabold text-slate-600">{transaction.bankCode}</span>
                      {transaction.accountNumber}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] text-muted">a.n. {transaction.accountHolder}</span>
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 whitespace-nowrap text-muted">Metode Transfer:</dt>
                  <dd className="text-right whitespace-nowrap font-bold text-ink">{transaction.transferMethod}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 whitespace-nowrap text-muted">Validasi Bank:</dt>
                  <dd className="text-right">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap font-bold text-emerald-700">
                      <Icon icon="material-symbols:check-circle-outline" className="size-4 shrink-0" aria-hidden="true" />
                      {transaction.kycStatus}
                    </span>
                    <span className="mt-0.5 block whitespace-nowrap text-[11.5px] text-muted">{transaction.kycNote}</span>
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        </div>

        {/* Footer Modal */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 bg-surface-low/80 px-7 py-4 sm:px-8">
          <p className="flex items-center gap-2 text-xs text-muted">
            <Icon icon="material-symbols:lock-outline" className="size-4 text-brand-green" aria-hidden="true" />
            <span>Dilindungi enkripsi 256-bit &amp; Regulasi Escrow Bank Indonesia</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-200/75 px-6 py-2.5 text-xs font-bold text-ink transition hover:bg-slate-300/80"
          >
            Tutup
          </button>
        </footer>
      </div>
    </dialog>
  );
}