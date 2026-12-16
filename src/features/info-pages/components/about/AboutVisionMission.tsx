import { Icon } from '@iconify/react';
import { missions } from '@/features/info-pages/data/about.data';

const missionIcons = [
  'material-symbols:photo-camera-outline',
  'material-symbols:storefront-outline',
  'material-symbols:shield-lock-outline',
];

export function AboutVisionMission() {
  return (
    <section aria-labelledby="vm-title" className="bg-surface-low px-4 py-16 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-[968px] flex-col gap-10">
        <div className="mx-auto flex max-w-[581px] flex-col items-center gap-2 text-center">
          <p className="text-2xs font-bold tracking-[0.12em] text-brand uppercase">Arah &amp; Komitmen</p>
          <h2 id="vm-title" className="text-2xl leading-9 font-extrabold text-ink sm:text-[30px]">
            Visi &amp; Misi untuk Masa Depan Hunian Urban
          </h2>
          <p className="text-sm leading-6 text-body">
            Peta kompas kami dalam menghadirkan standar kenyamanan tempat tinggal bagi talenta masa depan Indonesia.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.42fr)]">
          <article className="relative flex min-w-0 flex-col gap-5 overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#00685F_0%,#005049_100%)] p-6 text-white shadow-[0_20px_40px_-15px_rgba(0,104,95,0.35)] sm:p-8">
            <img
              src="/images/contact/topo-pattern.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full object-cover opacity-15 mix-blend-screen"
            />
            <span className="relative flex size-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <Icon icon="material-symbols:visibility-outline" className="size-5" aria-hidden="true" />
            </span>
            <div className="relative flex flex-col gap-2">
              <p className="text-2xs font-bold tracking-[0.1em] text-mint uppercase">Visi Kami</p>
              <h3 className="text-xl leading-7 font-extrabold sm:text-2xl sm:leading-8">
                Menjadi Ekosistem PropTech Hunian Kos Nomor Satu di Asia Tenggara
              </h3>
            </div>
            <p className="relative text-sm leading-6 text-teal-50/90">
              Mewujudkan standar hunian indekos yang sehat, higienis, berteknologi mutakhir, dan terjangkau secara finansial bagi
              seluruh generasi muda yang tengah merintis masa depan.
            </p>
            <div className="relative mt-auto flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <span className="text-[10px] font-bold tracking-[0.08em] text-teal-200 uppercase">Target Jangka Panjang</span>
              <span className="text-sm font-extrabold text-white">100.000 Kamar di 2027</span>
            </div>
          </article>

          <article className="flex min-w-0 flex-col gap-6 rounded-3xl bg-white p-6 shadow-[0_10px_30px_-12px_rgba(0,104,95,0.16)] sm:p-8">
            <div className="flex flex-col gap-2">
              <span className="flex size-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Icon icon="material-symbols:rocket-launch-outline" className="size-5" aria-hidden="true" />
              </span>
              <p className="pt-1 text-2xs font-bold tracking-[0.1em] text-brand uppercase">Misi Kami</p>
              <h3 className="text-xl font-bold text-ink">Tiga Langkah Konkret Setiap Hari</h3>
            </div>
            <ol className="flex flex-col gap-5">
              {missions.map((m, i) => (
                <li key={m.title} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-low text-brand">
                    <Icon icon={missionIcons[i] ?? 'material-symbols:check'} className="size-4" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col gap-1">
                    <h4 className="text-sm font-bold text-ink sm:text-base">{m.title}</h4>
                    <p className="text-xs leading-5 text-body sm:text-sm sm:leading-6">{m.desc}</p>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-auto flex items-center gap-2 border-t border-line/60 pt-4 text-xs text-muted">
              <Icon icon="material-symbols:check-circle-outline" className="size-4 text-brand-green" aria-hidden="true" />
              Dipantau dan diawasi standar kepatuhan regulasi sewa menyewa Indonesia
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
