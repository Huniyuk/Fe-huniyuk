import { Icon } from '@iconify/react';
import { Card } from '@/shared/components/ui/Card';
import { IconBox } from '@/shared/components/ui/IconBox';
import { Badge } from '@/shared/components/ui/Badge';
import { cn } from '@/shared/utils/cn';
import { NavAnchor } from '@/shared/components/layout/NavAnchor';
import { formatRupiah } from '@/shared/utils/format-currency';
import type { StatFooter as StatFooterData, StatItem } from '@/features/tenant-dashboard/types/tenant-dashboard.type';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { CountUp } from '@/shared/components/motion/CountUp';

function StatFooter({ footer }: { footer: StatFooterData }) {
  switch (footer.type) {
    case 'tag':
      return (
        <Badge tone="neutral" weight="medium" wrap>
          {footer.label}
        </Badge>
      );
    case 'progress':
      return (
        <div className="flex flex-col gap-2">
          <div
            role="progressbar"
            aria-valuenow={footer.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Masa sewa terlewati"
            className="h-2 overflow-hidden rounded-full bg-surface-high"
          >
            <div className="h-full rounded-full bg-brand" style={{ width: `${footer.percent}%` }} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-2xs tracking-label">
            <span className="font-medium text-muted">{footer.caption}</span>
            <a href={footer.link.href} className="font-semibold text-brand hover:underline">
              {footer.link.label}
            </a>
          </div>
        </div>
      );
    case 'link':
      return (
        <NavAnchor
          href={footer.href}
          className={cn(
            'inline-flex items-center gap-1.5 text-sm tracking-button text-brand hover:underline',
            footer.bold ? 'font-bold' : 'font-semibold',
          )}
        >
          {footer.label}
          <Icon icon={footer.icon} className="size-[18px]" aria-hidden="true" />
        </NavAnchor>
      );
  }
}

function StatCard({ stat }: { stat: StatItem }) {
  const isAmount = stat.amount !== undefined;
  const value = isAmount ? <CountUp value={stat.amount ?? 0} format={formatRupiah} /> : stat.value;

  return (
    <Card className="flex h-full flex-col p-4 sm:p-6">
      <div className="flex flex-wrap-reverse items-end justify-between gap-2">
        <IconBox icon={stat.icon} tone={stat.tone} size="lg" />
        {stat.badge && (
          <Badge tone={stat.badge.tone} dot={stat.badge.dot} weight={stat.badge.weight} shape="md">
            {stat.badge.label}
          </Badge>
        )}
        {stat.meta && (
          <span className="text-2xs font-semibold tracking-label whitespace-nowrap text-brand">{stat.meta}</span>
        )}
      </div>

      <div className="flex flex-col gap-0.5 pt-4">
        <p className="text-2xs font-medium tracking-eyebrow text-muted uppercase">{stat.label}</p>
        <h3
          className={cn(
            'font-semibold',
            stat.valueSize === 'lg' ? 'text-xl sm:text-2xl sm:tracking-[-0.01em]' : 'text-title',
            stat.highlight ? 'text-brand' : 'text-ink',
            isAmount && 'whitespace-nowrap',
          )}
        >
          {value}
        </h3>
        <p className="pt-0.5 text-sm text-muted">{stat.description}</p>
      </div>

      <div className="mt-auto pt-5">
        <StatFooter footer={stat.footer} />
      </div>
    </Card>
  );
}

export function StatCards({ stats }: { stats: StatItem[] }) {
  return (
    <MotionGroup as="section" aria-label="Ringkasan hunian" className="grid grid-cols-1 gap-3 min-[370px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <MotionItem key={stat.id} index={i} hover className="h-full">
          <StatCard stat={stat} />
        </MotionItem>
      ))}
    </MotionGroup>
  );
}
