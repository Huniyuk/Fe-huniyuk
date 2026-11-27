import { PATHS } from '@/shared/config/paths';
import { ROLES, type Role } from '@/shared/types/role.type';
import type { NavItem } from '@/shared/components/layout/layout.type';

export const ROLE_NAV: Record<Role, { portalLabel: string; homeHref: string; roleBadge?: string; items: NavItem[] }> = {
  [ROLES.USER]: {
    portalLabel: 'Tenant Portal',
    homeHref: PATHS.tenant,
    items: [
      { label: 'Kamar Saya', href: `${PATHS.tenant}#kamar` },
      { label: 'Tagihan & Pembayaran', href: PATHS.tenantBilling },
      { label: 'Laporan & Keluhan', href: PATHS.tenantComplaints },
      { label: 'Bantuan', href: PATHS.faq },
    ],
  },
  [ROLES.OWNER]: {
    portalLabel: 'Owner Portal',
    homeHref: PATHS.owner,
    roleBadge: 'Owner',
    items: [
      { label: 'Properti', href: PATHS.ownerRooms },
      { label: 'Check in/out', href: PATHS.ownerCheckin },
      { label: 'Laporan Kerusakan', href: PATHS.ownerReports },
      { label: 'Reservasi', href: PATHS.ownerReservations},
      
    ],
  },
  [ROLES.ADMIN]: {
    portalLabel: 'Admin Panel',
    homeHref: PATHS.admin,
    items: [
      { label: 'Manajemen', href: PATHS.adminKos },
      { label: 'Kelola akun & Pengguna', href: PATHS.adminUsers },
      { label: 'Monitoring Transaksi', href: `${PATHS.admin}#transaksi` },
      { label: 'Bantuan', href: PATHS.faq },
    ],
  },
};