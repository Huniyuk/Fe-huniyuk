import { Icon } from '@iconify/react';
import type { FaqEntry } from '@/features/info-pages/data/faq.data';

interface FaqListProps {
  entries: FaqEntry[];
  query: string;
  onReset: () => void;
}

/** Accordion FAQ memakai <details> native (keyboard & screen-reader friendly tanpa JS tambahan). */
export function FaqList({ entries, query, onReset }: FaqListProps) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-line bg-white p-10 text-center">
        <Icon icon="material-symbols:search-off" className="size-10 text-muted" aria-hidden="true" />
        <p className="text-base font-semibold text-ink">Tidak ada hasil untuk “{query}”</p>
        <p className="text-sm text-body">Coba kata kunci lain atau hubungi tim bantuan kami di bawah.</p>
        <button type="button" onClick={onReset} className="rounded-full bg-brand/10 px-4 py-2 text-sm font-semibold text-brand hover:bg-brand/15">
          Tampilkan semua pertanyaan
        </button>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {entries.map((faq, i) => (
        <li key={faq.question}>
          <details
            open={i === 0 && !query}
            className="group rounded-2xl border border-line/60 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition open:border-brand/30 open:shadow-[0_10px_25px_-12px_rgba(0,104,95,0.25)]"
          >
            <summary className="flex cursor-pointer list-none items-start gap-4 p-5 [&::-webkit-details-marker]:hidden">
              <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                <span className="text-2xs font-bold tracking-[0.08em] text-brand uppercase">{faq.category}</span>
                <span className="text-base leading-6 font-semibold text-ink">{faq.question}</span>
              </span>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-mid text-brand transition group-open:rotate-45 group-open:bg-brand group-open:text-white">
                <Icon icon="material-symbols:add" className="size-5" aria-hidden="true" />
              </span>
            </summary>
            <p className="px-5 pb-5 text-sm leading-6 text-body">{faq.answer}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
