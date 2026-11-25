import { Icon } from '@iconify/react';
import { useUlasan } from '@/features/katalog';
import { SectionHeading } from '@/features/landing/components/SectionHeading';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

const MAX_REVIEWS = 6;
const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

export function TestimonialSection() {
  const { data } = useUlasan();
  const reviews = (data ?? []).filter((u) => u.comment).slice(0, MAX_REVIEWS);
  if (reviews.length === 0) return null;

  return (
    <section aria-labelledby="testimoni-title" className="bg-surface py-16 lg:py-28">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-14 px-4 sm:px-6 lg:px-12">
        <SectionHeading
          id="testimoni-title"
          align="center"
          eyebrowStyle="text"
          eyebrow="Cerita Dari Penghuni"
          title="Kata Mereka yang Sudah Menemukan Kos Impian"
          description="Ulasan asli dari penghuni kos yang menyewa lewat HuniYuk."
        />

        <MotionGroup as="ul" className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((u, i) => (
            <MotionItem as="li" index={i} hover key={u.id}>
              <figure className="flex h-full flex-col overflow-hidden rounded-3xl bg-surface-low drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                <div className="flex flex-1 flex-col gap-4 p-8 pb-6">
                  <div className="flex text-brand" role="img" aria-label={`Rating ${u.rating} dari 5`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Icon
                        key={i}
                        icon={i < Math.round(u.rating) ? 'material-symbols:star-rounded' : 'material-symbols:star-outline-rounded'}
                        className="size-[17px]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="text-base leading-[26px] text-ink italic">“{u.comment}”</blockquote>
                </div>
                <figcaption className="flex items-center gap-4 bg-surface-high/40 px-6 pt-4 pb-6">
                  <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                    {initials(u.userName)}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-lg leading-[26px] font-bold text-ink">{u.userName}</span>
                    {u.kosName && <span className="text-2xs font-medium tracking-label text-body">Penghuni {u.kosName}</span>}
                  </span>
                </figcaption>
              </figure>
            </MotionItem>
          ))}
        </MotionGroup>
      </div>
    </section>
  );
}
