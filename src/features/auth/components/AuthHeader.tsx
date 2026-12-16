import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';

export function AuthTabs() {
  const tab = ({ isActive }: { isActive: boolean }) =>
    cn(
      'flex-1 rounded-xl px-3.5 py-2 text-center text-[13px] transition',
      isActive ? 'bg-white font-bold text-teal-800 shadow-xs' : 'font-semibold text-slate-600 hover:text-slate-900',
    );
  return (
    <nav
      aria-label="Pilih mode autentikasi"
      className="flex items-center rounded-2xl border border-slate-200/80 bg-slate-100 p-1 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]"
    >
      <NavLink to={PATHS.login} className={tab}>
        Masuk
      </NavLink>
      <NavLink to={PATHS.register} className={tab}>
        Daftar Akun Baru
      </NavLink>
    </nav>
  );
}

export function AuthHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-[24px] leading-8 font-extrabold tracking-[-0.025em] text-slate-900 sm:text-[26px]">{title}</h1>
      {children && <p className="text-xs leading-[18px] text-slate-500 sm:text-[13px]">{children}</p>}
    </div>
  );
}
