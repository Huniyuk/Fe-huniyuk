import { ROLES, type Role } from '@/shared/types/role.type';
import { formatMonthYear } from '@/shared/utils/date';
import type { SessionUser } from '@/shared/stores/auth.store';

export const BANKS = [
  'BCA (Bank Central Asia)',
  'Bank Mandiri',
  'BNI (Bank Negara Indonesia)',
  'BRI (Bank Rakyat Indonesia)',
  'Bank Syariah Indonesia (BSI)',
  'CIMB Niaga',
] as const;

export interface ProfileBadge {
  label: string;
  tone: 'brand' | 'amber' | 'slate';
  icon?: string;
}

export interface ProfileSummary {
  subtitle?: string;
  badges: ProfileBadge[];
  meta: string[];
}

const ROLE_BADGE: Record<Role, ProfileBadge> = {
  [ROLES.USER]: { label: 'Penghuni', tone: 'brand', icon: 'material-symbols:person-outline' },
  [ROLES.OWNER]: { label: 'Pemilik Kos', tone: 'brand', icon: 'material-symbols:apartment' },
  [ROLES.ADMIN]: { label: 'Admin', tone: 'brand', icon: 'material-symbols:shield-person' },
};

export function buildProfileSummary(user: SessionUser | null, role: Role): ProfileSummary {
  const id = user ? String(user.id).replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase() : '';
  const joined = formatMonthYear(user?.createdAt ?? null);
  return {
    badges: [ROLE_BADGE[role]],
    subtitle: role === ROLES.OWNER ? (user?.businessName?.trim() || undefined) : undefined,
    meta: [id ? `ID: ${id}` : 'ID: -', ...(user?.createdAt ? [`Bergabung sejak ${joined}`] : [])],
  };
}
