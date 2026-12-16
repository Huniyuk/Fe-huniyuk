import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';

const explore = [
  'Kos Dekat Kampus',
  'Kos Dekat Stasiun / MRT',
  'Kos Putri Eksklusif',
  'Kos Campur Modern',
  'Kos Harian & Bulanan',
];

const company = [
  { label: 'Tentang Kami', to: PATHS.about },
  { label: 'Testimoni Penyewa', to: `${PATHS.home}#testimoni` },
  { label: 'Pusat Bantuan & FAQ', to: PATHS.faq },
  { label: 'Karir', to: PATHS.about },
  { label: 'Syarat & Ketentuan', to: PATHS.faq },
  { label: 'Kebijakan Privasi', to: PATHS.faq },
];

const socials = [
  { label: 'TikTok', icon: 'ic:baseline-tiktok', href: 'https://tiktok.com' },
  { label: 'X', icon: 'ri:twitter-x-fill', href: 'https://x.com' },
  { label: 'Instagram', icon: 'mdi:instagram', href: 'https://instagram.com' },
];

const linkClass = 'text-sm leading-5 text-teal-100/90 transition hover:text-white';

export function SiteFooter() {
  return (
    <footer className="bg-[#F3F4FC]">
      <div className="rounded-t-[40px] bg-[#00685F] text-white sm:rounded-t-[48px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 pt-11 pb-8 sm:px-8 lg:px-12">
          {/* Grid 4 Kolom Utama */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
            {/* Kolom 1: Brand & Kontak */}
            <div className="flex flex-col gap-3.5 lg:col-span-5">
              <Link to={PATHS.home} className="inline-flex w-fit items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg border-2 border-white text-white">
                  <Icon icon="material-symbols:home-rounded" className="size-5" aria-hidden="true" />
                </span>
                <span className="text-xl font-extrabold tracking-tight text-white">HuniYuk</span>
              </Link>

              <p className="max-w-[360px] text-sm leading-relaxed text-teal-100/90">
                Platform pencarian hunian kos terverifikasi, nyaman, dan transparan di seluruh kota pendidikan dan pusat bisnis Indonesia.
              </p>

              <ul className="flex flex-col gap-2 pt-0.5 text-sm text-teal-100/95">
                <li className="flex items-start gap-2.5">
                  <Icon
                    icon="material-symbols:location-on-outline"
                    className="mt-0.5 size-4 shrink-0 text-teal-200"
                    aria-hidden="true"
                  />
                  <span className="max-w-[330px] leading-snug">
                    Gedung Graha Paramita Lt. 8, Jl. TB Simatupang No. 42, Cilandak, Jakarta Selatan 12430
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Icon icon="material-symbols:call-outline" className="size-4 shrink-0 text-teal-200" aria-hidden="true" />
                  <span>+62 (021) 5082-9900</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Icon icon="material-symbols:mail-outline" className="size-4 shrink-0 text-teal-200" aria-hidden="true" />
                  <span>halo@huniyuk.id</span>
                </li>
              </ul>
            </div>

            {/* Kolom 2: Jelajahi Kos */}
            <nav aria-label="Jelajahi kos" className="flex flex-col gap-3 lg:col-span-2">
              <h2 className="text-base font-bold text-white">Jelajahi Kos</h2>
              <ul className="flex flex-col gap-2">
                {explore.map((label) => (
                  <li key={label}>
                    <Link to={`${PATHS.home}#rekomendasi`} className={linkClass}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Kolom 3: Perusahaan */}
            <nav aria-label="Perusahaan" className="flex flex-col gap-3 lg:col-span-2">
              <h2 className="text-base font-bold text-white">Perusahaan</h2>
              <ul className="flex flex-col gap-2">
                {company.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Kolom 4: Untuk Pemilik Kos & Ikuti Kami */}
            <div className="flex flex-col gap-5 lg:col-span-3">
              <div className="flex flex-col gap-3">
                <h2 className="text-base font-bold text-white">Untuk Pemilik Kos</h2>
                <p className="text-sm leading-relaxed text-teal-100/90">
                  Maksimalkan okupansi kos Anda dengan sistem kurasi foto dan verifikasi instan kami.
                </p>
                <Link
                  to={PATHS.register}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-[#C4F9E2] px-6 py-2.5 text-sm font-bold text-[#00685F] transition hover:bg-white sm:w-fit sm:px-7"
                >
                  Gabung Mitra Pemilik
                </Link>
              </div>

              <div className="flex flex-col gap-2.5">
                <h3 className="text-base font-bold text-white">Ikuti Kami</h3>
                <ul className="flex items-center gap-3">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="flex size-10 items-center justify-center rounded-xl bg-white text-[#00685F] transition hover:bg-teal-50"
                      >
                        <Icon icon={s.icon} className="size-5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Baris Copyright & Legal */}
          <div className="flex flex-col gap-2 pt-2 text-xs text-teal-100/85 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
            <p>© 2025 HuniYuk (PT Ruang Huni Indonesia). Seluruh hak cipta dilindungi undang-undang.</p>
            <nav aria-label="Tautan legal" className="flex flex-wrap items-center gap-3">
              <Link to={PATHS.faq} className="transition hover:text-white">
                Privasi
              </Link>
              <span aria-hidden="true" className="text-teal-200/60">•</span>
              <Link to={PATHS.faq} className="transition hover:text-white">
                Ketentuan Layanan
              </Link>
              <span aria-hidden="true" className="text-teal-200/60">•</span>
              <Link to={PATHS.faq} className="transition hover:text-white">
                Bantuan
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
