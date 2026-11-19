import { Icon } from '@iconify/react';
import { missions } from '@/features/info-pages/data/about.data';
import { SectionEyebrow } from '@/features/info-pages/components/about/AboutStory';

export function AboutVisionMission() {
  return (
    <section aria-labelledby="vm-title" className="bg-surface-low px-4 py-16 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-[968px] flex-col gap-10">
        <div className="flex max-w-[581px] flex-col gap-3">
          <SectionEyebrow>Arah &amp; Komitmen</SectionEyebrow>
          <h2 id="vm-title" className="text-2xl leading-9 font-extrabold text-ink sm:text-[30px]">Visi &amp; Misi untuk Masa Depan Hunian Urban</h2>
          <p className="text-sm leading-6 text-body">Peta kompas kami dalam menghadirkan standar kenyamanan tempat tinggal bagi talenta masa depan Indonesia.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)]">
          <article className="flex min-w-0 flex-col gap-6 rounded-3xl bg-white p-6 shadow-[0_10px_30px_-12px_rgba(0,104,95,0.2)] sm:p-8">
            <div className="flex flex-col gap-2">
              <span className="flex items-center gap-2 text-2xs font-bold tracking-[0.1em] text-brand uppercase">
                <Icon icon="material-symbols:flag-outline" className="size-4" aria-hidden="true" />
                Misi Kami
              </span>
              <h3 className="text-xl font-bold text-ink">Tiga Langkah Konkret Setiap Hari</h3>
            </div>
            <ol className="flex flex-col gap-5">
              {missions.map((m, i) => (
                <li key={m.title} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-sm font-extrabold text-brand">0{i + 1}</span>
                  <span className="flex flex-col gap-1">
                    <h4 className="text-base font-bold text-ink">{m.title}</h4>
                    <p className="text-sm leading-6 text-body">{m.desc}</p>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-auto flex items-center gap-2 border-t border-line/60 pt-4 text-xs text-muted">
              <Icon icon="material-symbols:gavel" className="size-4" aria-hidden="true" />
              Dipantau dan diawasi standar kepatuhan regulasi sewa menyewa Indonesia
            </p>
          </article>

          <article className="relative flex min-w-0 flex-col gap-5 overflow-hidden rounded-3xl bg-[linear-gradient(160deg,var(--color-teal-600)_0%,var(--color-teal-800)_60%,var(--color-teal-950)_100%)] p-6 text-white sm:p-8">
            <img src="/images/contact/topo-pattern.svg" alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full object-cover opacity-15 mix-blend-screen" />
            <span className="relative flex w-fit items-center gap-2 rounded-xl bg-white/15 px-3 py-1.5 text-2xs font-bold tracking-[0.1em] uppercase backdrop-blur-sm">
              <Icon icon="material-symbols:visibility-outline" className="size-4" aria-hidden="true" />
              Visi Kami
            </span>
            <h3 className="relative text-2xl leading-8 font-extrabold">Menjadi Ekosistem PropTech Hunian Kos Nomor Satu di Asia Tenggara</h3>
            <p className="relative text-sm leading-6 text-teal-50/90">
              Mewujudkan standar hunian indekos yang sehat, higienis, berteknologi mutakhir, dan terjangkau secara finansial bagi
              seluruh generasi muda yang tengah merintis masa depan.
            </p>
            <div className="relative mt-auto rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
              <p className="text-2xs font-bold tracking-[0.1em] text-teal-200 uppercase">Target Jangka Panjang</p>
              <p className="pt-1 text-xl font-extrabold">100.000 Kamar di 2027</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
