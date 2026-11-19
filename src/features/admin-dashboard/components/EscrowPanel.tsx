import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import { AdminPanel, PanelHeader } from '@/features/admin-dashboard/components/AdminPanel';
import { escrowTotal, escrowTransactions } from '@/features/admin-dashboard/data/admin-dashboard.mock';
import type { EscrowStatus } from '@/features/admin-dashboard/types/admin-dashboard.type';

const STATUS: Record<EscrowStatus, { label: string; icon: string; className: string }> = {
  ditahan: { label: 'Ditahan (Check-in H+1)', icon: 'material-symbols:hourglass-top', className: 'bg-surface-high text-brand' },
  diteruskan: { label: 'Diteruskan ke Owner', icon: 'material-symbols:check-circle-outline', className: 'bg-mint text-on-mint' },
  refund: { label: 'Refund Diproses (Batal)', icon: 'material-symbols:cancel-outline', className: 'bg-danger-soft text-danger' },
};

const th = 'px-3 py-3 text-left text-xs leading-4 font-bold text-ink';

export function EscrowPanel() {
  return (
    <AdminPanel id="escrow">
      <PanelHeader
        id="escrow-title"
        icon="material-symbols:payments-outline"
        title="Monitoring Transaksi & Rekonsiliasi Escrow"
        subtitle="Arus kas masuk penyewa, penahanan rekening penampung (rekber), dan pencairan otomatis ke mitra."
        action={
          <span className="flex items-center gap-1 rounded-full bg-mint px-3 py-1.5 text-2xs font-semibold tracking-label text-on-mint">
            <Icon icon="material-symbols:lock-outline" className="size-3.5" aria-hidden="true" />
            Protected by Escrow Engine v2
          </span>
        }
      />

      <div className="flex flex-col gap-3 rounded-xl bg-aqua/20 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
            <Icon icon="material-symbols:account-balance-outline" className="size-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-2xs font-medium tracking-label text-body">Total Dana Escrow Mengendap</p>
            <p className="text-lg leading-6 font-extrabold text-ink">{formatRupiah(escrowTotal)}</p>
          </div>
        </div>
        <p className="flex items-center gap-2 text-sm text-body">
          <Icon icon="material-symbols:verified-outline" className="size-4 shrink-0 text-brand" aria-hidden="true" />
          Aman di Rekening Penampung KosPedia (BCA &amp; Mandiri Custody)
        </p>
      </div>

      <div className="-mx-1 overflow-x-auto px-1">
        <table className="w-full min-w-[640px] border-collapse">
          <thead className="bg-surface-mid">
            <tr>
              <th className={th}>ID Transaksi</th>
              <th className={th}>Penyewa &amp; Mitra</th>
              <th className={th}>Nominal</th>
              <th className={th}>Metode</th>
              <th className={th}>Fee Platform</th>
              <th className={th}>Status Escrow</th>
            </tr>
          </thead>
          <tbody>
            {escrowTransactions.map((t) => {
              const s = STATUS[t.status];
              return (
                <tr key={t.id} className="border-b border-surface-mid last:border-0">
                  <td className="px-3 py-4 text-sm font-semibold text-brand">{t.id}</td>
                  <td className="px-3 py-4">
                    <p className="text-sm font-medium text-ink">{t.tenant}</p>
                    <p className="text-xs text-muted">{t.kos}</p>
                  </td>
                  <td className="px-3 py-4 text-sm font-bold whitespace-nowrap text-ink">{formatRupiah(t.amount)}</td>
                  <td className="px-3 py-4">
                    <span className="inline-block rounded-sm bg-surface-high px-2 py-0.5 text-2xs text-ink">{t.method}</span>
                  </td>
                  <td className={cn('px-3 py-4 text-sm font-medium', t.fee ? 'text-brand-green' : 'text-muted')}>
                    {t.fee ? `${formatRupiah(t.fee)} (3%)` : 'Rp 0 (Reversed)'}
                  </td>
                  <td className="px-3 py-4">
                    <span className={cn('inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-2xs font-semibold tracking-label', s.className)}>
                      <Icon icon={s.icon} className="size-3.5 shrink-0" aria-hidden="true" />
                      {s.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted">Menampilkan {escrowTransactions.length} dari 1,420 transaksi bulan ini</p>
        <a href="#" className="flex items-center gap-0.5 text-xs font-semibold text-brand hover:underline">
          Lihat Riwayat Rekonsiliasi
          <Icon icon="material-symbols:chevron-right" className="size-4" aria-hidden="true" />
        </a>
      </div>
    </AdminPanel>
  );
}
