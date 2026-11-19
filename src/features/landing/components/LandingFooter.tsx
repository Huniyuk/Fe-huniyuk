import { Icon } from '@iconify/react';

const contacts = [
  { icon: 'material-symbols:location-on-outline', label: 'Jl. Sudirman No. 45, Jakarta Selatan', href: undefined },
  { icon: 'material-symbols:mail-outline', label: 'halo@kospedia.id', href: 'mailto:halo@kospedia.id' },
  { icon: 'material-symbols:chat-outline', label: '+62 812-3456-7890', href: 'https://wa.me/6281234567890' },
];

const quickLinks = ['Cari Kos Jakarta', 'Kos Jogja', 'Kos Bandung', 'Kos Surabaya', 'Syarat & Ketentuan', 'Kebijakan Privasi'];

// Ikon sosial di desain memakai Material Symbols (bukan logo merek).
const socials = [
  { icon: 'material-symbols:photo-camera-outline', label: 'Instagram' },
  { icon: 'material-symbols:music-note', label: 'TikTok' },
  { icon: 'material-symbols:tag', label: 'X' },
  { icon: 'material-symbols:play-circle-outline', label: 'YouTube' },
];

const heading = 'pb-2 text-lg leading-[26px] font-semibold text-ink';

export function LandingFooter() {
  return (
    <footer id="kontak" className="scroll-mt-20 bg-surface-low pt-16 drop-shadow-[0_-1px_4px_rgba(0,0,0,0.03)]">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 pb-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-0">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img src="/images/kospedia-logo.png" alt="" className="size-8 object-cover" />
            <span className="text-2xl leading-8 font-semibold tracking-[-0.025em] text-brand">KosPedia</span>
          </div>
          <p className="text-sm leading-[23px] text-body">Solusi cari kos nyaman, aman, dan tanpa ribet di seluruh kota Indonesia.</p>
          <p className="flex items-center gap-2 text-2xs font-semibold tracking-[0.05em] text-brand-green uppercase">
            <Icon icon="material-symbols:verified-user-outline" className="size-4" aria-hidden="true" />
            100% Terverifikasi
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className={heading}>Kontak &amp; Kantor</h2>
          <ul className="flex flex-col gap-2">
            {contacts.map((c) => (
              <li key={c.label} className="flex items-start gap-2.5 text-sm text-body">
                <Icon icon={c.icon} className="mt-0.5 size-[18px] shrink-0 text-brand" aria-hidden="true" />
                {c.href ? (
                  <a href={c.href} className="hover:text-brand">
                    {c.label}
                  </a>
                ) : (
                  <span>{c.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Navigasi cepat" className="flex flex-col gap-2">
          <h2 className={heading}>Navigasi Cepat</h2>
          <ul className="flex flex-col gap-2">
            {quickLinks.map((l) => (
              <li key={l}>
                <a href="#" className="text-sm text-body hover:text-brand">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4">
          <h2 className="text-lg leading-[26px] font-semibold text-ink">Media Sosial</h2>
          <ul className="flex gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href="#" aria-label={s.label} className="flex size-10 items-center justify-center rounded-full bg-surface-highest text-brand hover:bg-surface-high">
                  <Icon icon={s.icon} className="size-[18px]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <h3 className="pt-2 text-xs leading-4 font-semibold tracking-[0.02em] text-ink">Unduh Aplikasi Mobile</h3>
          <div className="flex flex-wrap gap-2.5">
            <a href="#" className="flex items-center gap-2 rounded-xl bg-surface-highest px-3.5 py-2 hover:bg-surface-high">
              <Icon icon="material-symbols:play-arrow-outline" className="size-5 text-brand" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="text-[11px] leading-[14px] font-medium tracking-[0.02em] text-body">GET IT ON</span>
                <span className="text-xs leading-[15px] font-bold tracking-[0.02em] text-ink">Google Play</span>
              </span>
            </a>
            <a href="#" className="flex items-center gap-2 rounded-xl bg-surface-highest px-3.5 py-2 hover:bg-surface-high">
              <Icon icon="material-symbols:phone-iphone-outline" className="size-6 text-brand" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="text-[11px] leading-[14px] font-medium tracking-[0.02em] text-body">Download on</span>
                <span className="text-xs leading-[15px] font-bold tracking-[0.02em] text-ink">App Store</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="bg-surface-high px-6 py-4">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-body">© 2025 KosPedia Indonesia. Hak Cipta Dilindungi.</p>
          <p className="flex items-center gap-1 text-2xs font-medium tracking-label text-body">
            <Icon icon="material-symbols:bolt" className="size-4 text-brand" aria-hidden="true" />
            Dirancang untuk Kemudahan Pencarian Kos
          </p>
        </div>
      </div>
    </footer>
  );
}
