import { Icon } from '@iconify/react';
import { SectionHeading } from '@/features/landing/components/SectionHeading';
import { faqs } from '@/features/landing/data/social-proof.data';

/** Accordion memakai <details>/<summary> native: aksesibel & tanpa state JS. */
export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 bg-surface-low py-16 lg:py-28">
      <div className="mx-auto flex max-w-[908px] flex-col gap-12 px-4 sm:px-6 lg:px-12">
        <SectionHeading
          id="faq-title"
          align="center"
          eyebrowStyle="text"
          eyebrow="Pusat Informasi"
          title="Pertanyaan Seputar Sewa Kos"
          description="Punya pertanyaan sebelum memesan kamar? Temukan jawaban ringkas atas pertanyaan paling umum berikut."
        />

        <div className="flex flex-col gap-4">
          {faqs.map((f) => (
            <details
              key={f.question}
              name="faq"
              className="group rounded-3xl bg-white p-6 drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] open:ring-1 open:ring-brand/15"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base leading-[26px] font-bold text-ink sm:text-lg [&::-webkit-details-marker]:hidden">
                {f.question}
                <Icon
                  icon="material-symbols:keyboard-arrow-down"
                  className="size-6 shrink-0 text-brand transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pt-3 text-sm leading-[23px] text-body">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
