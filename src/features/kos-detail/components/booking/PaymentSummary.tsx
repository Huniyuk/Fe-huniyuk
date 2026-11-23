import { Icon } from '@iconify/react';
import { formatRupiah } from '@/shared/utils/format-currency';

interface PaymentSummaryProps {
  durationLabel: string;
  rent: number;
  deposit: number;
  total: number;
}

const DEPOSIT_NOTE = 'Deposit dikembalikan penuh saat masa sewa selesai tanpa kerusakan.';
const row ='flex items-center justify-between gap-3 text-xs';

export function PaymentSummary({ durationLabel, rent, deposit, total }: PaymentSummaryProps) {
  return (
    <div className="flex flex-col gap-2 rounded-xl bg-surface-low p-3">
      <p className="text-2xs font-bold text-ink">Rincian Pembayaran Pertama</p>
      <p className={row}>
        <span className="text-body">Sewa Kamar ({durationLabel})</span>
        <span className="font-semibold text-ink">{formatRupiah(rent)}</span>
      </p>
      {deposit > 0 && (
        <p className={row}>
          <span className="flex items-center gap-1 text-body">
            Deposit Jaminan
            <span title={DEPOSIT_NOTE} className="flex cursor-help">
              <Icon icon="material-symbols:info-outline" className="size-3.5" aria-hidden="true" />
              <span className="sr-only">{DEPOSIT_NOTE}</span>
            </span>
          </span>
          <span className="font-semibold text-ink">{formatRupiah(deposit)}</span>
        </p>
      )}
      <p className={row}>
        <span className="text-body">Biaya Layanan &amp; Kebersihan</span>
        <span className="font-bold text-brand-green">GRATIS</span>
      </p>
      <p className="mt-1 flex items-center justify-between gap-3 border-t border-slate-200 pt-2.5">
        <span className="text-xs font-bold text-ink">Total Tagihan Awal</span>
        <span className="text-lg font-extrabold text-brand" aria-live="polite">
          {formatRupiah(total)}
        </span>
      </p>
    </div>
  );
}
