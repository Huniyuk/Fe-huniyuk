import { Link } from 'react-router-dom';
import { COPYRIGHT_YEAR } from '@/shared/config/brand';
import { PATHS } from '@/shared/config/paths';
import { NavAnchor } from '@/shared/components/layout/NavAnchor';
import type { FooterLink } from '@/shared/components/layout/layout.type';

export function Footer({ links }: { links: FooterLink[] }) {
  return (
    <footer className="bg-surface-low">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <Link to={PATHS.home} className="flex items-center gap-3">
            <img src="/images/huniyuk-logo.webp" alt="" className="size-8 object-cover" />
            <span className="text-title font-bold text-brand">HuniYuk</span>
          </Link>
          <p className="text-sm text-muted sm:pl-2">© {COPYRIGHT_YEAR} HuniYuk Manajemen Hunian. Hak Cipta Dilindungi.</p>
        </div>
        <nav aria-label="Tautan footer" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          {links.map((link) => (
            <NavAnchor key={link.label} href={link.href} className="text-2xs font-medium tracking-label text-body hover:text-brand">
              {link.label}
            </NavAnchor>
          ))}
        </nav>
      </div>
    </footer>
  );
}
