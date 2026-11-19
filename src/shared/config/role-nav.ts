import { PATHS } from '@/shared/config/paths';
import { ROLES, type Role } from '@/shared/types/role.type';
import type { NavItem } from '@/shared/components/layout/layout.type';

/** Navigasi header & label portal per role (dipakai dashboard dan halaman akun/info). */
export const ROLE_NAV: Record<Role, { portalLabel: string; roleBadge?: string; items: NavItem[] }> = {
  [ROLES.USER]: {
    portalLabel: 'Tenant Portal',
    items: [
      { label: 'Kamar Saya', href: `${PATHS.tenant}#kamar` },
      { label: 'Tagihan & Pembayaran', href: `${PATHS.tenant}#tagihan` },
      { label: 'Laporan & Keluhan', href: `${PATHS.tenant}#aktivitas` },
      { label: 'Bantuan', href: PATHS.faq },
    ],
  },
  [ROLES.OWNER]: {
    portalLabel: 'Owner Portal',
    roleBadge: 'Owner',
    items: [
      { label: 'Properti', href: `${PATHS.owner}#properti` },
      { label: 'Operasional & Tamu', href: `${PATHS.owner}#operasional` },
      { label: 'Laporan Kerusakan', href: `${PATHS.owner}#laporan` },
      { label: 'Reservasi', href: `${PATHS.owner}#properti` },
    ],
  },
  [ROLES.ADMIN]: {
    portalLabel: 'Admin Panel',
    items: [
      { label: 'Manajemen', href: `${PATHS.admin}#kemitraan` },
      { label: 'Kelola akun & Pengguna', href: `${PATHS.admin}#akun` },
      { label: 'Monitoring Transaksi', href: `${PATHS.admin}#escrow` },
      { label: 'Bantuan', href: PATHS.faq },
    ],
  },
};
