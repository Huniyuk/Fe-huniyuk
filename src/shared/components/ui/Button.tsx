import type { ComponentProps } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/shared/utils/cn';

/** Kelas tombol; bisa dipakai juga di <a>/<Link> lewat `buttonVariants({ ... })`. */
export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition outline-none focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-60',
  {
    variants: {
      variant: {
        /** Teal — dipakai di halaman auth. */
        default: 'bg-primary font-bold text-primary-foreground hover:bg-teal-700',
        /** Hijau brand — dipakai di dashboard. */
        brand: 'bg-brand text-white shadow-xs hover:brightness-110',
        outline: 'border border-primary bg-white text-primary hover:bg-teal-50',
        secondary: 'border border-slate-200 bg-white text-slate-700 shadow-xs hover:bg-slate-50',
        light: 'bg-white text-body hover:bg-surface-low',
        ghost: 'text-body hover:bg-surface-low',
      },
      size: {
        default: 'rounded-xl px-4 py-3',
        lg: 'rounded-xl px-5 py-3',
        sm: 'rounded-lg px-3.5 py-2 text-2xs font-medium tracking-label',
        icon: 'size-9 rounded-lg',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
