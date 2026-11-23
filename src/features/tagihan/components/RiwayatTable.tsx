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

const headCell = 'px-4 py-4 text-left text-2xs font-semibold tracking-label text-muted';

function rowTitle(t: Tagihan) {
  const month = formatMonthYear(t.periodStart ?? t.dueDate);
  if (t.jenis === 'sewa' && month) return `Sewa Kamar ${month}`;
  return t.title;
}

function DownloadButton({ t, onDownload, busy }: { t: Tagihan; onDownload: (t: Tagihan) => void; busy: boolean }) {
  if (t.status !== 'lunas') return <span className="text-2xs text-muted">—</span>;
  return (
    <button
      type="button"
      onClick={() => onDownload(t)}
      disabled={busy}
      aria-label={`Unduh kuitansi ${t.invoiceNumber}`}
      className="flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-2xs font-semibold text-brand transition hover:border-brand disabled:opacity-60"
    >
      <Icon icon={busy ? 'material-symbols:progress-activity' : 'material-symbols:download'} className={busy ? 'size-4 animate-spin' : 'size-4'} aria-hidden="true" />
      Kuitansi
    </button>
  );
}

export function RiwayatTable({ items, onDownload, downloadingId }: RiwayatTableProps) {
  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[900px] border-collapse">
          <thead className="bg-surface-low">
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
          <tbody className="divide-y divide-slate-200/70">
            {items.map((t) => {
              const method = methodMeta(t.paymentMethod);
              const status = STATUS_META[t.status];
              return (
                <tr key={t.id} className="transition hover:bg-surface-low/60">
                  <td className="px-4 py-4 align-top">
                    <p className="text-sm font-semibold text-ink">{t.invoiceNumber}</p>
                    {t.transactionId && <p className="text-2xs text-muted">ID: {t.transactionId}</p>}
                  </td>
                  <td className="px-4 py-4 align-top">
                    <p className="text-sm font-medium text-ink">{rowTitle(t)}</p>
                    <p className="text-2xs text-muted">{[t.roomName, t.kosName].filter(Boolean).join(' • ') || '-'}</p>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <p className="text-sm text-ink">{formatDateShort(t.paidAt) ?? '-'}</p>
                    {formatTime(t.paidAt) && <p className="text-2xs text-muted">{formatTime(t.paidAt)}</p>}
                  </td>
                  <td className="px-4 py-4 align-top">
                    <span className="flex items-center gap-2 text-sm text-ink">
                      <Icon icon={method.icon} className="size-4 text-brand" aria-hidden="true" />
                      {method.label}
                    </span>
                  </td>
                  <td className="px-4 py-4 align-top text-sm font-bold text-ink">{formatRupiah(t.total)}</td>
                  <td className="px-4 py-4 align-top">
                    <Badge tone={status.tone} shape="pill" dot>
                      {t.status === 'menunggu' ? 'Menunggu' : status.label}
                    </Badge>
                  </td>
                  <td className="px-4 py-4 text-right align-top">
                    <DownloadButton t={t} onDownload={onDownload} busy={downloadingId === t.id} />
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
          return (
            <li key={t.id} className="flex flex-col gap-3 rounded-xl border border-line p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">{rowTitle(t)}</p>
                  <p className="truncate text-2xs text-muted">{t.invoiceNumber}</p>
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
                <DownloadButton t={t} onDownload={onDownload} busy={downloadingId === t.id} />
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
