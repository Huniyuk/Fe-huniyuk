import type { FooterLink } from '@/shared/components/layout/layout.type';

export function Footer({ links }: { links: FooterLink[] }) {
  return (
    <footer className="bg-surface-low">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <a href="#" className="flex items-center gap-3">
            <img src="/images/kospedia-logo.png" alt="" className="size-8 object-cover" />
            <span className="text-title font-bold text-brand">KosPedia</span>
          </a>
          <p className="text-sm text-muted sm:pl-2">© 2025 KosPedia Manajemen Hunian. Hak Cipta Dilindungi.</p>
        </div>
        <nav aria-label="Tautan footer" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="text-2xs font-medium tracking-label text-body hover:text-brand">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
