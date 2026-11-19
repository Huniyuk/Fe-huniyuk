import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';

/** Tab "Masuk" / "Daftar Akun Baru" — masing-masing link ke rute sendiri. */
export function AuthTabs() {
  const tab = ({ isActive }: { isActive: boolean }) =>
    cn(
      'flex-1 rounded-xl px-4 py-2.5 text-center text-sm transition',
      isActive ? 'bg-white font-bold text-teal-800 shadow-xs' : 'font-semibold text-slate-600 hover:text-slate-900',
    );
  return (
    <nav
      aria-label="Pilih mode autentikasi"
      className="flex items-center rounded-2xl border border-slate-200/80 bg-slate-100 p-[5px] shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]"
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
    <div className="flex flex-col gap-2">
      <h1 className="text-[30px] leading-9 font-extrabold tracking-[-0.025em] text-slate-900">{title}</h1>
      {children && <p className="text-sm leading-[22px] text-slate-500">{children}</p>}
    </div>
  );
}
