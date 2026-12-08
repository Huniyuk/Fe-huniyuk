import { Icon } from '@iconify/react';
import { Card, CardHeader } from '@/shared/components/ui/Card';
import { Badge } from '@/shared/components/ui/Badge';
import { Link } from 'react-router-dom';
import { buttonVariants } from '@/shared/components/ui/Button';
import { PATHS } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import type { Bill } from '@/features/tenant-dashboard/types/tenant-dashboard.type';

export function BillCard({ bill, className }: { bill: Bill | null; className?: string }) {
  if (!bill) {
    return (
      <Card id="tagihan" aria-labelledby="tagihan-title" className={cn('flex scroll-mt-24 flex-col gap-4 p-5 sm:p-6', className)}>
        <CardHeader titleId="tagihan-title" icon="material-symbols:receipt" tone="teal" size="sm" title="Rincian Tagihan" />
        <p className="rounded-xl bg-surface-low p-6 text-center text-sm text-muted">Tidak ada tagihan yang perlu dibayar saat ini.</p>
        <Link to={PATHS.tenantBillingHistory} className="text-center text-sm font-semibold text-brand hover:underline">
          Lihat Riwayat Pembayaran
        </Link>
      </Card>
    );
  }
  const total = bill.total ?? bill.items.reduce((sum, item) => sum + item.amount, 0);

  return (
    <Card id="tagihan" aria-labelledby="tagihan-title" className={cn('flex scroll-mt-24 flex-col gap-6 p-5 sm:p-6', className)}>
      <CardHeader
        titleId="tagihan-title"
        icon="material-symbols:receipt"
        tone="teal"
        size="sm"
        title="Rincian Tagihan"
        action={<Badge tone="danger">{bill.period}</Badge>}
      />

      <div className="flex flex-col gap-3 pt-2">
        <dl className="flex flex-col gap-3">
          {bill.items.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-3 text-sm">
              <dt className="text-body">{item.label}</dt>
              <dd className="font-semibold tracking-button whitespace-nowrap text-ink">{formatRupiah(item.amount)}</dd>
            </div>
          ))}
        </dl>

        <div className="flex items-center justify-between gap-3 rounded-xl bg-surface-low p-4">
          <div>
            <p className="text-2xs font-medium tracking-label text-muted">Total Yang Harus Dibayar</p>
            <p className="text-xl font-bold whitespace-nowrap text-brand">{formatRupiah(total)}</p>
          </div>
          <Badge tone="alert" shape="compact">
            {bill.dueLabel}
          </Badge>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-2xs font-medium tracking-label text-muted">Metode Pembayaran Instant:</p>
          <ul className="flex flex-wrap gap-2">
            {bill.paymentMethods.map((method) => (
              <li key={method}>
                <Badge tone="plain" shape="md" weight="bold">
                  {method}
                </Badge>
              </li>
            ))}
          </ul>
        </div>

        <Link to={PATHS.tenantBilling} className={cn(buttonVariants({ variant: 'brand' }), 'w-full py-3.5 font-bold tracking-button')}>
          <Icon icon="material-symbols:qr-code-scanner" className="size-5" aria-hidden="true" />
          Bayar Sekarang via QRIS / VA
        </Link>

        <p className="text-center text-2xs font-medium tracking-label text-muted">{bill.note}</p>
      </div>
    </Card>
  );
}
