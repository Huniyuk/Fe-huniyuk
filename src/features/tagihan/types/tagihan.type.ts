export type TagihanStatus = 'menunggu' | 'lunas' | 'terlambat' | 'gagal';

export type TagihanJenis = 'sewa' | 'tambahan';

export type MetodePembayaran = 'bca_va' | 'mandiri_va' | 'qris' | 'ewallet';

export interface TagihanItem {
  label: string;
  note: string | null;
  amount: number;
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
}

export interface RiwayatSummary {
  totalPaid: number | null;
  averageMonthly: number | null;
  paidCount: number | null;
}

export interface RiwayatFilters {
  search: string;
  tahun: string;
  status: '' | TagihanStatus;
  jenis: '' | TagihanJenis;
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
  redirectUrl: string | null;
  token: string | null;
}

export type Raw = Record<string, unknown>;
