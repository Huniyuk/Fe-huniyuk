import { useState } from 'react';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { cn } from '@/shared/utils/cn';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { helpActions, trustPillars } from '@/features/info-pages/data/faq.data';

export function TrustPillars() {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {trustPillars.map((p) => (
        <li
          key={p.title}
          className="flex items-start gap-4 rounded-2xl border border-white bg-white p-5 shadow-[0_8px_24px_-12px_rgba(0,104,95,0.14)]"
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <Icon icon={p.icon} className="size-6" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-bold text-ink">{p.title}</h3>
            <p className="text-xs leading-5 text-body">{p.desc}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function LiveAssistance() {
  return (
    <section aria-labelledby="bantuan-title" className="relative overflow-hidden rounded-3xl bg-surface-mid p-6 sm:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-16 size-72 rounded-full bg-brand/10" />

      <div className="relative grid items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-5">
          <p className="flex w-fit items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-2xs font-bold text-brand">
            <Icon icon="material-symbols:support-agent" className="size-3.5" aria-hidden="true" />
            Customer Care HuniYuk
          </p>
          <h2 id="bantuan-title" className="text-2xl leading-8 font-extrabold text-ink sm:text-[28px] sm:leading-9">
            Masih Belum Menemukan Jawaban yang Dicari?
          </h2>
          <p className="text-sm leading-6 text-body">
            Tim Customer Service dan Layanan Konsultasi Kos kami siap mendampingi Anda setiap hari mulai pukul 08.00 – 22.00 WIB
            untuk memastikan kenyamanan hunian tanpa beban.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {helpActions.map((a, i) => {
            const isMint = a.accent === 'mint';
            return (
              <MotionItem
                as="li"
                index={i}
                hover
                key={a.title}
                className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-[0_8px_20px_-10px_rgba(0,104,95,0.14)]"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      'flex size-10 items-center justify-center rounded-xl',
                      isMint ? 'bg-[#D1FBEC] text-brand-green' : 'bg-surface-low text-ink',
                    )}
                  >
                    <Icon icon={a.icon} className="size-5" aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-0.5 text-[10px] font-bold',
                      isMint ? 'bg-[#D1FBEC] text-brand-green' : 'bg-surface-low text-muted',
                    )}
                  >
                    {a.badge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <h3 className="text-base font-bold text-ink">{a.title}</h3>
                  <p className="text-xs leading-5 text-body">{a.desc}</p>
                </div>
                <a
                  href={a.href}
                  target={a.href.startsWith('http') ? '_blank' : undefined}
                  rel={a.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={cn(
                    'flex items-center gap-1.5 text-xs font-bold hover:underline',
                    isMint ? 'text-brand' : 'text-ink',
                  )}
                >
                  {a.cta}
                  <Icon
                    icon={isMint ? 'material-symbols:arrow-forward' : 'material-symbols:mail-outline'}
                    className="size-3.5"
                    aria-hidden="true"
                  />
                </a>
              </MotionItem>
            );
          })}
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

  const btn = 'flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold transition disabled:cursor-default';

  return (
    <section
      aria-label="Umpan balik halaman"
      className="mx-auto flex w-full max-w-[720px] flex-col items-center gap-3 rounded-2xl bg-surface-low px-6 py-7 text-center"
    >
      <p className="text-base font-bold text-ink">Apakah artikel dan panduan di halaman ini membantu Anda?</p>
      <p className="text-xs text-body">
        Beri kami umpan balik singkat untuk membantu menyempurnakan informasi sewa kos di HuniYuk.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-1">
        <button
          type="button"
          disabled={vote !== null}
          aria-pressed={vote === 'yes'}
          onClick={() => choose('yes')}
          className={cn(
            btn,
            vote === 'yes'
              ? 'border-brand bg-brand text-white'
              : 'border-line bg-white text-ink shadow-xs hover:border-brand hover:text-brand',
          )}
        >
          <Icon icon="material-symbols:thumb-up-outline" className="size-4" aria-hidden="true" />
          Ya, Sangat Jelas
        </button>
        <button
          type="button"
          disabled={vote !== null}
          aria-pressed={vote === 'no'}
          onClick={() => choose('no')}
          className={cn(
            btn,
            vote === 'no' ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink shadow-xs hover:border-ink',
          )}
        >
          <Icon icon="material-symbols:thumb-down-outline" className="size-4" aria-hidden="true" />
          Masih Membingungkan
        </button>
      </div>
    </section>
  );
}
