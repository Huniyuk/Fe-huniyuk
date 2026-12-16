import { Icon } from '@iconify/react';
import type { FaqEntry } from '@/features/info-pages/data/faq.data';

interface FaqListProps {
  entries: FaqEntry[];
  query: string;
  onReset: () => void;
}

export function FaqList({ entries, query, onReset }: FaqListProps) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-line bg-white p-10 text-center">
        <Icon icon="material-symbols:search-off" className="size-10 text-muted" aria-hidden="true" />
        <p className="text-base font-semibold text-ink">Tidak ada hasil untuk “{query}”</p>
        <p className="text-sm text-body">Coba kata kunci lain atau hubungi tim bantuan kami di bawah.</p>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full bg-brand/10 px-4 py-2 text-sm font-semibold text-brand hover:bg-brand/15"
        >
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
            className="group rounded-2xl border border-line/50 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition open:border-brand/30 open:shadow-[0_10px_25px_-12px_rgba(0,104,95,0.2)]"
          >
            <summary className="flex cursor-pointer list-none items-center gap-4 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Icon icon={faq.icon} className="size-5" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-[10px] font-bold tracking-[0.08em] text-brand uppercase">{faq.category}</span>
                <span className="text-sm leading-5 font-bold text-ink sm:text-[15px] sm:leading-6">{faq.question}</span>
              </span>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted transition group-open:rotate-180 group-open:text-brand">
                <Icon icon="material-symbols:keyboard-arrow-down" className="size-5" aria-hidden="true" />
              </span>
            </summary>
            <p className="px-5 pb-5 text-sm leading-6 text-body sm:pl-[76px]">{faq.answer}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
