import { Icon } from '@iconify/react';
import { useUlasan } from '@/features/katalog';
import { SectionHeading } from '@/features/landing/components/SectionHeading';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { initialsOf } from '@/shared/utils/initials';

const MAX_REVIEWS = 6;

const FALLBACK_REVIEWS = [
  {
    id: 'fallback-1',
    userName: 'Nadira Putri S.',
    kosName: 'Mahasiswi FEB Universitas Indonesia',
    rating: 5,
    comment:
      'Sebagai maba asal Surabaya yang kuliah di UI Depok, saya sempat bingung cari kos. Berkat HuniYuk, saya dapat kos putri dengan gerbang smart lock 5 menit dari kampus. Fotonya sama persis dengan aslinya!',
  },
  {
    id: 'fallback-2',
    userName: 'Bagas Wicaksono',
    kosName: 'Product Designer di Sudirman SCBD',
    rating: 5,
    comment:
      'Kerja di SCBD butuh kosan strategis yang dekat stasiun KRL. Nemu kos di Tebet lewat HuniYuk prosesnya cuma 1 jam sampai deal. Fasilitas WiFi 100Mbps sangat menunjang WFH tanpa kendala.',
  },
  {
    id: 'fallback-3',
    userName: 'Farah Anindita',
    kosName: 'Data Analyst BSD Digital Hub',
    rating: 5,
    comment:
      'Paling suka sama fitur escrow payment-nya. Dulu pernah tertipu transfer DP langsung ke oknum kos abal-abal di medsos. Di HuniYuk uang baru cair ke pemilik setelah saya pegang kunci kamar!',
  },
];

export function TestimonialSection() {
  const { data } = useUlasan();
  const apiReviews = (data ?? []).filter((u) => u.comment).slice(0, MAX_REVIEWS);
  const reviews = apiReviews.length > 0 ? apiReviews : FALLBACK_REVIEWS;

  return (
    <section aria-labelledby="testimoni-title" className="bg-surface py-16 lg:py-28">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-14 px-4 sm:px-6 lg:px-12">
        <SectionHeading
          id="testimoni-title"
          align="center"
          eyebrowStyle="text"
          eyebrow="Cerita Dari Penghuni"
          title="Kata Mereka yang Sudah Menemukan Kos Impian"
          description="Lebih dari 40.000 mahasiswa dan pekerja kantoran telah menghemat waktu serta terhindar dari kos mengecewakan melalui HuniYuk."
        />

        <MotionGroup as="ul" className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((u, i) => (
            <MotionItem as="li" index={i} hover key={u.id}>
              <figure className="flex h-full flex-col overflow-hidden rounded-3xl bg-surface-low drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                <div className="flex flex-1 flex-col gap-4 p-8 pb-6">
                  <div className="flex text-brand" role="img" aria-label={`Rating ${u.rating} dari 5`}>
                    {Array.from({ length: 5 }, (_, idx) => (
                      <Icon
                        key={idx}
                        icon={idx < Math.round(u.rating) ? 'material-symbols:star-rounded' : 'material-symbols:star-outline-rounded'}
                        className="size-[17px]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="text-base leading-[26px] text-ink italic">“{u.comment}”</blockquote>
                </div>
                <figcaption className="flex items-center gap-4 bg-surface-high/40 px-6 pt-4 pb-6">
                  <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                    {initialsOf(u.userName)}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-lg leading-[26px] font-bold text-ink">{u.userName}</span>
                    {u.kosName && (
                      <span className="text-2xs font-medium tracking-label text-body">
                        {apiReviews.length > 0 ? `Penghuni ${u.kosName}` : u.kosName}
                      </span>
                    )}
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