import { Link } from 'react-router-dom';
import { PATHS } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';

interface BrandProps {
  name?: string;
  subtitle?: string;
  to?: string;
  logoTo?: string;
  size?: 'md' | 'sm';
  className?: string;
}

export function Brand({ name = 'HuniYuk', subtitle, to = '/', logoTo = PATHS.home, size = 'md', className }: BrandProps) {
  return (
    <div className={cn('flex shrink-0 items-center gap-2.5', className)}>
      <Link to={logoTo} aria-label="Ke halaman utama HuniYuk" title="Halaman utama" className="shrink-0 rounded-lg transition hover:opacity-80">
        <img src="/images/huniyuk-logo.webp" alt="" className="size-8 object-cover" />
      </Link>
      <Link to={to} aria-label={`Ke dashboard ${subtitle ?? name}`} title="Dashboard" className="flex flex-col rounded-md transition hover:opacity-80">
        <span className={cn('font-bold text-brand', size === 'md' ? 'text-xl leading-5 tracking-[-0.025em]' : 'text-title')}>{name}</span>
        {subtitle && <span className="pt-0.5 text-2xs font-medium tracking-[0.025em] text-sage">{subtitle}</span>}
      </Link>
    </div>
  );
}
