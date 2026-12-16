import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { missions } from '@/features/info-pages/data/about.data';

export function AboutVisionMission() {
  return (
    <section aria-labelledby="vm-title" className="bg-[#F3F4FC] px-4 py-16 sm:px-6 lg:px-12 lg:py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12">
        {/* Heading Center */}
        <div className="mx-auto flex max-w-xl flex-col items-center gap-2.5 text-center">
          <p className="text-2xs font-bold tracking-[0.12em] text-brand uppercase">
            Arah &amp; Komitmen
          </p>
          <h2 id="vm-title" className="text-2xl leading-tight font-extrabold text-ink sm:text-[34px]">
            Visi &amp; Misi untuk Masa Depan Hunian Urban
          </h2>
          <p className="text-xs leading-relaxed text-body sm:text-sm">
            Peta kompas kami dalam menghadirkan standar kenyamanan tempat tinggal bagi talenta masa depan Indonesia.
          </p>
        </div>

        {/* 2 Kolom: Kiri Visi Kami (Hijau), Kanan Misi Kami (Putih) */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Kartu Visi Kami (Kiri) */}
          <article className="relative flex min-h-[460px] min-w-0 flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-[linear-gradient(145deg,#00685F_0%,#087E71_55%,#004D46_100%)] p-7 text-white shadow-[0_20px_40px_-15px_rgba(0,104,95,0.35)] sm:p-10 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <span className="flex size-11 items-center justify-center rounded-xl bg-white/15 text-white">
                <Icon icon="material-symbols:visibility-outline" className="size-5" aria-hidden="true" />
              </span>

              <p className="text-2xs font-bold tracking-[0.1em] text-teal-200 uppercase">
                Visi Kami
              </p>

              <h3 className="text-2xl leading-[1.3] font-extrabold sm:text-[28px]">
                Menjadi Ekosistem PropTech Hunian Kos Nomor Satu di Asia Tenggara
              </h3>

              <p className="text-sm leading-6 text-teal-50/90 sm:text-[15px] sm:leading-7">
                Mewujudkan standar hunian indekos yang sehat, higienis, berteknologi mutakhir, dan terjangkau secara finansial bagi seluruh generasi muda yang tengah merintis masa depan.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/10 px-5 py-4 backdrop-blur-xs">
              <span className="text-2xs font-bold tracking-[0.08em] text-teal-200 uppercase">
                Target Jangka Panjang
              </span>
              <span className="text-sm font-extrabold text-white sm:text-base">
                100.000 Kamar di 2027
              </span>
            </div>
          </article>

          {/* Kartu Misi Kami (Kanan) */}
          <article className="flex min-h-[460px] min-w-0 flex-col justify-between gap-6 rounded-3xl bg-white p-7 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.1)] sm:p-10 lg:col-span-7">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#ECECFA] text-brand">
                  <Icon icon="material-symbols:rocket-launch-outline" className="size-5" aria-hidden="true" />
                </span>
                <p className="pt-1 text-2xs font-bold tracking-[0.1em] text-muted uppercase">
                  Misi Kami
                </p>
                <h3 className="text-xl font-extrabold text-ink sm:text-2xl">
                  Tiga Langkah Konkret Setiap Hari
                </h3>
              </div>

              <ol className="flex flex-col gap-5">
                {missions.map((m) => (
                  <li key={m.title} className="flex items-start gap-4">
                    <span className={cn('mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-xl', m.iconTone)}>
                      <Icon icon={m.icon} className="size-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-sm font-extrabold text-ink sm:text-base">{m.title}</h4>
                      <p className="text-xs leading-relaxed text-body sm:text-sm">{m.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <p className="flex items-center gap-2 pt-2 text-xs font-medium text-body sm:text-[13px]">
              <Icon icon="material-symbols:verified-user-outline" className="size-4 shrink-0 text-brand" aria-hidden="true" />
              Dipantau dan diawasi standar kepatuhan regulasi sewa menyewa Indonesia
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
