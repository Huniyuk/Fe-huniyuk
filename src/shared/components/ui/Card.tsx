import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';
import { IconBox, type IconBoxTone } from '@/shared/components/ui/IconBox';

export function Card({ className, ...props }: ComponentProps<'section'>) {
  return <section className={cn('rounded-xl bg-white shadow-xs', className)} {...props} />;
}

interface CardHeaderProps {
  icon: string;
  tone?: IconBoxTone;
  size?: 'md' | 'sm';
  title: string;
  subtitle?: string;
  action?: ReactNode;
  titleId?: string;
  className?: string;
}

/** Judul kartu: kotak ikon + judul (+ subjudul) dan slot aksi di kanan. */
export function CardHeader({ icon, tone, size = 'md', title, subtitle, action, titleId, className }: CardHeaderProps) {
  return (
    <div className={cn('flex flex-wrap items-center justify-between gap-3', className)}>
      <div className={cn('flex min-w-0 items-center', size === 'md' ? 'gap-3' : 'gap-2.5')}>
        <IconBox icon={icon} tone={tone} size={size} />
        <div className="min-w-0">
          <h2 id={titleId} className="text-title font-semibold text-ink">
            {title}
          </h2>
          {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
