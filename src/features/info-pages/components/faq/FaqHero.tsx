import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { popularKeywords } from '@/features/info-pages/data/faq.data';

interface FaqHeroProps {
  query: string;
  onQueryChange: (q: string) => void;
}

export function FaqHero({ query, onQueryChange }: FaqHeroProps) {
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    document.getElementById('daftar-faq')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section aria-labelledby="faq-title" className="relative overflow-hidden bg-surface-low px-4 pt-10 pb-16 sm:px-6 lg:pt-14 lg:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-brand/10 blur-[64px]" />
      <div aria-hidden="true" className="pointer-events-none absolute top-24 -right-24 size-96 rounded-full bg-mint/30 blur-[64px]" />

      <div className="relative mx-auto flex max-w-[778px] flex-col items-center gap-5 text-center">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-body">
          <Link to={PATHS.home} className="flex items-center gap-1 hover:text-brand">
            <Icon icon="material-symbols:home-outline" className="size-3.5" aria-hidden="true" />
            Beranda
          </Link>
          <Icon icon="material-symbols:chevron-right" className="size-3.5 text-muted" aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-brand">
            Bantuan &amp; FAQ
          </span>
        </nav>

        <p className="flex items-center gap-2 rounded-full border border-brand/15 bg-white/80 px-4 py-1.5 text-2xs font-bold tracking-[0.05em] text-brand uppercase">
          <Icon icon="material-symbols:verified-user-outline" className="size-3.5" aria-hidden="true" />
          Pusat Bantuan &amp; Panduan HuniYuk
        </p>

        <h1
          id="faq-title"
          className="text-[34px] leading-[1.15] font-extrabold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[54px] lg:leading-[62px]"
        >
          Ada yang Bisa Kami Bantu Seputar <span className="text-brand">Sewa Kos?</span>
        </h1>
        <p className="max-w-[660px] text-sm leading-6 text-body sm:text-base sm:leading-7">
          Temukan panduan cepat seputar reservasi kamar terverifikasi, sistem pembayaran aman escrow HuniYuk, regulasi sewa,
          hingga panggilan darurat perbaikan teknisi.
        </p>

        <div className="mt-3 flex w-full flex-col gap-4">
          <form
            onSubmit={onSubmit}
            role="search"
            className="flex flex-col gap-3 rounded-2xl bg-white p-2.5 shadow-[0_20px_30px_-10px_rgba(0,104,95,0.14)] sm:flex-row sm:items-center sm:pl-5"
          >
            <label htmlFor="faq-search" className="sr-only">
              Cari pertanyaan
            </label>
            <Icon icon="material-symbols:search" className="hidden size-5 shrink-0 text-brand sm:block" aria-hidden="true" />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Ketik kata kunci pertanyaan Anda (misal: refund, deposit, cara sewa, teknisi AC)..."
              className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-ink outline-none placeholder:text-muted/70 sm:text-base"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_15px_-3px_rgba(0,104,95,0.25)] transition hover:brightness-110"
            >
              Cari Solusi
              <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-2xs font-bold tracking-[0.05em] text-muted uppercase">Populer:</span>
            {popularKeywords.map((k) => (
              <button
                key={k.label}
                type="button"
                onClick={() => {
                  onQueryChange(k.query);
                  document.getElementById('daftar-faq')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-full bg-surface-mid px-3 py-1 text-2xs font-medium tracking-label text-brand transition hover:bg-surface-high"
              >
                # {k.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
