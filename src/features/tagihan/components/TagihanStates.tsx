import type { ReactNode } from 'react';
import { Icon } from '@iconify/react';

export function StatePanel({ icon, title, description, action }: { icon: string; title: string; description: string; action?: ReactNode }) {
  return (
    <section className="flex flex-col items-center gap-3 rounded-2xl bg-white px-6 py-16 text-center shadow-xs">
      <Icon icon={icon} className="size-12 text-brand" aria-hidden="true" />
      <h2 className="text-lg font-bold text-ink">{title}</h2>
      <p className="max-w-md text-sm text-body">{description}</p>
      {action}
    </section>
  );
}

export function InvoiceSkeleton() {
  return (
    <div role="status" aria-label="Memuat tagihan" className="flex flex-col gap-6">
      <div className="h-[420px] animate-pulse rounded-2xl bg-surface-mid" />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="h-80 animate-pulse rounded-2xl bg-surface-mid" />
        <div className="h-80 animate-pulse rounded-2xl bg-surface-mid" />
      </div>
    </div>
  );
}
