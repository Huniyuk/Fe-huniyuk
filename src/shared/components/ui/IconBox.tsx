import { Icon } from '@iconify/react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/shared/utils/cn';

// Ukuran dari Figma: 48px (kartu statistik), 40px (judul panel & item), 32px (judul kartu kanan).
const iconBoxVariants = cva('flex shrink-0 items-center justify-center', {
  variants: {
    size: {
      lg: 'size-12 rounded-xl',
      md: 'size-10 rounded-xl',
      sm: 'size-8 rounded-lg',
    },
    tone: {
      teal: 'bg-aqua text-brand',
      indigo: 'bg-surface-high text-brand',
      indigoSage: 'bg-surface-high text-sage',
      sage: 'bg-aqua-soft text-sage',
      mint: 'bg-mint-bright text-brand-green',
      mintSoft: 'bg-mint-bright/50 text-brand-green',
      danger: 'bg-danger-soft text-danger',
    },
  },
  defaultVariants: { size: 'md', tone: 'teal' },
});

const ICON_SIZE = { lg: 'size-7', md: 'size-5', sm: 'size-[18px]' } as const;

export type IconBoxTone = NonNullable<VariantProps<typeof iconBoxVariants>['tone']>;
export type IconBoxSize = keyof typeof ICON_SIZE;

interface IconBoxProps extends VariantProps<typeof iconBoxVariants> {
  icon: string;
  className?: string;
}

export function IconBox({ icon, size = 'md', tone, className }: IconBoxProps) {
  const s: IconBoxSize = size ?? 'md';
  return (
    <span className={cn(iconBoxVariants({ size: s, tone }), className)}>
      <Icon icon={icon} className={ICON_SIZE[s]} aria-hidden="true" />
    </span>
  );
}
