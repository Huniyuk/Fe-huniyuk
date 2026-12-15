import { Icon } from '@iconify/react';
import { SectionHeading } from '@/features/landing/components/SectionHeading';
import { faqs } from '@/features/landing/data/social-proof.data';

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 bg-[#F4F6FD] py-16 lg:py-28">
      <div className="mx-auto flex max-w-[880px] flex-col gap-12 px-4 sm:px-6 lg:px-12">
        <SectionHeading
          id="faq-title"
          align="center"
          eyebrowStyle="text"
          eyebrow="Pusat Informasi"
          title="Pertanyaan Seputar Sewa Kos"
          description="Punya pertanyaan sebelum memesan kamar? Temukan jawaban ringkas atas pertanyaan paling umum berikut."
        />

        <div className="flex flex-col gap-3.5">
          {faqs.map((f) => (
            <details
              key={f.question}
              name="faq"
              className="group rounded-2xl bg-white px-6 py-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition open:ring-1 open:ring-brand/20"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm leading-snug font-bold text-ink sm:text-base [&::-webkit-details-marker]:hidden">
                {f.question}
                <Icon
                  icon="material-symbols:keyboard-arrow-down-rounded"
                  className="size-6 shrink-0 text-brand transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pt-3 text-xs leading-relaxed text-body sm:text-sm">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
