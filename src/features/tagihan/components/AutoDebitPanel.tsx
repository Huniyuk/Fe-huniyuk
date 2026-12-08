import { Icon } from '@iconify/react';
import { Card } from '@/shared/components/ui/Card';
import { IconBox } from '@/shared/components/ui/IconBox';
import { cn } from '@/shared/utils/cn';

interface AutoDebitPanelProps {
  active: boolean;
  onToggle: (next: boolean) => void;
  saving: boolean;
  dueDay: number | null;
}

export function AutoDebitPanel({ active, onToggle, saving, dueDay }: AutoDebitPanelProps) {
  return (
    <Card aria-labelledby="auto-debit" className="flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <IconBox icon="material-symbols:autorenew" tone="mint" />
        <h2 id="auto-debit" className="text-lg font-bold text-ink">
          Auto-Debit Sewa
        </h2>
      </div>
      <p className="text-sm leading-6 text-body">
        Hindari kelupaan atau denda keterlambatan dengan mendebit otomatis tagihan sewa kamar Anda tiap bulan.
      </p>

      <button
        type="button"
        role="switch"
        aria-checked={active}
        disabled={saving}
        onClick={() => onToggle(!active)}
        className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl bg-surface-low p-4 text-left outline-none transition hover:bg-surface-mid focus-visible:ring-3 focus-visible:ring-brand/30 disabled:cursor-wait disabled:opacity-70"
      >
        <span className="flex flex-col">
          <span className="text-sm font-semibold text-ink">Aktifkan Pembayaran Otomatis</span>
          <span className="text-2xs text-body">{dueDay ? `Ditarik setiap tanggal ${dueDay}` : 'Ditarik setiap tanggal jatuh tempo'}</span>
        </span>
        <span aria-hidden="true" className={cn('relative inline-flex h-6 w-11 shrink-0 rounded-full transition', active ? 'bg-brand' : 'bg-slate-300')}>
          <span className={cn('absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition', active && 'translate-x-5')} />
        </span>
      </button>

      <ul className="flex flex-col gap-2 text-xs text-body">
        <li className="flex gap-2">
          <Icon icon="material-symbols:notifications-outline" className="size-4 shrink-0 text-brand" aria-hidden="true" />
          Notifikasi SMS &amp; WhatsApp dikirim H-2 sebelum pendebetan.
        </li>
        <li className="flex gap-2">
          <Icon icon="material-symbols:pause-circle-outline" className="size-4 shrink-0 text-brand" aria-hidden="true" />
          Dapat dibatalkan atau dijeda kapan saja melalui portal ini.
        </li>
      </ul>

      <p className={cn('border-t border-slate-200 pt-4 text-2xs font-medium', active ? 'text-brand-green' : 'text-muted')}>
        {saving ? 'Menyimpan pengaturan…' : active ? 'Auto-debit aktif untuk tagihan ini.' : 'Auto-debit belum aktif.'}
      </p>
    </Card>
  );
}
