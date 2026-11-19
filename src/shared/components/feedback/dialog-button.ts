import { cn } from '@/shared/utils/cn';

const btnBase = 'flex flex-1 items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:opacity-60';

/** Gaya tombol di popup aksi (sesuai frame Figma). */
export const dialogButton = {
  primary: cn(btnBase, 'bg-teal-600 text-white shadow-[0_4px_6px_-1px_#99f6e4,0_2px_4px_-2px_#99f6e4] hover:bg-teal-700'),
  danger: cn(btnBase, 'bg-red-600 text-white shadow-[0_4px_6px_-1px_#fecaca,0_2px_4px_-2px_#fecaca] hover:bg-red-700'),
  outline: cn(btnBase, 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'),
};
