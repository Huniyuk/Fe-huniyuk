import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { SectionHeading } from '@/features/landing/components/SectionHeading';
import { ACCENTS, advantages } from '@/features/landing/data/landing.data';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

export function AdvantageSection() {
  return (
    <section id="keunggulan" aria-labelledby="keunggulan-title" className="scroll-mt-20 bg-surface py-16 lg:py-28">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-14 px-4 sm:px-6 lg:px-12">
        <SectionHeading
          id="keunggulan-title"
          align="center"
          eyebrowStyle="pill"
          icon="material-symbols:shield-outline"
          eyebrow="Standar Perlindungan Penyewa"
          title="Kenapa Cari dan Sewa Kos Lebih Tenang di HuniYuk?"
          description="Kami menyingkirkan drama kos tidak sesuai foto, biaya siluman, dan penipuan uang muka dengan sistem kurasi berstandar industri."
        />

        <MotionGroup as="ul" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a, i) => {
            const accent = ACCENTS[a.accent];
            return (
              <MotionItem as="li" index={i} hover key={a.title} className="flex flex-col gap-4 rounded-3xl bg-surface-low p-8">
                <span className={cn('flex size-14 items-center justify-center rounded-2xl text-white', accent.solid, accent.shadow)}>
                  <Icon icon={a.icon} className={a.iconClassName ?? 'size-7'} aria-hidden="true" />
                </span>
                <h3 className="pt-2 text-xl leading-7 font-bold text-ink">{a.title}</h3>
                <p className="flex-1 text-sm leading-[23px] text-body">{a.description}</p>
                <p className={cn('flex items-center gap-1.5 pt-2 text-xs leading-4 font-semibold tracking-[0.02em]', accent.text)}>
                  <Icon icon="material-symbols:check-circle-outline" className="size-4" aria-hidden="true" />
                  {a.badge}
                </p>
              </MotionItem>
            );
          })}
        </MotionGroup>
      </div>
    </section>
  );
}
