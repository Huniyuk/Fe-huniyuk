import { Link } from 'react-router-dom';
import { cn } from '@/shared/utils/cn';

interface BrandProps {
  name?: string;
  subtitle?: string;
  to?: string;
  size?: 'md' | 'sm';
  className?: string;
}

/** Logo + nama aplikasi. `subtitle` opsional (mis. "Tenant Portal"). */
export function Brand({ name = 'HuniYuk', subtitle, to = '/', size = 'md', className }: BrandProps) {
  return (
    <Link to={to} className={cn('flex shrink-0 items-center gap-2.5', className)}>
      <img src="/images/kospedia-logo.png" alt="" className="size-8 object-cover" />
      <span className="flex flex-col">
        <span
          className={cn(
            'font-bold text-brand',
            size === 'md' ? 'text-xl leading-5 tracking-[-0.025em]' : 'text-title',
          )}
        >
          {name}
        </span>
        {subtitle && (
          <span className="pt-0.5 text-2xs font-medium tracking-[0.025em] text-sage">{subtitle}</span>
        )}
      </span>
    </Link>
  );
}
