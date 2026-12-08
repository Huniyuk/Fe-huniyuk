export type TxStatus = 'pending' | 'lunas' | 'gagal';

export type TxTab = 'semua' | TxStatus;

export type TxPeriod = 'semua' | 'hari_ini' | '7_hari' | 'bulan_ini';

export interface TxFilters {
  period: TxPeriod;
  method: string;
}

export interface AdminTransaction {
  id: string;
  orderId: string;
  createdAt: string | null;
  expiresAt: string | null;
  paidAt: string | null;
  tenantName: string;
  tenantEmail: string | null;
  tenantPhone: string | null;
  kosName: string;
  kosAddress: string | null;
  ownerName: string | null;
  room: string | null;
  invoiceNo: string | null;
  periodStart: string | null;
  periodEnd: string | null;
  amount: number;
  method: string;
  methodKey: string | null;
  vaNumber: string | null;
  bank: string | null;
  status: TxStatus;
  rawStatus: string;
}

export interface TxSummary {
  total: number;
  paidCount: number;
  paidAmount: number;
  pendingCount: number;
  pendingAmount: number;
  failedCount: number;
}

export interface AdminTransactionApi {
  id: string;
  order_id?: string | null;
  metode_pembayaran?: string | null;
  metode_label?: string | null;
  nomor_va?: string | null;
  bank?: string | null;
  nominal?: number | string | null;
  status_transaksi?: string | null;
  waktu_kadaluarsa?: string | null;
  waktu_pembayaran?: string | null;
  created_at?: string | null;
  tagihan?: { nomor_tagihan?: string | null; nomor_invoice?: string | null; kamar_nomor?: string | null; periode_sewa_mulai?: string | null; periode_sewa_selesai?: string | null } | null;
  penghuni?: { name?: string | null; email?: string | null; phone_number?: string | null } | null;
  kost?: { nama_kost?: string | null; alamat?: string | null; owner_name?: string | null } | null;
}

export interface AdminTxSummaryApi {
  total_transaksi?: number;
  settlement_count?: number;
  total_nominal_settlement?: number;
  pending_count?: number;
  total_nominal_pending?: number;
  expired_count?: number;
  cancelled_count?: number;
}
