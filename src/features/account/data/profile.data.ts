import { ROLES, type Role } from '@/shared/types/role.type';

// Pilihan bank & ringkasan header profil (badge/meta contoh dari frame Figma "Edit Profil user/Owner/Admin").
// Nilai form sendiri diambil dari data user server (GET /auth/me).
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
