import { Icon } from '@iconify/react';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';
import { cn } from '@/shared/utils/cn';
import { daysUntil, formatDateLong } from '@/shared/utils/date';
import { formatRupiah } from '@/shared/utils/format-currency';
import { STATUS_META, periodText } from '@/features/tagihan/components/tagihan-labels';
import type { Tagihan } from '@/features/tagihan/types/tagihan.type';

interface InvoiceCardProps {
  tagihan: Tagihan;
  onPay: () => void;
  paying: boolean;
  onDownload: () => void;
  downloading: boolean;
  onCheckStatus: () => void;
  checking: boolean;
  awaitingPayment: boolean;
}

function dueText(due: string | null): string | null {
  const date = formatDateLong(due);
  if (!date) return null;
  const days = daysUntil(due);
  if (days === null) return date;
  if (days > 0) return `${date} (Tersisa ${days} Hari)`;
  if (days === 0) return `${date} (Hari ini)`;
  return `${date} (Lewat ${Math.abs(days)} Hari)`;
}

export function InvoiceCard({ tagihan, onPay, paying, onDownload, downloading, onCheckStatus, checking, awaitingPayment }: InvoiceCardProps) {
  const status = STATUS_META[tagihan.status];
  const paid = tagihan.status === 'lunas';
  const due = dueText(tagihan.dueDate);
  const period = periodText(tagihan);
  const subtitle = [tagihan.kosName, period ? `Periode ${period}` : null].filter(Boolean).join(' • ');

  return (
    <section aria-labelledby="tagihan-aktif" className="overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_-12px_rgba(19,27,46,0.18)]">
      <div aria-hidden="true" className={cn('h-2', paid ? 'bg-brand-green' : 'bg-brand')} />
      <div className="flex flex-col gap-6 p-5 sm:p-10">
        <div className="flex flex-col gap-3 rounded-xl bg-surface-low px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone={status.tone} shape="pill" icon={status.icon}>
              {status.label}
            </Badge>
            <span className="text-sm font-semibold text-ink">Faktur: {tagihan.invoiceNumber}</span>
          </div>
          {due && !paid && (
            <span className="flex items-center gap-1.5 text-sm font-medium text-danger-ink">
              <Icon icon="material-symbols:event-outline" className="size-4" aria-hidden="true" />
              Jatuh Tempo: {due}
            </span>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-10">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-xl bg-aqua text-brand">
                <Icon icon="material-symbols:bed-outline" className="size-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 id="tagihan-aktif" className="text-xl font-bold text-ink">
                  {tagihan.roomName ?? tagihan.title}
                </h2>
                {subtitle && <p className="text-sm text-body">{subtitle}</p>}
              </div>
            </div>

            {tagihan.items.length > 0 ? (
              <dl className="flex flex-col divide-y divide-slate-200/70 rounded-xl border border-slate-200/70">
                {tagihan.items.map((item, i) => (
                  <div key={`${item.label}-${i}`} className="flex items-start justify-between gap-4 px-4 py-3.5">
                    <dt className="flex min-w-0 flex-col">
                      <span className="text-sm text-ink">{item.label}</span>
                      {item.note && <span className="text-2xs text-muted">{item.note}</span>}
                    </dt>
                    <dd className={cn('shrink-0 text-sm font-semibold', item.amount < 0 ? 'text-brand-green' : 'text-ink')}>
                      {item.amount < 0 ? `-${formatRupiah(Math.abs(item.amount))}` : formatRupiah(item.amount)}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="rounded-xl bg-surface-low px-4 py-3 text-sm text-body">Rincian komponen tagihan belum tersedia dari pengelola.</p>
            )}

            {tagihan.note && (
              <p className="flex gap-2 rounded-xl bg-surface-mid px-4 py-3 text-xs leading-5 text-body">
                <Icon icon="material-symbols:info-outline" className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                {tagihan.note}
              </p>
            )}
          </div>

          <aside aria-label="Ringkasan tagihan" className="flex flex-col gap-5 rounded-2xl bg-surface-low p-5 sm:p-6">
            <div className="flex flex-col gap-1">
              <p className="flex items-center justify-between text-2xs font-semibold tracking-label text-muted">
                RINGKASAN TAGIHAN
                <Badge tone="neutral" shape="pill">
                  Tunggal
                </Badge>
              </p>
              <p className="text-sm text-body">Total Pembayaran</p>
              <p className="text-[34px] leading-10 font-extrabold tracking-[-0.02em] text-brand">{formatRupiah(tagihan.total)}</p>
              <p className="text-2xs text-muted">*Sudah termasuk PPN dan jaminan kebersihan bulanan</p>
            </div>
            <ul className="flex flex-col gap-2 border-t border-slate-200 pt-4 text-xs text-body">
              <li className="flex items-center gap-2">
                <Icon icon="material-symbols:bolt-outline" className="size-4 text-brand-green" aria-hidden="true" />
                Verifikasi pembayaran otomatis dalam 60 detik
              </li>
              <li className="flex items-center gap-2">
                <Icon icon="material-symbols:receipt-long-outline" className="size-4 text-brand-green" aria-hidden="true" />
                Kuitansi resmi digital diterbitkan seketika
              </li>
            </ul>
            <div className="flex flex-col gap-2">
              {!paid && (
                <Button variant="brand" size="lg" onClick={onPay} disabled={paying} className="h-14 text-base">
                  <Icon icon="material-symbols:lock-outline" className="size-5" aria-hidden="true" />
                  {paying ? 'Menyiapkan pembayaran…' : 'Bayar Sekarang'}
                </Button>
              )}
              {awaitingPayment && !paid && (
                <Button variant="outline" onClick={onCheckStatus} disabled={checking}>
                  <Icon icon="material-symbols:refresh" className="size-5" aria-hidden="true" />
                  {checking ? 'Mengecek…' : 'Saya Sudah Bayar, Cek Status'}
                </Button>
              )}
              <Button variant="secondary" onClick={onDownload} disabled={downloading}>
                <Icon icon="material-symbols:download" className="size-5" aria-hidden="true" />
                {downloading ? 'Mengunduh…' : paid ? 'Download Kuitansi PDF' : 'Download Tagihan PDF'}
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
