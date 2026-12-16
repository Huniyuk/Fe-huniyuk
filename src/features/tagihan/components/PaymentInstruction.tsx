import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { formatDateLong, formatTime } from '@/shared/utils/date';
import { formatRupiah } from '@/shared/utils/format-currency';
import { methodMeta } from '@/features/tagihan/components/tagihan-labels';
import type { PaymentTransaction } from '@/features/tagihan/types/tagihan.type';

interface PaymentInstructionProps {
  transaction: PaymentTransaction;
  total: number;
  onCheckStatus: () => void;
  checking: boolean;
}

async function copy(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    toast.success('Nomor disalin.');
  } catch {
    toast.error(`Gagal menyalin. Salin manual: ${value}`);
  }
}

export function PaymentInstruction({ transaction: tx, total, onCheckStatus, checking }: PaymentInstructionProps) {
  const method = methodMeta(tx.method);
  const expiry = [formatDateLong(tx.expiresAt), formatTime(tx.expiresAt)].filter(Boolean).join(', ');

  return (
    <Card aria-labelledby="instruksi-bayar" className="flex flex-col gap-5 border-2 border-brand/30 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-white">
            <Icon icon={method.icon} className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h2 id="instruksi-bayar" className="text-lg font-bold text-ink">
              Instruksi Pembayaran • {method.label}
            </h2>
            {expiry && <p className="text-sm text-danger-ink">Bayar sebelum {expiry}</p>}
          </div>
        </div>
        <p className="text-right">
          <span className="block text-2xs text-muted">Nominal</span>
          <span className="text-xl font-extrabold text-brand">{formatRupiah(tx.amount ?? total)}</span>
        </p>
      </div>

      {tx.vaNumber && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface-low p-4">
          <div>
            <p className="text-2xs font-semibold tracking-label text-muted">NOMOR VIRTUAL ACCOUNT {tx.bank ? `(${tx.bank.toUpperCase()})` : ''}</p>
            <p className="font-mono text-2xl font-bold tracking-wider text-ink">{tx.vaNumber}</p>
          </div>
          <Button variant="secondary" onClick={() => void copy(tx.vaNumber ?? '')}>
            <Icon icon="material-symbols:content-copy-outline" className="size-5" aria-hidden="true" />
            Salin
          </Button>
        </div>
      )}

      {tx.qrUrl && (
        <div className="flex flex-col items-center gap-2 rounded-xl bg-surface-low p-4">
          <SafeImage
            src={tx.qrUrl}
            alt="Kode QR pembayaran"
            className="size-56 rounded-lg bg-white p-2"
            fallback={
              <div className="flex size-56 flex-col items-center justify-center gap-2 rounded-lg bg-white p-4 text-center">
                <Icon icon="material-symbols:qr-code-2" className="size-10 text-muted" aria-hidden="true" />
                <p className="text-xs text-body">QR gagal dimuat. Periksa koneksi internet Anda atau buka QR di tab baru.</p>
              </div>
            }
          />
          <p className="text-xs text-body">Scan kode QR dengan aplikasi bank atau e-wallet Anda.</p>
          <a href={tx.qrUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs font-semibold text-brand hover:underline">
            Buka QR di tab baru
            <Icon icon="material-symbols:open-in-new" className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      {tx.deeplinkUrl && (
        <a
          href={tx.deeplinkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white hover:brightness-110"
        >
          <Icon icon="material-symbols:open-in-new" className="size-5" aria-hidden="true" />
          Buka Aplikasi {method.label}
        </a>
      )}

      {!tx.vaNumber && !tx.qrUrl && !tx.deeplinkUrl && (
        <p className="rounded-xl bg-surface-low p-4 text-sm text-body">Instruksi pembayaran sedang disiapkan. Tekan cek status beberapa saat lagi.</p>
      )}

      <div className="flex flex-col gap-2">
        <p className="flex items-center justify-center gap-2 text-xs text-body">
          <span className="size-2 animate-pulse rounded-full bg-brand" aria-hidden="true" />
          Status pembayaran diperiksa otomatis. Halaman akan langsung berubah setelah lunas.
        </p>
        <Button variant="outline" onClick={onCheckStatus} disabled={checking}>
          <Icon icon="material-symbols:refresh" className="size-5" aria-hidden="true" />
          {checking ? 'Mengecek…' : 'Saya Sudah Bayar, Cek Status'}
        </Button>
      </div>
    </Card>
  );
}
