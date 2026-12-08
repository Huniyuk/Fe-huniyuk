import { Icon } from '@iconify/react';
import { formatRupiah } from '@/shared/utils/format-currency';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { AdminPanel, PanelHeader } from '@/features/admin-dashboard/components/AdminPanel';
import { PATHS } from '@/shared/config/paths';
import { Link } from 'react-router-dom';
import type { AdminSummary } from '@/features/admin-dashboard/types/admin-dashboard.type';

const n = new Intl.NumberFormat('id-ID');

interface TransactionPanelProps {
  summary: AdminSummary | null;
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
  const t = summary?.tx;

  return (
    <AdminPanel id="transaksi">
      <PanelHeader
        id="transaksi-title"
        icon="material-symbols:payments-outline"
        title="Ringkasan Transaksi Sewa"
        subtitle="Pembayaran tagihan sewa penghuni melalui HuniYuk."
        action={
          <Link to={PATHS.adminTransactions} className="text-2xs font-semibold text-brand hover:underline">
            Lihat semua transaksi
          </Link>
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
              <p className="text-2xs font-medium tracking-label text-body">Total Nominal Lunas</p>
              <p className="text-lg leading-6 font-extrabold text-ink">{formatRupiah(t?.paidAmount ?? 0)}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Stat label="Transaksi Lunas" value={`${n.format(t?.paidCount ?? 0)} Transaksi`} note="Sudah dibayar penghuni" />
            <Stat label="Rata-rata Transaksi" value={formatRupiah(t?.avgAmount ?? 0)} note="Per transaksi lunas" />
            <Stat label="Menunggu Pembayaran" value={`${n.format(t?.pendingCount ?? 0)} Tagihan`} note="Instruksi bayar sudah dibuat" />
          </div>
        </>
      )}
    </AdminPanel>
  );
}
