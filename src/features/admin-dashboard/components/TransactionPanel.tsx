import { Icon } from '@iconify/react';
import { formatRupiah } from '@/shared/utils/format-currency';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { AdminPanel, PanelHeader } from '@/features/admin-dashboard/components/AdminPanel';
import type { AdminDashboardSummaryApi } from '@/features/admin-dashboard/types/admin-api.type';

const n = new Intl.NumberFormat('id-ID');

interface TransactionPanelProps {
  summary: AdminDashboardSummaryApi | null;
  loading: boolean;
  error: unknown;
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl bg-surface-low p-4">
      <p className="text-2xs font-medium tracking-label text-body">{label}</p>
      <p className="text-lg leading-6 font-extrabold text-ink">{value}</p>
      {note && <p className="text-2xs text-muted">{note}</p>}
    </div>
  );
}

export function TransactionPanel({ summary, loading, error }: TransactionPanelProps) {
  const v = summary?.volume_transaksi;
  const fee = v?.fee_platform_persen ?? 0;

  return (
    <AdminPanel id="transaksi">
      <PanelHeader
        id="transaksi-title"
        icon="material-symbols:payments-outline"
        title="Ringkasan Transaksi Sewa"
        subtitle="Pembayaran tagihan sewa penghuni yang sudah lunas melalui HuniYuk."
        action={
          v?.bulan_label && (
            <span className="flex items-center gap-1 rounded-full bg-mint px-3 py-1.5 text-2xs font-semibold tracking-label text-on-mint">
              <Icon icon="material-symbols:calendar-month-outline" className="size-3.5" aria-hidden="true" />
              {v.bulan_label}
            </span>
          )
        }
      />

      {error ? (
        <p className="rounded-lg bg-danger-soft/40 px-3 py-2 text-sm text-danger-ink">{getErrorMessage(error)}</p>
      ) : loading ? (
        <div role="status" aria-label="Memuat ringkasan transaksi" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-xl bg-surface-mid" />
          ))}
        </div>
      ) : (
        <>
          <div className="flex items-center gap-3 rounded-xl bg-aqua/20 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
              <Icon icon="material-symbols:account-balance-outline" className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-2xs font-medium tracking-label text-body">Volume Transaksi Bulan Ini</p>
              <p className="text-lg leading-6 font-extrabold text-ink">{v?.total_volume_formatted ?? formatRupiah(v?.total_volume ?? 0)}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Stat label="Transaksi Lunas" value={`${n.format(v?.total_transaksi_aman ?? 0)} Transaksi`} note="Bulan berjalan" />
            <Stat label={`Fee Platform (${fee}%)`} value={formatRupiah(v?.fee_platform ?? 0)} note="Dari volume bulan berjalan" />
            <Stat
              label="Total Sepanjang Waktu"
              value={formatRupiah(v?.total_volume_keseluruhan ?? 0)}
              note={`${n.format(v?.total_transaksi_keseluruhan ?? 0)} transaksi`}
            />
          </div>
        </>
      )}
    </AdminPanel>
  );
}
