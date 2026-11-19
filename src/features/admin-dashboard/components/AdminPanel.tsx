import type { ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';

/** Kartu putih panel dashboard admin. */
export function AdminPanel({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      className={cn('flex scroll-mt-24 flex-col gap-5 rounded-2xl bg-white p-5 shadow-xs sm:p-6', className)}
    >
      {children}
    </section>
  );
}

interface PanelHeaderProps {
  id: string;
  icon: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

/** Judul panel admin: ikon hijau inline + judul 18px bold + subjudul. */
export function PanelHeader({ id, icon, title, subtitle, action }: PanelHeaderProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <h2 id={id} className="flex items-center gap-2 text-lg leading-6 font-bold text-ink">
          <Icon icon={icon} className="size-6 shrink-0 text-brand" aria-hidden="true" />
          {title}
        </h2>
        {subtitle && <p className="pt-1 text-sm text-body">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
