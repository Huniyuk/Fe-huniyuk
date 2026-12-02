export type TagihanStatus = 'menunggu' | 'diproses' | 'lunas' | 'terlambat' | 'gagal';

export type TagihanJenis = 'sewa' | 'tambahan';

export type MetodePembayaran = 'bca_va' | 'mandiri_va' | 'bri_va' | 'bni_va' | 'qris' | 'gopay' | 'shopeepay';

export type StatusFilterApi = 'semua' | 'menunggu_pembayaran' | 'sedang_diproses' | 'lunas' | 'kadaluarsa' | 'batal';

export interface TagihanItem {
  label: string;
  note: string | null;
  amount: number;
}

export interface PaymentTransaction {
  orderId: string | null;
  method: string | null;
  vaNumber: string | null;
  bank: string | null;
  qrUrl: string | null;
  deeplinkUrl: string | null;
  amount: number | null;
  status: string | null;
  expiresAt: string | null;
}

export interface Tagihan {
  id: string;
  invoiceNumber: string;
  transactionId: string | null;
  status: TagihanStatus;
  jenis: TagihanJenis;
  title: string;
  kosId: string | null;
  kosName: string | null;
  roomName: string | null;
  roomNumber: string | null;
  periodStart: string | null;
  periodEnd: string | null;
  dueDate: string | null;
  paidAt: string | null;
  paymentMethod: string | null;
  items: TagihanItem[];
  total: number;
  note: string | null;
  autoDebit: boolean;
  transaction: PaymentTransaction | null;
}

export interface RiwayatSummary {
  totalPaid: number | null;
  averageMonthly: number | null;
  paidCount: number | null;
}

export interface RiwayatFilters {
  search: string;
  tahun: string;
  status: StatusFilterApi;
  jenis: '' | TagihanJenis;
  metode?: string;
  page: number;
}

export interface RiwayatResult {
  items: Tagihan[];
  summary: RiwayatSummary;
  page: number;
  lastPage: number;
  total: number;
}

export interface CheckoutResult {
  tagihan: Tagihan | null;
  transaction: PaymentTransaction | null;
}

export interface KuitansiData {
  receipt: Tagihan | null;
  detail: Tagihan | null;
}

export type Raw = Record<string, unknown>;
