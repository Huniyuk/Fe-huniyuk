import type { FooterLink, HeaderUser } from '@/shared/components/layout/layout.type';
import type { ImportantInfo } from '@/features/tenant-dashboard/types/tenant-dashboard.type';

export const demoTenant: HeaderUser = {
  fullName: 'Satriya kumara R R',
  firstName: 'Satriya',
  avatarUrl: '/images/avatar-satriya.png',
};

export const importantInfo: ImportantInfo = {
  wifi: {
    label: 'Wi-Fi LT 2 (5G)',
    ssid: 'GriyaHarmoni_L2',
    password: 'GANTI_DENGAN_SANDI_WIFI',
  },
  guestHours: {
    title: 'Batas Tamu Berkunjung',
    description: 'Tamu luar diperkenankan hingga pukul 22:00 WIB di ruang bersama lobi lt. 1.',
  },
  security: {
    title: 'Pos Keamanan & Satpam',
    contactName: 'Pak Sugeng',
    phone: '+62 813-9876-5432',
    note: '(Darurat 24 Jam)',
  },
};

export const footerLinks: FooterLink[] = [
  { label: 'Kebijakan Hunian', href: '#' },
  { label: 'Pusat Bantuan', href: '#' },
  { label: 'Kontak Darurat Kos', href: '#informasi' },
];
