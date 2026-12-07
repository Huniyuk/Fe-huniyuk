export type EscrowStatus = 'siap_cair' | 'escrow_ditahan' | 'dicairkan' | 'menunggu_verifikasi' | 'kendala';

export type TransactionTabKey = 'semua' | 'menunggu_pencairan' | 'escrow_ditampung' | 'berhasil_ditransfer' | 'kendala';

export type PaymentMethodFilter = 'semua' | 'QRIS Dinamis' | 'Mandiri VA' | 'BCA Virtual Account';

export type TransactionPeriodFilter = 'semua' | 'hari_ini' | '7_hari' | 'bulan_ini';

export type TransactionTypeFilter = 'semua' | 'sewa_baru' | 'perpanjangan' | 'deposit';

export interface EscrowTransaction {
  id: string;
  dateTime: string;
  tenantName: string;
  kosName: string;
  roomLabel: string;
  roomType: string;
  ownerName: string;
  bankCode: string;
  accountNumber: string;
  accountHolder: string;
  rentAmount: number;
  adminFee: number;
  totalPaid: number;
  paymentMethod: 'QRIS Dinamis' | 'Mandiri VA' | 'BCA Virtual Account';
  paymentRef: string;
  status: EscrowStatus;
  statusNote: string;
  escrowSubtitle: string;
  rentalDuration: string;
  checkinStatus: string;
  checkinTime: string;
  transferMethod: string;
  kycStatus: string;
  kycNote: string;
}