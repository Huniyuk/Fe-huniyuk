import type { ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';

interface SectionHeadingProps {
  eyebrow: string;
  /** Gaya label kecil di atas judul (beda per section di desain). */
  eyebrowStyle?: 'icon' | 'pill' | 'text';
  icon?: string;
  title: string;
  description?: ReactNode;
  /** Elemen di kanan (mis. link "Lihat Semua"). */
  action?: ReactNode;
  align?: 'left' | 'center';
  id?: string;
  /** Untuk section berlatar gelap. */
  inverted?: boolean;
}

/** Judul section landing: label kecil + judul 32px + deskripsi. */
export function SectionHeading({
  eyebrow,
  eyebrowStyle = 'icon',
  icon,
  title,
  description,
  action,
  align = 'left',
  id,
  inverted = false,
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={cn('flex flex-col gap-4 md:flex-row md:items-end md:justify-between', centered && 'md:justify-center')}>
      <div className={cn('flex max-w-[681px] flex-col gap-3', centered && 'mx-auto max-w-[778px] items-center text-center')}>
        {eyebrowStyle === 'pill' ? (
          <p className="flex w-fit items-center gap-2 rounded-full bg-brand/10 px-4 py-1.5 text-2xs font-bold tracking-[0.05em] text-brand uppercase">
            {icon && <Icon icon={icon} className="size-4" aria-hidden="true" />}
            {eyebrow}
          </p>
        ) : (
          <p
            className={cn(
              'flex items-center gap-2 text-sm tracking-button',
              eyebrowStyle === 'text' ? 'font-bold' : 'font-semibold',
              inverted ? 'text-aqua' : 'text-brand',
            )}
          >
            {icon && eyebrowStyle === 'icon' && <Icon icon={icon} className="size-5" aria-hidden="true" />}
            {eyebrow}
          </p>
        )}
        <h2
          id={id}
          className={cn(
            'text-[26px] leading-tight font-bold tracking-[-0.025em] md:text-[32px] md:leading-10',
            inverted ? 'text-white' : 'text-ink',
          )}
        >
          {title}
        </h2>
        {description && <p className={cn('text-base leading-6', inverted ? 'text-white/80' : 'text-body')}>{description}</p>}
      </div>
      {action}
    </div>
  );
}

/** Link teks dengan panah, mis. "Lihat Semua Kategori →". */
export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold tracking-button text-brand hover:underline">
      {children}
      <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
    </a>
  );
}
