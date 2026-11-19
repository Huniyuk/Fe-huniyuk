import { ROLES, type Role } from '@/shared/types/role.type';

// Data contoh dari frame Figma "Edit Profil user/Owner/Admin". Backend belum punya endpoint profil,
// jadi nilai awal form = data sesi (nama/email) + data contoh ini.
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

export const PROFILE_SUMMARY: Record<Role, ProfileSummary> = {
  [ROLES.USER]: {
    badges: [{ label: 'Penghuni Terverifikasi', tone: 'brand', icon: 'material-symbols:verified' }],
    subtitle: 'Griya Asri Harmoni - No. 204',
    meta: ['ID: #KOS-USR-8821', 'Penghuni sejak Jan 2024'],
  },
  [ROLES.OWNER]: {
    badges: [
      { label: 'Owner Terverifikasi', tone: 'brand', icon: 'material-symbols:verified' },
      { label: 'Mitra Prioritas', tone: 'amber', icon: 'material-symbols:workspace-premium' },
      { label: 'Superhost Juragan', tone: 'slate', icon: 'material-symbols:star' },
    ],
    meta: ['ID Pemilik: #OWN-7719', 'Griya Asri Hospitality', '2 Properti Aktif'],
  },
  [ROLES.ADMIN]: {
    badges: [{ label: 'Admin', tone: 'brand', icon: 'material-symbols:shield-person' }],
    subtitle: 'Head of Platform Trust & Operations',
    meta: ['ID: #ADM-001', 'Security Posture: Optimal (99%)'],
  },
};

export const PROFILE_DEFAULTS = {
  phone: { [ROLES.USER]: '+62 812-3456-7890', [ROLES.OWNER]: '+62 812-9844-3110', [ROLES.ADMIN]: '+62 811-9002-8801' },
  tenantBank: { bankName: BANKS[0], accountNumber: '8420198834' },
  ownerBank: { bankName: BANKS[0], accountNumber: '6801928820' },
  businessName: 'Kos Griya Asri Harmoni',
} as const;
