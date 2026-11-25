import { Icon } from '@iconify/react';
import { Card } from '@/shared/components/ui/Card';
import { complaintStatStyles } from '@/features/tenant-complaint/data/complaint-stats.data';
import type { ComplaintCounts } from '@/features/tenant-complaint/types/complaint.type';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

export function ComplaintSummary({ counts }: { counts: ComplaintCounts | null }) {
  return (
    <MotionGroup
      as="section"
      aria-label="Ringkasan laporan dan keluhan"
      className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3"
    >
      {complaintStatStyles.map((stat, i) => (
        <MotionItem key={stat.id} index={i} hover className="h-full">
          <Card
            className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white px-6 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
          >
            <div className="relative z-10 mb-5 flex items-center gap-3">
              <div
                className={`flex size-8 items-center justify-center rounded-lg ${stat.iconBg} ${stat.iconColor}`}
              >
                <Icon icon={stat.icon} className="size-4.5" aria-hidden="true" />
              </div>
              <span className="text-sm font-medium text-slate-600">
                {stat.label}
              </span>
            </div>

            <h3 className="relative z-10 text-[32px] leading-none font-bold tracking-tight text-slate-900">
              {counts ? counts[stat.id] : '–'}
            </h3>

            {/* Dekorasi lingkaran atas & bawah sesuai foto 1 */}
            <div
              className={`pointer-events-none absolute rounded-full ${stat.circleTop}`}
            />
            <div
              className={`pointer-events-none absolute rounded-full ${stat.circleBottom}`}
            />
          </Card>
        </MotionItem>
      ))}
    </MotionGroup>
  );
}