import { Icon } from '@iconify/react';
import { Card } from '@/shared/components/ui/Card';
import { Badge } from '@/shared/components/ui/Badge';
import { cn } from '@/shared/utils/cn';
import { METODE_OPTIONS } from '@/features/tagihan/components/tagihan-labels';
import type { MetodePembayaran } from '@/features/tagihan/types/tagihan.type';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

interface PaymentMethodsProps {
  value: MetodePembayaran;
  onChange: (value: MetodePembayaran) => void;
  disabled?: boolean;
  hasInstruction?: boolean;
}

export function PaymentMethods({ value, onChange, disabled, hasInstruction = false }: PaymentMethodsProps) {
  return (
    <Card aria-labelledby="kanal-pembayaran" className="flex flex-col gap-6 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="kanal-pembayaran" className="text-xl font-bold text-ink">
            Pilihan Kanal Pembayaran
          </h2>
          <p className="text-sm text-body">Pilih metode penyelesaian transaksi tercepat tanpa konfirmasi manual.</p>
        </div>
        <Badge tone="successSoft" shape="pill" icon="material-symbols:bolt-outline">
          Instan 24 Jam
        </Badge>
      </div>

      <MotionGroup role="radiogroup" aria-labelledby="kanal-pembayaran" className="grid gap-4 sm:grid-cols-2">
        {METODE_OPTIONS.map((m, i) => {
          const selected = m.value === value;
          return (
            <MotionItem key={m.value} index={i} hover className="h-full">
              <button
                type="button"
                role="radio"
                aria-checked={selected}
                disabled={disabled}
                onClick={() => onChange(m.value)}
                className={cn(
                  'relative flex h-full w-full flex-col items-start gap-3 rounded-2xl border-2 p-5 text-left transition focus-visible:ring-3 focus-visible:ring-brand/30 focus-visible:outline-none disabled:opacity-60',
                  selected ? 'border-brand bg-teal-50/60' : 'border-line bg-white hover:border-brand/40',
                )}
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <span className={cn('flex size-10 items-center justify-center rounded-xl', selected ? 'bg-brand text-white' : 'bg-surface-mid text-brand')}>
                    <Icon icon={m.icon} className="size-5" aria-hidden="true" />
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn('flex size-5 items-center justify-center rounded-full border-2', selected ? 'border-brand bg-brand' : 'border-outline')}
                  >
                    {selected && <span className="size-2 rounded-full bg-white" />}
                  </span>
                </span>
                <span className="flex flex-wrap items-center gap-2 text-base font-bold text-ink">
                  {m.label}
                  {m.badge && (
                    <Badge tone="success" shape="compact">
                      {m.badge}
                    </Badge>
                  )}
                </span>
                <span className="text-xs text-body">{m.description}</span>
              </button>
            </MotionItem>
          );
        })}
      </MotionGroup>
      <p className="flex items-center gap-2 text-2xs text-muted">
        <Icon icon="material-symbols:info-outline" className="size-4" aria-hidden="true" />
        {hasInstruction
          ? 'Nomor Virtual Account / kode QR baru dibuat otomatis setelah Anda menekan Buat Ulang Instruksi Bayar.'
          : 'Nomor Virtual Account / kode QR dibuat otomatis setelah Anda menekan Bayar Sekarang.'}
      </p>
    </Card>
  );
}
