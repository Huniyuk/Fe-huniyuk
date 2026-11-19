import { Icon } from '@iconify/react';
import { InfoLayout } from '@/features/info-pages/components/InfoLayout';
import { ContactForm } from '@/features/info-pages/components/ContactForm';

const quickContacts = [
  { icon: 'material-symbols:call-outline', label: 'No Hp / WA', value: '+62 897 0245 793', note: 'Layanan Info Kos 24/7', href: 'https://wa.me/628970245793' },
  { icon: 'material-symbols:mail-outline', label: 'Email Resmi', value: 'halo@huniyuk.id', note: 'kontak@kospedia.id', href: 'mailto:halo@huniyuk.id' },
];

function OfficeMap() {
  return (
    <div className="flex w-full max-w-[583px] rounded-3xl border border-white/60 bg-white p-4 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] lg:h-[530px]">
      <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200/70 bg-[#f4f3ed] shadow-[inset_0_2px_4px_1px_rgba(0,0,0,0.05)]">
        <img
          src="/images/contact/office-map.svg"
          alt="Peta lokasi HuniYuk Kos Hub di Kebon Kacang, Jakarta Pusat"
          className="h-80 w-full object-cover sm:h-[420px] lg:h-full"
        />
        <div className="absolute inset-x-3.5 bottom-3.5 flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <img src="/images/kospedia-logo.png" alt="" className="size-9 object-cover" />
            <div>
              <p className="text-sm font-bold text-slate-800">HuniYuk Kos Hub - Kebon Kacang</p>
              <p className="text-xs font-medium text-slate-500">Sentra Kurasi Juragan Kos • Buka Setiap Hari 08.00 - 20.00 WIB</p>
            </div>
          </div>
          <a
            href="https://maps.google.com/?q=Kebon+Kacang+Jakarta"
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1 self-start rounded-lg bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700 hover:bg-teal-100 sm:self-auto"
          >
            Buka Rute
            <Icon icon="material-symbols:directions-outline" className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function ContactView() {
  return (
    <InfoLayout title="Kontak Kami">
      <div className="mx-auto max-w-[1295px] px-4 pt-8 pb-16 sm:px-6 lg:px-10 lg:pb-24">
        <section
          aria-labelledby="kontak-title"
          className="relative overflow-hidden rounded-3xl bg-[linear-gradient(145deg,var(--color-teal-600)_0%,var(--color-teal-700)_50%,var(--color-teal-950)_100%)] p-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] sm:p-10 lg:p-14"
        >
          <img src="/images/contact/topo-pattern.svg" alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full object-cover opacity-20 mix-blend-screen" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col">
              <p className="w-fit border-b-2 border-teal-300 pb-1.5 text-xs font-bold tracking-[0.28em] text-teal-200 uppercase">Kontak</p>
              <h1 id="kontak-title" className="pt-3 pb-3 text-[36px] leading-10 font-extrabold tracking-[-0.025em] text-white">
                Kontak Kami
              </h1>
              <p className="pb-6 text-base leading-6 text-teal-50/90">
                Tim HuniYuk siap membantu Anda! Jika Anda memiliki pertanyaan seputar booking kos, verifikasi kamar, kemitraan
                juragan kos, atau ingin bekerja sama, hubungi kami melalui formulir di bawah ini.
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

            <div className="flex justify-center">
              <OfficeMap />
            </div>
          </div>
        </section>
      </div>
    </InfoLayout>
  );
}
