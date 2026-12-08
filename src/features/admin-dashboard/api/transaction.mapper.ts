import type { AdminTransaction, AdminTransactionApi, AdminTxSummaryApi, TxStatus, TxSummary } from '@/features/admin-dashboard/types/admin-transactions.type';

const PAID = new Set(['settlement', 'capture', 'lunas', 'success']);
const FAILED = new Set(['expire', 'expired', 'cancel', 'cancelled', 'deny', 'failure', 'refund', 'kadaluarsa', 'batal']);

const clean = (v: string | null | undefined) => (v?.trim() ? v.trim() : null);

export function toTxStatus(raw: string | null | undefined): TxStatus {
  const s = (raw ?? '').toLowerCase();
  if (PAID.has(s)) return 'lunas';
  if (FAILED.has(s)) return 'gagal';
  return 'pending';
}

export function toAdminTransaction(t: AdminTransactionApi): AdminTransaction {
  const tag = t.tagihan;
  return {
    id: t.id,
    orderId: clean(t.order_id) ?? t.id,
    createdAt: t.created_at ?? null,
    expiresAt: t.waktu_kadaluarsa ?? null,
    paidAt: t.waktu_pembayaran ?? null,
    tenantName: clean(t.penghuni?.name) ?? 'Penghuni',
    tenantEmail: clean(t.penghuni?.email),
    tenantPhone: clean(t.penghuni?.phone_number),
    kosName: clean(t.kost?.nama_kost) ?? 'Kos',
    kosAddress: clean(t.kost?.alamat),
    ownerName: clean(t.kost?.owner_name),
    room: clean(tag?.kamar_nomor),
    invoiceNo: clean(tag?.nomor_invoice) ?? clean(tag?.nomor_tagihan),
    periodStart: tag?.periode_sewa_mulai ?? null,
    periodEnd: tag?.periode_sewa_selesai ?? null,
    amount: Number(t.nominal ?? 0) || 0,
    method: clean(t.metode_label) ?? clean(t.metode_pembayaran)?.replace(/_/g, ' ').toUpperCase() ?? '-',
    methodKey: clean(t.metode_pembayaran),
    vaNumber: clean(t.nomor_va),
    bank: clean(t.bank)?.toUpperCase() ?? null,
    status: toTxStatus(t.status_transaksi),
    rawStatus: t.status_transaksi ?? '-',
  };
}

export function toTxSummary(raw: AdminTxSummaryApi | null | undefined): TxSummary {
  const total = Number(raw?.total_transaksi ?? 0) || 0;
  const paidCount = Number(raw?.settlement_count ?? 0) || 0;
  const pendingCount = Number(raw?.pending_count ?? 0) || 0;
  const explicitFailed = (Number(raw?.expired_count ?? 0) || 0) + (Number(raw?.cancelled_count ?? 0) || 0);
  return {
    total,
    paidCount,
    paidAmount: Number(raw?.total_nominal_settlement ?? 0) || 0,
    pendingCount,
    pendingAmount: Number(raw?.total_nominal_pending ?? 0) || 0,
    failedCount: Math.max(explicitFailed, Math.max(0, total - paidCount - pendingCount)),
  };
}
