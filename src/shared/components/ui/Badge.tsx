import type { ComponentProps } from 'react';
import { Icon } from '@iconify/react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/shared/utils/cn';

const badgeVariants = cva('inline-flex items-center gap-1.5 text-2xs tracking-label', {
  variants: {
    tone: {
      success: 'bg-mint text-on-mint',
      successSoft: 'bg-mint-bright/50 text-on-mint',
      info: 'bg-surface-mid text-brand',
      danger: 'bg-danger-soft text-danger-ink',
      alert: 'bg-danger-soft text-danger',
      critical: 'bg-danger text-white',
      highlight: 'bg-mint-bright text-on-mint-bright',
      solid: 'bg-brand-light text-on-brand-light',
      sage: 'bg-aqua-soft text-on-aqua-soft',
      aqua: 'bg-aqua text-on-aqua',
      neutral: 'bg-surface-high text-body',
      plain: 'bg-surface-mid text-ink',
    },
    // Radius + padding per bentuk (nilai dari Figma).
    shape: {
      sm: 'rounded-sm px-2.5 py-1',
      md: 'rounded-md px-2.5 py-1',
      lg: 'rounded-lg px-2 py-1',
      full: 'rounded-full px-3 py-1',
      pill: 'rounded-full px-2.5 py-1',
      compact: 'rounded-sm px-2 py-0.5',
    },
    weight: {
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    },
    wrap: {
      true: 'whitespace-normal',
      false: 'whitespace-nowrap',
    },
  },
  defaultVariants: { tone: 'info', shape: 'sm', weight: 'semibold', wrap: false },
});

const DOT: Partial<Record<BadgeTone, string>> = {
  success: 'bg-brand-green',
  info: 'bg-brand',
  sage: 'bg-sage',
  critical: 'bg-white',
};

export type BadgeTone = NonNullable<VariantProps<typeof badgeVariants>['tone']>;

type BadgeProps = ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & {
    dot?: boolean;
    /** Nama ikon Iconify di depan teks. */
    icon?: string;
  };

export function Badge({ className, tone, shape, weight, wrap, dot = false, icon, children, ...props }: BadgeProps) {
  const dotClass = tone ? DOT[tone] : undefined;
  return (
    <span className={cn(badgeVariants({ tone, shape, weight, wrap }), className)} {...props}>
      {dot && dotClass && <span className={cn('size-1.5 shrink-0 rounded-full', dotClass)} aria-hidden="true" />}
      {icon && <Icon icon={icon} className="size-3.5 shrink-0" aria-hidden="true" />}
      {children}
    </span>
  );
}

export { badgeVariants };
