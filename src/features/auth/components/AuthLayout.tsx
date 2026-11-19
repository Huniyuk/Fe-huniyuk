import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';
import { AuthHero } from '@/features/auth/components/AuthHero';

function AuthLogo({ className }: { className?: string }) {
  return (
    <Link to={PATHS.home} className={cn('flex items-center gap-2', className)} aria-label="HuniYuk — Beranda">
      <img src="/images/kospedia-logo.png" alt="" className="size-8 object-cover" />
      <span className="text-2xl leading-8 font-extrabold tracking-[-0.025em] text-black">
        Huni<span className="text-teal-600">Yuk</span>
      </span>
    </Link>
  );
}

function LegalNote() {
  return (
    <p className="border-t border-slate-100 px-5 pt-4 text-center text-[11px] leading-4 text-slate-400">
      Dengan melanjutkan, Anda menyetujui{' '}
      <a href="#" className="underline hover:text-slate-600">
        Syarat &amp; Ketentuan
      </a>{' '}
      serta{' '}
      <a href="#" className="underline hover:text-slate-600">
        Kebijakan Privasi
      </a>{' '}
      HuniYuk.
    </p>
  );
}

interface AuthLayoutProps {
  children: ReactNode;
  showLegal?: boolean;
  logoAlign?: 'center' | 'start';
}

/** Kerangka halaman Masuk/Daftar: kolom form (5/12) + foto hero (7/12). */
export function AuthLayout({ children, showLegal = true, logoAlign = 'center' }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-12">
      <main className="flex min-h-screen flex-col justify-between gap-8 px-6 py-10 sm:px-14 sm:py-14 lg:col-span-5">
        <AuthLogo className={cn(logoAlign === 'center' && 'self-center lg:self-start')} />
        <div className="mx-auto w-full max-w-md">{children}</div>
        {/* Tanpa catatan legal, spacer kosong menjaga konten tetap di tengah vertikal. */}
        {showLegal ? <LegalNote /> : <span aria-hidden="true" />}
      </main>
      <AuthHero />
    </div>
  );
}
