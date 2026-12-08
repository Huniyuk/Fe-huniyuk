import { Icon } from '@iconify/react';
import { formatRupiah } from '@/shared/utils/format-currency';
import { formatDateShort, formatTime } from '@/shared/utils/date';
import { TxStatusBadge } from '@/features/admin-dashboard/components/transactions/TxStatusBadge';
import type { AdminTransaction } from '@/features/admin-dashboard/types/admin-transactions.type';

const HEAD = ['Order ID & Waktu', 'Penghuni & Kos', 'Pemilik Kos', 'Nominal', 'Metode Bayar', 'Status', ''];

interface TransactionTableProps {
  rows: AdminTransaction[];
  loading: boolean;
  emptyText: string;
  onOpen: (tx: AdminTransaction) => void;
}

export function TransactionTable({ rows, loading, emptyText, onOpen }: TransactionTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[960px] border-collapse text-left">
        <thead>
          <tr className="border-b border-slate-200/80 bg-surface-low/60 text-[10px] font-extrabold tracking-wider text-muted uppercase">
            {HEAD.map((h, i) => (
              <th key={h || i} className="px-4 py-4 first:pl-5 last:pr-5">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-xs">
          {loading ? (
            Array.from({ length: 4 }, (_, i) => (
              <tr key={i}>
                <td colSpan={HEAD.length} className="px-5 py-4">
                  <div className="h-10 animate-pulse rounded-xl bg-surface-mid" />
                </td>
              </tr>
            ))
          ) : rows.length === 0 ? (
            <tr>
              <td colSpan={HEAD.length} className="px-5 py-12 text-center text-sm text-muted">
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((tx) => (
              <tr key={tx.id} className="transition hover:bg-slate-50/70">
                <td className="py-4 pr-4 pl-5 align-top">
                  <button type="button" onClick={() => onOpen(tx)} className="font-extrabold break-all text-brand-green hover:underline">
                    {tx.orderId}
                  </button>
                  <p className="mt-1 text-[11px] whitespace-nowrap text-muted">
                    {[formatDateShort(tx.createdAt), formatTime(tx.createdAt)].filter(Boolean).join(' • ') || '-'}
                  </p>
                </td>
                <td className="max-w-[200px] px-4 py-4 align-top">
                  <p className="truncate font-bold text-ink">{tx.tenantName}</p>
                  <p className="mt-1 truncate text-[11px] text-muted">{[tx.kosName, tx.room].filter(Boolean).join(' • ')}</p>
                </td>
                <td className="max-w-[160px] truncate px-4 py-4 align-top font-semibold text-ink">{tx.ownerName ?? '-'}</td>
                <td className="px-4 py-4 align-top whitespace-nowrap">
                  <p className="font-extrabold text-ink">{formatRupiah(tx.amount)}</p>
                  {tx.invoiceNo && <p className="mt-1 text-[11px] text-muted">{tx.invoiceNo}</p>}
                </td>
                <td className="px-4 py-4 align-top">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-2.5 py-1.5 text-[11px] font-semibold text-ink">
                    <Icon icon={tx.vaNumber ? 'material-symbols:account-balance-outline' : 'material-symbols:qr-code-2'} className="size-3.5 text-brand-green" aria-hidden="true" />
                    {tx.method}
                  </span>
                </td>
                <td className="px-4 py-4 align-top whitespace-nowrap">
                  <TxStatusBadge status={tx.status} />
                </td>
                <td className="py-4 pr-5 pl-4 text-right align-top">
                  <button
                    type="button"
                    onClick={() => onOpen(tx)}
                    aria-label={`Lihat rincian ${tx.orderId}`}
                    className="inline-flex size-8 items-center justify-center rounded-lg bg-sky-50 text-sky-600 transition hover:bg-sky-100"
                  >
                    <Icon icon="material-symbols:visibility-outline" className="size-4" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
