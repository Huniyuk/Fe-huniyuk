import { useState } from 'react';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { cn } from '@/shared/utils/cn';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { helpActions, trustPillars } from '@/features/info-pages/data/faq.data';

export function LiveAssistance() {
  return (
    <section aria-labelledby="bantuan-title" className="relative overflow-hidden rounded-3xl bg-[linear-gradient(145deg,var(--color-teal-600)_0%,var(--color-teal-700)_50%,var(--color-teal-950)_100%)] p-6 sm:p-10">
      <img src="/images/contact/topo-pattern.svg" alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full object-cover opacity-15 mix-blend-screen" />
      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-3 lg:max-w-sm">
          <p className="text-2xs font-bold tracking-[0.1em] text-teal-200 uppercase">Bantuan Langsung</p>
          <h2 id="bantuan-title" className="text-2xl leading-8 font-extrabold text-white sm:text-3xl">
            Masih Belum Menemukan Jawaban yang Dicari?
          </h2>
          <p className="text-sm leading-6 text-teal-50/90">Tim layanan pelanggan dan teknisi kami siap membantu kamu kapan saja.</p>
        </div>

        <ul className="grid flex-1 gap-4 sm:grid-cols-3">
          {helpActions.map((a, i) => (
            <MotionItem
              as="li"
              index={i}
              hover
              key={a.title}
              className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/15"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl bg-white text-teal-700">
                  <Icon icon={a.icon} className="size-5" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-teal-300/20 px-2.5 py-0.5 text-2xs font-bold text-teal-100">{a.badge}</span>
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <h3 className="text-base font-bold text-white">{a.title}</h3>
                <p className="text-xs leading-5 text-teal-100/90">{a.desc}</p>
              </div>
              <a
                href={a.href}
                target={a.href.startsWith('http') ? '_blank' : undefined}
                rel={a.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-1 text-sm font-bold text-white hover:underline"
              >
                {a.cta}
                <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
              </a>
            </MotionItem>
          ))}
        </ul>
      </div>
    </section>
  );
}

type Vote = 'yes' | 'no' | null;

export function FeedbackWidget() {
  const [vote, setVote] = useState<Vote>(null);

  const choose = (v: Exclude<Vote, null>) => {
    setVote(v);
    toast.success(v === 'yes' ? 'Terima kasih atas masukannya!' : 'Masukan diterima, kami akan memperjelas panduan ini.');
  };

  const btn = 'flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition disabled:cursor-default';

  return (
    <section aria-label="Umpan balik halaman" className="flex flex-col items-center gap-4 rounded-3xl bg-surface-low p-6 text-center sm:flex-row sm:justify-between sm:text-left">
      <p className="text-base font-semibold text-ink">Apakah artikel dan panduan di halaman ini membantu Anda?</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          disabled={vote !== null}
          aria-pressed={vote === 'yes'}
          onClick={() => choose('yes')}
          className={cn(btn, vote === 'yes' ? 'border-brand bg-brand text-white' : 'border-line bg-white text-ink hover:border-brand hover:text-brand')}
        >
          <Icon icon="material-symbols:thumb-up-outline" className="size-4" aria-hidden="true" />
          Ya, Sangat Jelas
        </button>
        <button
          type="button"
          disabled={vote !== null}
          aria-pressed={vote === 'no'}
          onClick={() => choose('no')}
          className={cn(btn, vote === 'no' ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:border-ink')}
        >
          <Icon icon="material-symbols:thumb-down-outline" className="size-4" aria-hidden="true" />
          Masih Membingungkan
        </button>
      </div>
    </section>
  );
}

export function TrustPillars() {
  return (
    <ul className="grid gap-6 sm:grid-cols-3">
      {trustPillars.map((p) => (
        <li key={p.title} className="flex flex-col items-center gap-3 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <Icon icon={p.icon} className="size-7" aria-hidden="true" />
          </span>
          <h3 className="text-base font-bold text-ink">{p.title}</h3>
          <p className="max-w-xs text-sm leading-6 text-body">{p.desc}</p>
        </li>
      ))}
    </ul>
  );
}
