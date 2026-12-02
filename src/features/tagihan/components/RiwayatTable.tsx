import { Icon } from '@iconify/react';
import { Badge } from '@/shared/components/ui/Badge';
import { formatDateShort, formatMonthYear, formatTime } from '@/shared/utils/date';
import { formatRupiah } from '@/shared/utils/format-currency';
import { STATUS_META, methodMeta } from '@/features/tagihan/components/tagihan-labels';
import type { Tagihan } from '@/features/tagihan/types/tagihan.type';

interface RiwayatTableProps {
  items: Tagihan[];
  onDownload: (t: Tagihan) => void;
  downloadingId: string | null;
}

const headCell = 'px-4 py-3.5 text-left text-[11px] font-bold tracking-label text-muted uppercase';

function rowTitle(t: Tagihan) {
  const month = formatMonthYear(t.periodStart ?? t.dueDate);
  if (t.jenis === 'sewa' && month) return `Sewa Kamar ${month}`;
  return t.title;
}

export function RiwayatTable({ items, onDownload, downloadingId }: RiwayatTableProps) {
  return (
    <>
      <div className="hidden overflow-x-auto rounded-xl border border-slate-100 md:block">
        <table className="w-full min-w-[860px] border-collapse">
          <thead className="bg-surface-low/80">
            <tr>
              <th className={headCell}>NO. INVOICE</th>
              <th className={headCell}>PERIODE / KETERANGAN</th>
              <th className={headCell}>TANGGAL BAYAR</th>
              <th className={headCell}>METODE PEMBAYARAN</th>
              <th className={headCell}>NOMINAL TOTAL</th>
              <th className={headCell}>STATUS</th>
              <th className={headCell}>
                <span className="sr-only">Aksi</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((t) => {
              const method = methodMeta(t.paymentMethod);
              const status = STATUS_META[t.status];
              const busy = downloadingId === t.id;
              return (
                <tr key={t.id} className="transition hover:bg-surface-low/50">
                  <td className="px-4 py-4 align-middle">
                    <div className="flex items-start gap-2.5">
                      <Icon icon="material-symbols:description-outline" className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-bold text-brand">{t.invoiceNumber}</p>
                        {t.transactionId && <p className="mt-0.5 text-[11px] font-medium text-muted">ID: {t.transactionId}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 align-middle">
                    <p className="text-xs font-semibold text-ink">{rowTitle(t)}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{[t.roomName, t.kosName].filter(Boolean).join(' • ') || '-'}</p>
                  </td>
                  <td className="px-4 py-4 align-middle">
                    <p className="text-xs font-medium text-ink">{formatDateShort(t.paidAt) ?? '-'}</p>
                    {formatTime(t.paidAt) && <p className="mt-0.5 text-[11px] text-muted">{formatTime(t.paidAt)}</p>}
                  </td>
                  <td className="px-4 py-4 align-middle">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-ink">
                      <span className="inline-flex items-center justify-center rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-bold text-brand">
                        <Icon icon={method.icon} className="size-3.5" aria-hidden="true" />
                      </span>
                      {method.label}
                    </span>
                  </td>
                  <td className="px-4 py-4 align-middle text-xs font-bold text-ink">{formatRupiah(t.total)}</td>
                  <td className="px-4 py-4 align-middle">
                    <Badge tone={status.tone} shape="pill" dot>
                      {t.status === 'menunggu' ? 'Menunggu' : status.label}
                    </Badge>
                  </td>
                  <td className="px-4 py-4 text-right align-middle">
                    {t.status === 'lunas' ? (
                      <button
                        type="button"
                        onClick={() => onDownload(t)}
                        disabled={busy}
                        title={`Unduh kuitansi ${t.invoiceNumber}`}
                        aria-label={`Unduh kuitansi ${t.invoiceNumber}`}
                        className="inline-flex size-8 items-center justify-center rounded-lg border border-slate-200 text-brand transition hover:border-brand hover:bg-mint-bright/20 disabled:opacity-50"
                      >
                        <Icon icon={busy ? 'material-symbols:progress-activity' : 'material-symbols:download'} className={busy ? 'size-4 animate-spin' : 'size-4'} aria-hidden="true" />
                      </button>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ul className="flex flex-col gap-3 md:hidden">
        {items.map((t) => {
          const method = methodMeta(t.paymentMethod);
          const status = STATUS_META[t.status];
          const busy = downloadingId === t.id;
          return (
            <li key={t.id} className="flex flex-col gap-3 rounded-xl border border-line p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">{rowTitle(t)}</p>
                  <p className="truncate text-2xs font-semibold text-brand">{t.invoiceNumber}</p>
                </div>
                <Badge tone={status.tone} shape="pill" dot>
                  {t.status === 'menunggu' ? 'Menunggu' : status.label}
                </Badge>
              </div>
              <dl className="grid grid-cols-2 gap-2 text-2xs">
                <div>
                  <dt className="text-muted">Tanggal Bayar</dt>
                  <dd className="font-medium text-ink">{formatDateShort(t.paidAt) ?? '-'}</dd>
                </div>
                <div>
                  <dt className="text-muted">Metode</dt>
                  <dd className="font-medium text-ink">{method.label}</dd>
                </div>
              </dl>
              <div className="flex items-center justify-between gap-3 border-t border-slate-200/70 pt-3">
                <span className="text-base font-bold text-ink">{formatRupiah(t.total)}</span>
                {t.status === 'lunas' && (
                  <button
                    type="button"
                    onClick={() => onDownload(t)}
                    disabled={busy}
                    className="flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-2xs font-semibold text-brand transition hover:border-brand disabled:opacity-60"
                  >
                    <Icon icon={busy ? 'material-symbols:progress-activity' : 'material-symbols:download'} className={busy ? 'size-4 animate-spin' : 'size-4'} aria-hidden="true" />
                    Kuitansi
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}