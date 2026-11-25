import { Link } from 'react-router-dom';
import { PATHS } from '@/shared/config/paths';
import { Card, CardHeader } from '@/shared/components/ui/Card';
import { IconBox } from '@/shared/components/ui/IconBox';
import { Badge } from '@/shared/components/ui/Badge';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import type { ActivityItem } from '@/features/tenant-dashboard/types/tenant-dashboard.type';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

function ActivityMeta({ item }: { item: ActivityItem }) {
  if ('amount' in item) {
    return (
      <div className="flex flex-col gap-1.5 sm:items-end">
        <span className="text-sm font-bold tracking-button whitespace-nowrap text-ink">{formatRupiah(item.amount)}</span>
        <span className="text-2xs font-medium tracking-label text-brand-green">{item.amountNote}</span>
      </div>
    );
  }
  return (
    <Badge tone={item.status.tone} weight="medium">
      {item.status.label}
    </Badge>
  );
}

export function ActivityCard({ activities, className }: { activities: ActivityItem[]; className?: string }) {
  return (
    <Card id="aktivitas" aria-labelledby="aktivitas-title" className={cn('flex scroll-mt-24 flex-col gap-6 p-5 sm:p-7', className)}>
      <CardHeader
        titleId="aktivitas-title"
        icon="material-symbols:history"
        tone="indigo"
        title="Aktivitas & Riwayat Terbaru"
        subtitle="Catatan transaksi dan layanan unit kamu"
        action={
          <Link to={PATHS.tenantComplaints} className="text-2xs font-semibold tracking-label text-brand hover:underline">
            Lihat Semua
          </Link>
        }
      />

      {activities.length === 0 ? (
        <p className="rounded-xl bg-surface-low p-6 text-center text-sm text-muted">Belum ada aktivitas.</p>
      ) : (
        <MotionGroup as="ul" className="flex flex-col gap-4">
          {activities.map((item, i) => (
            <MotionItem
              as="li"
              index={i}
              key={item.id}
              className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-xl bg-surface-low p-4 sm:grid-cols-[40px_minmax(0,1fr)_auto]"
            >
              <IconBox icon={item.icon} tone={item.tone} size="md" className="row-span-2 sm:row-span-1" />
              <div className="flex min-w-0 flex-col gap-0.5">
                <div className="flex flex-col-reverse gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <h3 className="text-sm font-semibold tracking-button text-ink">{item.title}</h3>
                  <span className="shrink-0 text-2xs font-medium tracking-label text-muted">{item.time}</span>
                </div>
                <p className="text-sm text-muted">{item.description}</p>
              </div>
              <div className="col-start-2 sm:col-start-3 sm:row-start-1">
                <ActivityMeta item={item} />
              </div>
            </MotionItem>
          ))}
        </MotionGroup>
      )}
    </Card>
  );
}
