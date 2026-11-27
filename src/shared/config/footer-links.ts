import { PATHS } from '@/shared/config/paths';
import type { FooterLink } from '@/shared/components/layout/layout.type';

export const FOOTER_LINKS: FooterLink[] = [
  { label: 'Tentang HuniYuk', href: PATHS.about },
  { label: 'Pusat Bantuan', href: PATHS.faq },
  { label: 'Kontak Kami', href: PATHS.contact },
];
