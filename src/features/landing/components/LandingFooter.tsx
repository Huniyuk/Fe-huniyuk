import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { BRAND_SOCIALS, COPYRIGHT_YEAR } from '@/shared/config/brand';
import { PATHS } from '@/shared/config/paths';

const jelajahiLinks = [
  { label: 'Kos Dekat Kampus', to: `${PATHS.home}#rekomendasi` },
  { label: 'Kos Dekat Stasiun / MRT', to: `${PATHS.home}#rekomendasi` },
  { label: 'Kos Putri Eksklusif', to: `${PATHS.home}?tipe=Kos%20Putri#rekomendasi` },
  { label: 'Kos Campur Modern', to: `${PATHS.home}?tipe=Kos%20Campur#rekomendasi` },
  { label: 'Kos Harian & Bulanan', to: `${PATHS.home}#rekomendasi` },
];

const perusahaanLinks = [
  { label: 'Tentang Kami', to: '/tentang' },
  { label: 'Testimoni Penyewa', to: `${PATHS.home}#testimoni-title` },
  { label: 'Pusat Bantuan & FAQ', to: PATHS.faq },
  { label: 'Karir', to: '/tentang' },
  { label: 'Syarat & Ketentuan', to: PATHS.faq },
  { label: 'Kebijakan Privasi', to: PATHS.faq },
];

const headingClass = 'pb-3 text-base font-bold text-white';

export function LandingFooter() {
  return (
    <footer id="kontak" className="scroll-mt-20 bg-[#0B6B5C] pt-16 text-white">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 pb-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Kolom 1: Brand & Kontak */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          <Link to={PATHS.home} className="flex w-fit items-center gap-2.5">
            <Icon icon="material-symbols:home-work-outline-rounded" className="size-8 text-white" aria-hidden="true" />
            <span className="text-2xl font-extrabold tracking-tight text-white">HuniYuk</span>
          </Link>

          <p className="max-w-xs text-xs leading-relaxed text-white/80 sm:text-sm">
            Platform pencarian hunian kos terverifikasi, nyaman, dan transparan di seluruh kota pendidikan dan pusat bisnis Indonesia.
          </p>

          <ul className="mt-1 flex flex-col gap-2.5 text-xs text-white/85">
            <li className="flex items-start gap-2">
              <Icon icon="material-symbols:location-on-outline" className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden="true" />
              <span>Gedung Graha Paramita Lt. 8, Jl. TB Simatupang No. 42, Cilandak, Jakarta Selatan 12430</span>
            </li>
            <li className="flex items-center gap-2">
              <Icon icon="material-symbols:call-outline" className="size-4 shrink-0 text-mint" aria-hidden="true" />
              <a href="tel:+622150829900" className="hover:text-white">
                +62 (021) 5082-9900
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Icon icon="material-symbols:mail-outline" className="size-4 shrink-0 text-mint" aria-hidden="true" />
              <a href="mailto:halo@huniyuk.id" className="hover:text-white">
                halo@huniyuk.id
              </a>
            </li>
          </ul>
        </div>

        {/* Kolom 2: Jelajahi Kos */}
        <nav aria-label="Jelajahi Kos" className="flex flex-col lg:col-span-3">
          <h2 className={headingClass}>Jelajahi Kos</h2>
          <ul className="flex flex-col gap-2.5">
            {jelajahiLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-xs text-white/80 transition hover:text-white sm:text-sm">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Kolom 3: Perusahaan */}
        <nav aria-label="Perusahaan" className="flex flex-col lg:col-span-2">
          <h2 className={headingClass}>Perusahaan</h2>
          <ul className="flex flex-col gap-2.5">
            {perusahaanLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-xs text-white/80 transition hover:text-white sm:text-sm">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Kolom 4: Untuk Pemilik Kos & Ikuti Kami */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          <div>
            <h2 className={headingClass}>Untuk Pemilik Kos</h2>
            <p className="text-xs leading-relaxed text-white/80">
              Maksimalkan okupansi kos Anda dengan sistem kurasi foto dan verifikasi instan kami.
            </p>
            <Link
              to={PATHS.register}
              className="mt-4 flex w-full items-center justify-center rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#0B6B5C] shadow-sm transition hover:bg-mint-bright"
            >
              Gabung Mitra Pemilik
            </Link>
          </div>

          <div className="pt-2">
            <h3 className="pb-2.5 text-sm font-bold text-white">Ikuti Kami</h3>
            <ul className="flex gap-2.5">
              {BRAND_SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex size-9 items-center justify-center rounded-lg bg-white text-[#0B6B5C] transition hover:scale-105 hover:bg-mint-bright"
                  >
                    <Icon icon={s.icon} className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/15 px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 text-xs text-white/75 sm:flex-row">
          <p>© {COPYRIGHT_YEAR} HuniYuk (PT Ruang Huni Indonesia). Seluruh hak cipta dilindungi undang-undang.</p>
          <div className="flex items-center gap-3">
            <Link to={PATHS.faq} className="hover:text-white">
              Privasi
            </Link>
            <span>•</span>
            <Link to={PATHS.faq} className="hover:text-white">
              Ketentuan Layanan
            </Link>
            <span>•</span>
            <Link to={PATHS.faq} className="hover:text-white">
              Bantuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
