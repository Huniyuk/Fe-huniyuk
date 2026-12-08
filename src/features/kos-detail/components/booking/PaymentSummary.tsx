import { formatRupiah } from '@/shared/utils/format-currency';
import type { PriceSimulation } from '@/features/kos-detail/types/kos-detail.type';

interface PaymentSummaryProps {
  durationLabel: string;
  simulation: PriceSimulation | null;
  fallbackRent: number;
  loading: boolean;
}

const row = 'flex items-center justify-between gap-3 text-xs';

export function PaymentSummary({ durationLabel, simulation, fallbackRent, loading }: PaymentSummaryProps) {
  const s = simulation;
  const lines: [string, number][] = s
    ? ([
        [`Sewa Kamar (${durationLabel})`, s.rent],
        [`Listrik & Air (${s.people} orang)`, s.utilities],
        ['Kebersihan & Keamanan', s.cleaning],
        ['Diskon', -s.discount],
      ] as [string, number][]).filter(([, v], i) => i === 0 || v !== 0)
    : [[`Sewa Kamar (${durationLabel})`, fallbackRent]];
  const total = s?.total ?? fallbackRent;

  return (
    <div className="flex flex-col gap-2 rounded-xl bg-surface-low p-3" aria-busy={loading}>
      <p className="text-2xs font-bold text-ink">Rincian Pembayaran Pertama</p>
      {lines.map(([label, v]) => (
        <p key={label} className={row}>
          <span className="text-body">{label}</span>
          <span className={v < 0 ? 'font-semibold text-brand-green' : 'font-semibold text-ink'}>{v < 0 ? `- ${formatRupiah(-v)}` : formatRupiah(v)}</span>
        </p>
      ))}
      <p className="mt-1 flex items-center justify-between gap-3 border-t border-slate-200 pt-2.5">
        <span className="text-xs font-bold text-ink">Total Tagihan Awal</span>
        <span className={loading ? 'text-lg font-extrabold text-brand opacity-60' : 'text-lg font-extrabold text-brand'} aria-live="polite">
          {formatRupiah(total)}
        </span>
      </p>
      <p className="text-[10px] text-muted">Dihitung oleh sistem HuniYuk. Tagihan resmi terbit setelah pemilik menyetujui pengajuan.</p>
    </div>
  );
}
