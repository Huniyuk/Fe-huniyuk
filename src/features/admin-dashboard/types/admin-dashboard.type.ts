import type { BadgeTone } from '@/shared/components/ui/Badge';

export interface AdminMetric {
  id: string;
  title: string;
  value: string;
  icon: string;
  iconClass: string;
  glowClass: string;
  pill: { label: string; tone: BadgeTone; icon?: string; dot?: boolean };
  description: string;
}

export type PartnerStatus = 'menunggu' | 'revisi' | 'terverifikasi';

export interface PartnerApplication {
  id: string;
  name: string;
  photo: string | null;
  owner: string;
  location: string;
  rooms: number;
  status: PartnerStatus;
  note?: string | null;
  documents: { label: string; ok: boolean }[];
}

export interface UserBreakdown {
  label: string;
  value: string;
  note: string;
  tone: 'green' | 'brand' | 'danger';
}
