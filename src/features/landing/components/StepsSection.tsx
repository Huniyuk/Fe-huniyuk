import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { SectionHeading } from '@/features/landing/components/SectionHeading';
import { ACCENTS, rentSteps } from '@/features/landing/data/landing.data';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

export function StepsSection() {
  return (
    <section aria-labelledby="cara-sewa-title" className="bg-surface-low py-16 lg:py-28">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-16 px-4 sm:px-6 lg:px-12">
        <SectionHeading
          id="cara-sewa-title"
          align="center"
          eyebrowStyle="text"
          eyebrow="Panduan Praktis"
          title="Cara Mudah Sewa Kos di Huniyuk"
          description="Hanya dalam 4 langkah terstruktur, kamu sudah bisa mengamankan kamar kos idaman tanpa harus lelah berkeliling panas-panasan."
        />

        <MotionGroup as="ol" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {rentSteps.map((s, i) => {
            const accent = ACCENTS[s.accent];
            const number = String(i + 1).padStart(2, '0');
            return (
              <MotionItem as="li" index={i} hover key={s.title} className="flex flex-col gap-5 rounded-3xl bg-white p-7 drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                <div className="flex items-center justify-between">
                  <span className="text-[32px] leading-10 font-extrabold tracking-[-0.02em] text-aqua-strong" aria-hidden="true">
                    {number}
                  </span>
                  <span className={cn('flex size-12 items-center justify-center rounded-2xl', accent.soft, accent.text)}>
                    <Icon icon={s.icon} className="size-6" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg leading-[26px] font-bold text-ink">
                    {i + 1}. {s.title}
                  </h3>
                  <p className="text-sm leading-[23px] text-body">{s.description}</p>
                </div>
              </MotionItem>
            );
          })}
        </MotionGroup>
      </div>
    </section>
  );
}
