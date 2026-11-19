import type { BadgeTone } from '@/shared/components/ui/Badge';

export interface AdminMetric {
  id: string;
  title: string;
  value: string;
  icon: string;
  /** Kelas latar + warna kotak ikon. */
  iconClass: string;
  /** Kelas blob dekoratif di pojok kanan atas. */
  glowClass: string;
  pill: { label: string; tone: BadgeTone; icon?: string; dot?: boolean };
  description: string;
}

export type PartnerStatus = 'menunggu' | 'revisi' | 'terverifikasi';

export interface PartnerApplication {
  id: string;
  name: string;
  photo: string;
  owner: string;
  location: string;
  rooms: number;
  status: PartnerStatus;
  documents: { label: string; ok: boolean }[];
}

export type EscrowStatus = 'ditahan' | 'diteruskan' | 'refund';

export interface EscrowTransaction {
  id: string;
  tenant: string;
  kos: string;
  amount: number;
  method: string;
  fee: number | null;
  status: EscrowStatus;
}

export interface UserBreakdown {
  label: string;
  value: string;
  note: string;
  tone: 'green' | 'brand' | 'danger';
}

export interface ServiceHealth {
  name: string;
  status: string;
  healthy: boolean;
}

export interface SupportTicket {
  id: string;
  priority: 'HIGH' | 'MEDIUM';
  title: string;
  status: string;
  icon: string;
}
