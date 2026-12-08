export type ReservationState = 'menunggu' | 'disetujui' | 'ditolak';

export type ReservationTab = 'semua' | 'menunggu' | 'disetujui' | 'ditolak';

export type PaymentBadgeVariant = 'booking' | 'paid' | 'va';

export interface ReservationItem {
  id: string;
  hasServerId: boolean;
  kostId: string | null;
  kamarId: string | null;
  kosName: string;
  tenantName: string;
  avatarUrl: string | null;
  profileTag: string;
  paymentBadge: string;
  paymentVariant: PaymentBadgeVariant;
  submittedAt?: string;
  phone?: string;
  extraMetaIcon?: 'mail' | 'office' | 'id';
  extraMetaText?: string;
  roomName: string;
  roomType: string;
  durationLabel: string;
  durationPeriod: string;
  totalPriceLabel: string;
  checkinSchedule: string;
  isUrgent: boolean;
  note?: string;
  rejectionReason?: string;
  state: ReservationState;
}

export interface DecideReservationPayload {
  id: string;
  state: Exclude<ReservationState, 'menunggu'>;
  alasanPenolakan?: string;
  kamarId?: string;
}
export interface RoomChoice {
  id: string;
  label: string;
  unitsLeft: number;
}
