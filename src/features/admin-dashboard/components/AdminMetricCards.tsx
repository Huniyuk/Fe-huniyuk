import { Icon } from '@iconify/react';
import { Badge } from '@/shared/components/ui/Badge';
import { cn } from '@/shared/utils/cn';
import type { AdminMetric } from '@/features/admin-dashboard/types/admin-dashboard.type';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

export function AdminMetricCards({ metrics }: { metrics: AdminMetric[] }) {
  return (
    <MotionGroup as="section" aria-label="Metrik platform" className="grid grid-cols-1 gap-3 min-[370px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      {metrics.map((m, i) => (
        <MotionItem as="article" index={i} hover key={m.id} className="relative flex flex-col gap-1 overflow-hidden rounded-2xl bg-white p-4 shadow-xs sm:p-5">
          <div aria-hidden="true" className={cn('pointer-events-none absolute -top-8 -right-8 size-28 rounded-full blur-2xl', m.glowClass)} />
          <div className="relative flex items-start justify-between gap-2">
            <p className="text-xs leading-4 font-semibold text-body">{m.title}</p>
            <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-lg', m.iconClass)}>
              <Icon icon={m.icon} className="size-[18px]" aria-hidden="true" />
            </span>
          </div>
          <p className="relative text-xl font-bold tracking-[-0.01em] text-ink sm:text-2xl">{m.value}</p>
          <Badge tone={m.pill.tone} icon={m.pill.icon} dot={m.pill.dot} shape="compact" className="relative w-fit" wrap>
            {m.pill.label}
          </Badge>
          <p className="relative pt-3 text-sm text-body">{m.description}</p>
        </MotionItem>
      ))}
    </MotionGroup>
  );
}
