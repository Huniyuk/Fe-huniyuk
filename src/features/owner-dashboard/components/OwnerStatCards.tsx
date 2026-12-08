import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { Card } from '@/shared/components/ui/Card';
import { IconBox } from '@/shared/components/ui/IconBox';
import { Badge } from '@/shared/components/ui/Badge';
import { cn } from '@/shared/utils/cn';
import type { OwnerStat, OwnerStatFooter } from '@/features/owner-dashboard/types/owner-dashboard.type';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

function StatFooter({ footer }: { footer: OwnerStatFooter }) {
  switch (footer.type) {
    case 'tag':
      return (
        <Badge tone="neutral" shape="md">
          {footer.label}
        </Badge>
      );
    case 'link':
      return (
        <Link to={footer.href} className="inline-flex items-center gap-1.5 text-sm font-bold tracking-button text-brand-green hover:underline">
          {footer.label}
          <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
        </Link>
      );
    case 'progress':
      return (
        <div className="flex flex-col gap-2">
          <div
            role="progressbar"
            aria-valuenow={footer.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Tingkat okupansi"
            className="h-2 overflow-hidden rounded-full bg-surface-high"
          >
            <div className="h-full rounded-full bg-brand" style={{ width: `${footer.percent}%` }} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-1 text-2xs tracking-label">
            <span className="flex items-center gap-1 font-semibold text-brand">
              <Icon icon="material-symbols:trending-up" className="size-3.5" aria-hidden="true" />
              {footer.left}
            </span>
            <span className="font-medium text-muted">{footer.right}</span>
          </div>
        </div>
      );
    case 'button':
      return (
        <Link
          to={footer.href}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-inverse px-3 py-2 text-2xs font-semibold tracking-label text-on-inverse transition hover:brightness-125"
        >
          {footer.label}
          <Icon icon="material-symbols:arrow-forward" className="size-3" aria-hidden="true" />
        </Link>
      );
  }
}

function StatCard({ stat }: { stat: OwnerStat }) {
  return (
    <Card className="flex h-full flex-col rounded-2xl p-4 shadow-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] sm:p-6">
      <div className="flex flex-wrap-reverse items-end justify-between gap-2">
        <IconBox icon={stat.icon} tone={stat.tone} size="lg" />
        <Badge tone={stat.badge.tone} dot={stat.badge.dot} shape="md" weight={stat.badge.tone === 'info' ? 'semibold' : 'bold'}>
          {stat.badge.label}
        </Badge>
      </div>
      <div className="flex flex-col gap-0.5 pt-4">
        <p className="text-2xs font-medium tracking-eyebrow text-muted uppercase">{stat.label}</p>
        <h3 className={cn('text-xl font-extrabold sm:text-2xl sm:tracking-[-0.01em]', stat.valueClass ?? 'text-ink')}>{stat.value}</h3>
        <p className="flex items-center gap-1 pt-0.5 text-sm text-muted">
          {stat.noteIcon && <Icon icon={stat.noteIcon} className="size-3.5 shrink-0" aria-hidden="true" />}
          {stat.note}
        </p>
      </div>
      <div className="mt-auto pt-5">
        <StatFooter footer={stat.footer} />
      </div>
    </Card>
  );
}

export function OwnerStatCards({ stats, loading = false }: { stats: OwnerStat[]; loading?: boolean }) {
  return (
    <MotionGroup as="section" id="properti" aria-label="Ringkasan properti" className="grid scroll-mt-24 grid-cols-1 gap-3 min-[370px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      {loading
        ? Array.from({ length: 4 }, (_, i) => <div key={i} role="status" aria-label="Memuat ringkasan" className="h-48 animate-pulse rounded-2xl bg-surface-mid" />)
        : stats.map((s, i) => (
            <MotionItem key={s.id} index={i} hover className="h-full">
              <StatCard stat={s} />
            </MotionItem>
          ))}
    </MotionGroup>
  );
}
