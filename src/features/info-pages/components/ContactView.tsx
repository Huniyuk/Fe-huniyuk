import { Icon } from '@iconify/react';
import { InfoLayout } from '@/features/info-pages/components/InfoLayout';
import { ContactForm } from '@/features/info-pages/components/ContactForm';

const quickContacts = [
  { icon: 'material-symbols:call-outline', label: 'No Hp / WA', value: '+62 897 0245 793', note: 'Layanan Info Kos 24/7', href: 'https://wa.me/628970245793' },
  { icon: 'material-symbols:mail-outline', label: 'Email Resmi', value: 'halo@huniyuk.id', note: 'kontak@huniyuk.id', href: 'mailto:halo@huniyuk.id' },
];

export function ContactView() {
  return (
    <InfoLayout title="Kontak Kami">
      <div className="mx-auto max-w-[1295px] px-4 pt-8 pb-16 sm:px-6 lg:px-10 lg:pb-24">
        <section
          aria-labelledby="kontak-title"
          className="relative overflow-hidden rounded-3xl bg-[linear-gradient(145deg,var(--color-teal-600)_0%,var(--color-teal-700)_50%,var(--color-teal-950)_100%)] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]"
        >
          <img
            src="/images/contact/topo-pattern.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full object-cover opacity-20 mix-blend-screen"
          />

          <div className="relative grid items-end gap-8 lg:grid-cols-12">
            <div className="flex flex-col p-6 sm:p-10 lg:col-span-6 lg:py-14 lg:pr-4 lg:pl-14">
              <p className="w-fit border-b-2 border-teal-300 pb-1.5 text-xs font-bold tracking-[0.28em] text-teal-200 uppercase">
                Kontak
              </p>
              <h1 id="kontak-title" className="pt-3 pb-3 text-[34px] leading-10 font-extrabold tracking-[-0.025em] text-white sm:text-[36px]">
                Kontak Kami
              </h1>
              <p className="pb-6 text-sm leading-6 text-teal-50/90 sm:text-base">
                Tim HuniYuk siap membantu Anda! Jika Anda memiliki pertanyaan seputar booking kos, verifikasi kamar,
                kemitraan juragan kos, atau ingin bekerja sama, hubungi kami melalui formulir di bawah ini.
              </p>

              <ContactForm />

              <ul className="mt-6 grid gap-4 border-t border-teal-400/30 pt-5 sm:grid-cols-2">
                {quickContacts.map((c) => (
                  <li key={c.label} className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white shadow-xs backdrop-blur-xs">
                      <Icon icon={c.icon} className="size-4" aria-hidden="true" />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="text-xs font-medium text-teal-200">{c.label}</span>
                      <a href={c.href} className="truncate text-sm font-bold text-white hover:underline">
                        {c.value}
                      </a>
                      <span className="text-[11px] text-teal-200/80">{c.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative flex items-end justify-end lg:col-span-6 lg:self-stretch">
              <img
                src="/images/contact/boarding-house.webp"
                alt="Ilustrasi bangunan kos modern HuniYuk"
                className="max-h-[460px] w-full object-contain object-right-bottom lg:max-h-[760px] lg:object-cover lg:object-left-bottom"
              />
            </div>
          </div>
        </section>
      </div>
    </InfoLayout>
  );
}
