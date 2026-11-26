export type ReservationState = 'menunggu' | 'disetujui' | 'ditolak';

export type ReservationTab = 'semua' | 'menunggu' | 'disetujui' | 'ditolak';

export type PaymentBadgeVariant = 'booking' | 'paid' | 'va';

export interface ReservationItem {
  id: string;
  tenantName: string;
  avatarUrl: string;
  profileTag: string; 
  paymentBadge: string; 
  paymentVariant: PaymentBadgeVariant;
  submittedAt: string; 
  phone: string;
  extraMetaIcon: 'mail' | 'office' | 'id';
  extraMetaText: string; 
  roomName: string; 
  roomType: string;
  durationLabel: string; 
  durationPeriod: string; 
  checkinSchedule: string;
  isUrgent: boolean;
  note?: string;
  state: ReservationState;
}