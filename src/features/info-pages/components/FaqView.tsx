import { useDeferredValue, useMemo, useState } from 'react';
import { InfoLayout } from '@/features/info-pages/components/InfoLayout';
import { FaqHero } from '@/features/info-pages/components/faq/FaqHero';
import { EscrowCard } from '@/features/info-pages/components/faq/EscrowCard';
import { FaqList } from '@/features/info-pages/components/faq/FaqList';
import { FeedbackWidget, LiveAssistance, TrustPillars } from '@/features/info-pages/components/faq/FaqSupport';
import { faqEntries } from '@/features/info-pages/data/faq.data';

const normalize = (s: string) => s.toLowerCase().normalize('NFKD');

export function FaqView() {
  const [query, setQuery] = useState('');
  const deferred = useDeferredValue(query);

  const filtered = useMemo(() => {
    const words = normalize(deferred).split(/\s+/).filter(Boolean);
    if (words.length === 0) return faqEntries;
    return faqEntries.filter((f) => {
      const hay = normalize(`${f.category} ${f.question} ${f.answer} ${(f.keywords ?? []).join(' ')}`);
      return words.every((w) => hay.includes(w));
    });
  }, [deferred]);

  return (
    <InfoLayout title="Bantuan & FAQ">
      <FaqHero query={query} onQueryChange={setQuery} />

      <div className="mx-auto flex max-w-[1240px] flex-col gap-16 px-4 pb-20 sm:px-6 lg:px-10">
        <section id="daftar-faq" aria-labelledby="faq-list-title" className="grid scroll-mt-28 grid-cols-1 gap-8 lg:grid-cols-[380px_minmax(0,1fr)]">
          <div className="min-w-0 lg:order-2">
            <div className="flex items-end justify-between gap-4 pb-5">
              <h2 id="faq-list-title" className="text-2xl font-extrabold text-ink">
                Pertanyaan yang Sering Diajukan
              </h2>
              <span className="shrink-0 text-sm text-muted">{filtered.length} topik</span>
            </div>
            <FaqList entries={filtered} query={deferred} onReset={() => setQuery('')} />
          </div>
          <div className="min-w-0 lg:order-1">
            <EscrowCard />
          </div>
        </section>

        <LiveAssistance />
        <FeedbackWidget />
        <TrustPillars />
      </div>
    </InfoLayout>
  );
}
