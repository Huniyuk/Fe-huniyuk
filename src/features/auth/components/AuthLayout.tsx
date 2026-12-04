import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';
import { AuthHero } from '@/features/auth/components/AuthHero';

function AuthLogo({ className }: { className?: string }) {
  return (
    <Link to={PATHS.home} className={cn('relative z-10 flex items-center gap-2', className)} aria-label="HuniYuk — Beranda">
      <img src="/images/huniyuk-logo.webp" alt="" className="size-7 object-cover sm:size-8" />
      <span className="text-xl leading-7 font-extrabold tracking-[-0.025em] text-black sm:text-2xl sm:leading-8">
        Huni<span className="text-[#0F8A7C]">Yuk</span>
      </span>
    </Link>
  );
}

function LegalNote() {
  return (
    <p className="relative z-10 mx-auto w-full max-w-[380px] border-t border-slate-100 px-2 pt-2.5 text-center text-[11px] leading-4 text-slate-400">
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

function DecorativeCircles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Pasangan atas-tengah */}
      <span className="absolute -top-6 right-[14%] size-28 rounded-full bg-emerald-200/40 sm:size-36" />
      <span className="absolute top-3 right-[33%] size-14 rounded-full bg-emerald-300/35 sm:size-16" />

      {/* Pasangan tengah-kanan */}
      <span className="absolute top-[28%] -right-10 size-28 rounded-full bg-emerald-200/40 sm:size-32" />
      <span className="absolute top-[37%] right-2 size-12 rounded-full bg-emerald-300/35 sm:size-14" />

      {/* Pasangan kiri-bawah */}
      <span className="absolute -bottom-8 -left-10 size-32 rounded-full bg-emerald-200/40 sm:size-40" />
      <span className="absolute bottom-24 -left-4 size-14 rounded-full bg-emerald-300/35 sm:size-16" />

      {/* Lingkaran kanan-bawah */}
      <span className="absolute -right-8 -bottom-10 size-36 rounded-full bg-emerald-200/40 sm:size-44" />
    </div>
  );
}

interface AuthLayoutProps {
  children: ReactNode;
  showLegal?: boolean;
  logoAlign?: 'center' | 'start';
}

export function AuthLayout({ children, showLegal = true, logoAlign = 'start' }: AuthLayoutProps) {
  return (
    <div className="grid min-h-dvh w-full bg-white lg:h-dvh lg:grid-cols-12 lg:overflow-hidden">
      <main className="relative flex min-h-dvh flex-col justify-between gap-2 overflow-y-auto px-6 py-5 sm:px-10 sm:py-6 lg:col-span-6 lg:h-dvh lg:min-h-0 lg:overflow-hidden lg:px-12 lg:py-4 xl:px-16 xl:py-5">
        <DecorativeCircles />
        <AuthLogo className={cn(logoAlign === 'center' && 'self-center lg:self-start')} />
        <div className="relative z-10 mx-auto my-auto w-full max-w-[470px]">{children}</div>
        {showLegal ? <LegalNote /> : <span aria-hidden="true" />}
      </main>
      <AuthHero />
    </div>
  );
}