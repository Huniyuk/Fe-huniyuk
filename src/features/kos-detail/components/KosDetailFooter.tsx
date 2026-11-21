import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';

const explore = ['Kos Dekat Kampus', 'Kos Dekat Stasiun MRT & KRL', 'Kos Putri Eksklusif', 'Kos Pasutri & Campur', 'Promo Kos Spesial'];

const services = [
  { label: 'Pusat Bantuan Penyewa', to: PATHS.faq },
  { label: 'Mitra Pemilik Kos', to: PATHS.about },
  { label: 'Simulasi Tagihan & Pajak', to: PATHS.faq },
  { label: 'Syarat & Ketentuan', to: PATHS.faq },
  { label: 'Kebijakan Privasi', to: PATHS.faq },
];

const legal = ['Keamanan Data', 'Standar Higienitas Kos', 'Sitemap'];

const heading = 'text-base font-semibold text-ink';
const link = 'text-sm text-body transition hover:text-brand';

/** Footer halaman detail kos (frame Figma 1324:66). */
export function KosDetailFooter() {
  return (
    <footer className="mx-auto w-full max-w-[1120px] px-4 pb-8 sm:px-6 lg:px-0">
      <div className="flex flex-col gap-12 rounded-2xl bg-surface-low px-6 pt-14 pb-8 sm:px-10 lg:px-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <Link to={PATHS.home} className="flex items-center gap-2 text-brand">
              <Icon icon="material-symbols:home-work-outline" className="size-7" aria-hidden="true" />
              <span className="text-xl font-bold tracking-[-0.02em]">HuniYuk</span>
            </Link>
            <p className="max-w-[220px] text-sm leading-6 text-body">
              Solusi digital sewa kos terverifikasi, transparan, dan nyaman di seluruh kota metropolitan dan sentra pendidikan Indonesia.
            </p>
            <p className="flex w-fit items-center gap-2 rounded-xl bg-white px-3 py-2">
              <Icon icon="material-symbols:verified-user-outline" className="size-5 text-brand-green" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="text-xs font-semibold text-ink">100% Survey Nyata</span>
                <span className="text-2xs text-body">Jaminan foto &amp; fasilitas otentik</span>
              </span>
            </p>
          </div>

          <nav aria-label="Eksplorasi kos" className="flex flex-col gap-3">
            <h2 className={heading}>Eksplorasi Kos</h2>
            <ul className="flex flex-col gap-2">
              {explore.map((label) => (
                <li key={label}>
                  <Link to={`${PATHS.home}#rekomendasi`} className={link}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Layanan dan kebijakan" className="flex flex-col gap-3">
            <h2 className={heading}>Layanan &amp; Kebijakan</h2>
            <ul className="flex flex-col gap-2">
              {services.map((s) => (
                <li key={s.label}>
                  <Link to={s.to} className={link}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3">
            <h2 className={heading}>Hubungi Tim HuniYuk</h2>
            <p className="max-w-[220px] text-sm leading-6 text-body">
              Layanan pelanggan siaga setiap hari 08.00 - 22.00 WIB untuk membantu proses check-in Anda.
            </p>
            <a href="mailto:support@kospedia.id" className="flex items-center gap-1.5 text-sm text-ink hover:text-brand">
              <Icon icon="material-symbols:support-agent" className="size-4 text-brand-green" aria-hidden="true" />
              support@kospedia.id
            </a>
            <p className="flex items-center gap-1.5 text-sm text-ink">
              <Icon icon="material-symbols:location-on-outline" className="size-4 text-brand-green" aria-hidden="true" />
              Jakarta Selatan, DKI Jakarta
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 text-xs text-body sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5">
            <Icon icon="material-symbols:shield-outline" className="size-4 text-brand-green" aria-hidden="true" />
            © {new Date().getFullYear()} KosPedia (HuniYuk Indonesia). Hak Cipta Dilindungi Undang-Undang.
          </p>
          <ul className="flex flex-wrap gap-5">
            {legal.map((label) => (
              <li key={label}>
                <Link to={PATHS.faq} className="font-medium hover:text-brand">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
