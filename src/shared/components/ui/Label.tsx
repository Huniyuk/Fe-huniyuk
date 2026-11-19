import type { ComponentProps } from 'react';
import { cn } from '@/shared/utils/cn';

export function Label({ className, ...props }: ComponentProps<'label'>) {
  return <label className={cn('text-xs font-semibold text-slate-700 select-none', className)} {...props} />;
}
