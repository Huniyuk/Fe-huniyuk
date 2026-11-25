import type { ReactNode } from 'react';
import { Card } from '@/shared/components/ui/Card';
import { IconBox } from '@/shared/components/ui/IconBox';
import { cn } from '@/shared/utils/cn';
import { MotionItem } from '@/shared/components/motion/MotionItem';

interface FormSectionProps {
  id: string;
  step: number;
  icon: string;
  title: string;
  subtitle: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function FormSection({ id, step, icon, title, subtitle, aside, children, className }: FormSectionProps) {
  return (
    <MotionItem>
      <Card aria-labelledby={id} className={cn('flex flex-col gap-6 p-5 sm:p-6', className)}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <IconBox icon={icon} tone="teal" />
            <div className="min-w-0">
              <p className="text-2xs font-semibold tracking-label text-muted uppercase">Bagian {step}</p>
              <h2 id={id} className="text-lg font-bold text-ink">
                {title}
              </h2>
              <p className="text-sm text-body">{subtitle}</p>
            </div>
          </div>
          {aside}
        </div>
        {children}
      </Card>
    </MotionItem>
  );
}
