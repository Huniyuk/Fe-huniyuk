import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { SectionHeading } from '@/features/landing/components/SectionHeading';
import { advantages } from '@/features/landing/data/landing.data';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

export function AdvantageSection() {
  return (
    <section id="keunggulan" aria-labelledby="keunggulan-title" className="scroll-mt-20 bg-white py-16 lg:py-28">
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

        <MotionGroup as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a, i) => {
            const isMintCard = i % 2 === 1;
            return (
              <MotionItem
                as="li"
                index={i}
                hover
                key={a.title}
                className={cn(
                  'flex flex-col gap-4 rounded-tl-[36px] rounded-tr-xl rounded-br-[36px] rounded-bl-xl p-7 transition-shadow duration-300 hover:shadow-[0_20px_35px_-12px_rgba(0,104,95,0.15)]',
                  isMintCard ? 'bg-[#D1FDE7]/85' : 'bg-[#F4F6FD]',
                )}
              >
                <span className="flex size-13 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_10px_20px_-4px_rgba(0,104,95,0.3)]">
                  <Icon icon={a.icon} className={a.iconClassName ?? 'size-6'} aria-hidden="true" />
                </span>
                <h3 className="pt-2 text-lg leading-7 font-bold text-ink">{a.title}</h3>
                <p className="flex-1 text-xs leading-[22px] text-body sm:text-sm">{a.description}</p>
                <p className="flex items-center gap-1.5 pt-2 text-xs leading-4 font-bold tracking-[0.02em] text-brand">
                  <Icon icon="material-symbols:check-circle-outline" className="size-4 shrink-0" aria-hidden="true" />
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
