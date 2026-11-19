import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';

const explore = ['Kos Dekat Kampus', 'Kos Khusus Putri', 'Kos Khusus Putra', 'Kos Campur Modern', 'Kos Kamar Mandi Dalam'];

const company = [
  { label: 'Tentang HuniYuk', to: PATHS.about },
  { label: 'Ekosistem KosPedia', to: PATHS.about },
  { label: 'Hubungi Tim Kami', to: PATHS.contact },
  { label: 'Bantuan & Panduan', to: PATHS.faq },
  { label: 'Karir di PropTech', to: PATHS.about },
];

const socials = [
  { icon: 'material-symbols:forum-outline', label: 'Komunitas Publik' },
  { icon: 'material-symbols:campaign-outline', label: 'Kanal Informasi' },
  { icon: 'material-symbols:photo-camera-outline', label: 'Galeri Visual' },
  { icon: 'material-symbols:smart-display-outline', label: 'Streaming Langsung' },
];

const linkClass = 'text-sm text-body transition hover:text-brand';

/** Footer besar halaman info (Kontak, FAQ, Tentang Kami) — frame Figma "Kontak › Footer". */
export function SiteFooter() {
  return (
    <footer className="bg-surface-low">
      <div className="mx-auto flex max-w-[1295px] flex-col gap-12 px-4 pt-14 pb-10 sm:px-6 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <div className="flex items-center gap-2">
              <img src="/images/kospedia-logo.png" alt="" className="size-8 object-cover" />
              <span className="flex flex-col">
                <span className="text-xl leading-5 font-bold tracking-[-0.025em] text-brand">HuniYuk</span>
                <span className="text-2xs font-semibold tracking-eyebrow text-muted uppercase">KosPedia Network</span>
              </span>
            </div>
            <p className="max-w-[388px] text-sm text-body">
              Platform pencarian kos terverifikasi 100% dengan reservasi aman, fasilitas transparan, dan jaminan kenyamanan
              bagi mahasiswa serta profesional muda di seluruh Indonesia.
            </p>
            <ul className="flex flex-col gap-2 text-sm text-body">
              <li className="flex items-start gap-2">
                <Icon icon="material-symbols:location-on-outline" className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                Gedung KosPedia Tower Lt. 8, Jl. TB Simatupang No. 18, Jakarta Selatan 12430
              </li>
              <li className="flex items-center gap-2">
                <Icon icon="material-symbols:mail-outline" className="size-4 shrink-0 text-brand" aria-hidden="true" />
                halo@huniyuk.id / kontak@kospedia.id
              </li>
              <li className="flex items-center gap-2">
                <Icon icon="material-symbols:call-outline" className="size-4 shrink-0 text-brand" aria-hidden="true" />
                +62 897 0245 793 (Senin - Minggu: 08.00 - 20.00)
              </li>
            </ul>
          </div>

          <nav aria-label="Jelajahi kos" className="flex flex-col gap-4">
            <h2 className="text-lg leading-[26px] font-semibold text-ink">Jelajahi Kos</h2>
            <ul className="flex flex-col gap-3">
              {explore.map((l) => (
                <li key={l}>
                  <Link to={PATHS.home} className={linkClass}>
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Perusahaan" className="flex flex-col gap-4">
            <h2 className="text-lg leading-[26px] font-semibold text-ink">Perusahaan</h2>
            <ul className="flex flex-col gap-3">
              {company.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg leading-[26px] font-semibold text-ink">Koneksi &amp; Komunitas</h2>
            <p className="text-sm text-body">Dapatkan info promo cashback sewa dan kos eksklusif tiap minggu.</p>
            <ul className="flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href="#" aria-label={s.label} className="flex size-10 items-center justify-center rounded-full bg-surface-highest text-brand hover:bg-surface-high">
                    <Icon icon={s.icon} className="size-[18px]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200/60 pt-6 text-sm text-muted lg:flex-row lg:items-center lg:justify-between">
          <p>© 2025 HuniYuk Indonesia • Terhubung dengan Jaringan KosPedia. Seluruh hak cipta dilindungi.</p>
          <nav aria-label="Tautan legal" className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#" className="hover:text-brand">Syarat &amp; Ketentuan</a>
            <a href="#" className="hover:text-brand">Kebijakan Privasi</a>
            <a href="#" className="hover:text-brand">Standar Verifikasi</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
