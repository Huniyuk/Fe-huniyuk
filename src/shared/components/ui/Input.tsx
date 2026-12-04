import type { ComponentProps } from 'react';
import { cn } from '@/shared/utils/cn';

export function Input({ className, type = 'text', ...props }: ComponentProps<'input'>) {
  return (
    <input
      type={type}
      className={cn(
        'w-full rounded-xl border border-input bg-white px-[17px] py-3.5 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400',
        'focus:border-ring focus:ring-3 focus:ring-ring/15',
        'aria-invalid:border-red-400 aria-invalid:focus:border-red-500 aria-invalid:focus:ring-red-400/20',
        'disabled:cursor-not-allowed disabled:opacity-60',
        className,
      )}
      {...props}
    />
  );
}