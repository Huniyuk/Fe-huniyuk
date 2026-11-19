import type { ReactNode } from 'react';

interface WelcomeBannerProps {
  title: string;
  description: ReactNode;
  /** Tombol/aksi di kanan banner (opsional). */
  actions?: ReactNode;
}

/** Banner sambutan gradasi hijau di atas dashboard (dipakai penyewa & pemilik). */
export function WelcomeBanner({ title, description, actions }: WelcomeBannerProps) {
  return (
    <section
      aria-labelledby="welcome-title"
      className="relative overflow-hidden rounded-2xl bg-[linear-gradient(173deg,var(--color-brand-green)_0%,var(--color-mint-bright)_100%)] lg:h-36"
    >
      {/* Ornamen dekoratif dari Figma */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-12 -right-12 size-[257px] rounded-full bg-white/10 blur-[32px]" />
        <div className="absolute right-1/4 bottom-[-81px] left-[55.65%] h-[193px]">
          <div className="absolute inset-[-20.83%_-17.54%]">
            <img src="/images/banner-overlay-blur.svg" alt="" className="block size-full max-w-none" />
          </div>
        </div>
        <img src="/images/banner-vector-1.svg" alt="" className="absolute top-[-79px] left-[75.5%] h-[445px] w-[629px] max-w-none" />
        <div className="absolute inset-[44.62%_18.82%_-166.79%_12.25%]">
          <div className="absolute inset-[-0.11%_0]">
            <img src="/images/banner-vector-2.svg" alt="" className="block size-full max-w-none" />
          </div>
        </div>
      </div>

      <div className="relative flex h-full flex-col gap-5 p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:py-0">
        <div className="flex flex-col gap-2 text-white">
          <h1 id="welcome-title" className="font-display text-2xl font-bold tracking-[-0.02em]">
            {title}
          </h1>
          <p className="max-w-[514px] font-display text-sm opacity-90 xl:max-w-none">{description}</p>
        </div>
        {actions && <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
      </div>
    </section>
  );
}
