import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';

export const bannerActionClass = {
  primary:
    'inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm',
  light:
    'inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-ink shadow-sm transition hover:bg-surface-low disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm',
  danger:
    'inline-flex items-center justify-center gap-2 rounded-xl bg-danger-soft px-4 py-2.5 text-xs font-semibold text-danger-ink shadow-sm transition hover:bg-danger-soft/90 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm',
} as const;

interface WelcomeBannerProps {
  eyebrow?: ReactNode;
  title: string;
  titleBadge?: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  actionsStack?: boolean;
  className?: string;
}

export function WelcomeBanner({
  eyebrow,
  title,
  titleBadge,
  description,
  meta,
  actions,
  actionsStack = false,
  className,
}: WelcomeBannerProps) {
  return (
    <section
      aria-labelledby="welcome-title"
      className={cn(
        'relative overflow-hidden rounded-2xl bg-[#0A9468] shadow-[0_12px_28px_-12px_rgba(0,104,95,0.35)]',
        className,
      )}
    >
      <img
        src="/images/banner-wave-bg.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full object-cover object-center"
      />

      <div className="relative flex min-h-[136px] flex-col justify-between gap-5 px-5 py-6 sm:px-8 sm:py-7 lg:flex-row lg:items-center lg:gap-8">
        <div className="flex min-w-0 max-w-3xl flex-col gap-2 text-white">
          {eyebrow}
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 id="welcome-title" className="font-display text-xl leading-tight font-bold tracking-[-0.02em] text-white sm:text-2xl">
              {title}
            </h1>
            {titleBadge}
          </div>
          {description && <p className="max-w-2xl text-xs leading-relaxed text-white/90 sm:text-sm">{description}</p>}
          {meta}
        </div>

        {actions && (
          <div
            className={cn(
              'flex shrink-0 gap-2.5',
              actionsStack ? 'flex-col items-stretch sm:items-end' : 'flex-col sm:flex-row sm:flex-wrap sm:items-center',
            )}
          >
            {actions}
          </div>
        )}
      </div>
    </section>
  );
}
